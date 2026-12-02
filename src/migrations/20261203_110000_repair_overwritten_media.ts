import fs from 'fs'
import path from 'path'

import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'
import { BlobNotFoundError, head, put } from '@vercel/blob'
import sharp from 'sharp'

/**
 * Audit H4: six Media items (on staging ids 22, 31, 84, 147, 216, 251) serve the gas-stove photo of
 * design:cat-gas.jpg instead of their own image: the original file and its thumbnail were overwritten in
 * Vercel Blob under their own pathnames.
 *
 * Root cause: migration 20261202_120000_design_content uploaded the design images with
 * `payload.create({ filePath, req })` using the migration's shared `req`, then called
 * `payload.update({ collection: 'media', … req })` on existing Media (to add alt text) with that same `req`.
 * The upload left `req.file` / `req.payloadUploadSizes` (cat-gas.jpg and its 400px thumbnail) on the
 * shared request, and the Vercel Blob storage hook uploads whatever files are on `req` after every
 * Media change, to the changed document's own filenames. Every Media item that migration updated got
 * cat-gas.jpg's bytes; their card/large sizes were untouched because cat-gas.jpg (562px) has no such sizes.
 *
 * This migration checks EVERY Media item in Blob and repairs any whose stored files are not its image:
 * 1. head() each file (original + generated sizes) and compare the stored size with the database;
 * 2. for a mismatch, download the stored original and compare its pixel dimensions with the database
 *    (files re-uploaded by 20261202_140000 differ in size only and are left alone);
 * 3. re-fetch the real original (public/design for design files, otherwise the live site's image
 *    endpoint for the item's sourceUrl), check its dimensions, regenerate every size at the dimensions
 *    recorded in the database, and upload all of them to the same Blob pathnames (overwriting on
 *    purpose), then head() each again and store the new byte sizes.
 *
 * Without BLOB_READ_WRITE_TOKEN (local disk) there is nothing to do. Safe to re-run: repaired items
 * pass the checks.
 */

type Size = { filename?: string | null; url?: string | null; width?: number | null; height?: number | null; mimeType?: string | null; filesize?: number | null }
type MediaDoc = {
  id: number
  filename?: string | null
  url?: string | null
  mimeType?: string | null
  filesize?: number | null
  width?: number | null
  height?: number | null
  sourceUrl?: string | null
  sizes?: Record<string, Size | null> | null
}

const SITE = 'https://burningdesires.co.uk'
const isBlob = (u?: string | null) => Boolean(u && /^https?:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(u))
const pathnameOf = (u: string) => decodeURIComponent(new URL(u).pathname.replace(/^\//, ''))

const headSize = async (url: string, token: string): Promise<number | null> => {
  try {
    return (await head(url, { token })).size
  } catch (err) {
    if (err instanceof BlobNotFoundError) return null
    throw err
  }
}

const fetchBuffer = async (url: string, accept = '*/*'): Promise<Buffer | null> => {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { Accept: accept, 'User-Agent': 'Mozilla/5.0 (site-migration)' }, cache: 'no-store' })
      if (res.status === 404) return null
      if (!res.ok) throw new Error(String(res.status))
      return Buffer.from(await res.arrayBuffer())
    } catch {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
    }
  }
  return null
}

const dims = async (buf: Buffer) => {
  try {
    const m = await sharp(buf).metadata()
    return { width: m.width || 0, height: m.height || 0, format: m.format }
  } catch {
    return null
  }
}

/** The real original: the design file for design:… items, otherwise the live site's copy (as the importer fetched it). */
async function original(doc: MediaDoc): Promise<Buffer | null> {
  const src = doc.sourceUrl || ''
  if (src.startsWith('design:')) {
    const name = src.slice('design:'.length)
    for (const dir of ['public/design/home', 'public/design']) {
      const p = path.resolve(process.cwd(), dir, name)
      if (fs.existsSync(p)) return fs.readFileSync(p)
    }
    return null
  }
  if (!/^https?:\/\//.test(src)) return null
  const u = new URL(src)
  if (/(^|\.)cms\.burningdesires\.co\.uk$|nimpr\.uk$/.test(u.hostname)) {
    const canonical = `https://cms.burningdesires.co.uk${u.pathname}`
    // The live site's image endpoint proxies the private WordPress media host; with Accept */* it returns the original format
    return fetchBuffer(`${SITE}/_next/image?url=${encodeURIComponent(canonical)}&w=3840&q=75`)
  }
  return fetchBuffer(src)
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  const log = (msg: string) => payload.logger.info({ msg: `[media repair] ${msg}` })
  if (!token) {
    log('no BLOB_READ_WRITE_TOKEN, media is on local disk: nothing to check')
    return
  }

  const all = await payload.find({ collection: 'media', limit: 5000, depth: 0, pagination: false })
  let checked = 0
  const repaired: string[] = []
  const failed: string[] = []

  for (const doc of all.docs as unknown as MediaDoc[]) {
    if (!isBlob(doc.url) || !doc.filename || !doc.mimeType?.startsWith('image/') || doc.mimeType === 'image/svg+xml') continue
    checked++
    const targets: { name: string; url: string; size: Size }[] = [
      { name: 'original', url: doc.url!, size: { width: doc.width, height: doc.height, filesize: doc.filesize, mimeType: doc.mimeType } },
    ]
    for (const [name, s] of Object.entries(doc.sizes || {})) if (s?.filename && isBlob(s.url)) targets.push({ name, url: s.url!, size: s })

    // 1. Stored byte sizes vs the database
    let suspect = false
    for (const t of targets) {
      const size = await headSize(t.url, token)
      if (size !== null && t.size.filesize && size !== Number(t.size.filesize)) suspect = true
    }
    if (!suspect) continue

    // 2. Stored pixels vs the database (original and each size)
    let wrong = false
    for (const t of targets) {
      const stored = await fetchBuffer(`${t.url}?check=${Date.now()}`)
      const d = stored ? await dims(stored) : null
      if (d && t.size.width && t.size.height && (d.width !== Number(t.size.width) || d.height !== Number(t.size.height))) wrong = true
    }
    if (!wrong) continue

    // 3. Re-upload the real original and every size, under the same pathnames
    const buf = await original(doc)
    const d = buf ? await dims(buf) : null
    if (!buf || !d || d.width !== Number(doc.width) || d.height !== Number(doc.height)) {
      failed.push(`${doc.id} ${doc.filename} (original not found or ${d ? `${d.width}x${d.height}` : 'unreadable'}, expected ${doc.width}x${doc.height})`)
      continue
    }
    const uploaded: Record<string, number> = {}
    for (const t of targets) {
      const body =
        t.name === 'original'
          ? buf
          : await sharp(buf)
              .resize(Number(t.size.width), Number(t.size.height), { fit: 'cover', position: 'centre' })
              .toFormat(d.format as Parameters<ReturnType<typeof sharp>["toFormat"]>[0])
              .toBuffer()
      await put(pathnameOf(t.url), body, {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true, // replacing wrong content on purpose
        contentType: t.size.mimeType || doc.mimeType || undefined,
        token,
      })
      const after = await headSize(t.url, token)
      if (after !== body.length) throw new Error(`[media repair] ${t.url}: stored ${after} bytes after upload, expected ${body.length}`)
      uploaded[t.name] = body.length
    }
    // Record the new byte sizes (no hooks: the files are already in place)
    await payload.db.drizzle.execute(sql`
      UPDATE "media" SET
        "filesize" = ${uploaded.original},
        "sizes_thumbnail_filesize" = COALESCE(${uploaded.thumbnail ?? null}, "sizes_thumbnail_filesize"),
        "sizes_card_filesize" = COALESCE(${uploaded.card ?? null}, "sizes_card_filesize"),
        "sizes_large_filesize" = COALESCE(${uploaded.large ?? null}, "sizes_large_filesize")
      WHERE "id" = ${doc.id}`)
    repaired.push(`${doc.id} ${doc.filename} (${Object.keys(uploaded).join(', ')})`)
  }

  log(`checked ${checked} images in Blob; repaired ${repaired.length}`)
  for (const r of repaired) log(`repaired ${r}`)
  for (const f of failed) log(`COULD NOT REPAIR ${f}`)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Nothing to undo: only files with the wrong content were replaced.
}
