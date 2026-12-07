import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { BlobNotFoundError, head, put } from '@vercel/blob'
import sharp from 'sharp'

/**
 * Media created by 20261207_100000_design_v2_content (cat-*-2, cat-bio-p, brand-*) has a database row but no
 * file in Vercel Blob (the images 404 on the home page). Same check and repair as 20261202_140000. For every Media doc,
 * check its original and each generated size in Blob; re-upload any that are missing
 * from the design files in public/design/home, under the same pathname, so no URLs or
 * references change. Safe to re-run: present files are left alone.
 */

const WIDTHS: Record<string, number> = { thumbnail: 400, card: 768, large: 1600 }

type Size = { filename?: string | null; url?: string | null; width?: number | null; mimeType?: string | null }
type MediaDoc = {
  id: number
  filename?: string | null
  url?: string | null
  mimeType?: string | null
  sourceUrl?: string | null
  sizes?: Record<string, Size | null> | null
}

const exists = async (url: string, token: string) => {
  try {
    await head(url, { token })
    return true
  } catch (err) {
    if (err instanceof BlobNotFoundError) return false
    throw err
  }
}

const findLocal = (doc: MediaDoc): string | null => {
  const names = [doc.sourceUrl?.startsWith('design:') ? doc.sourceUrl.slice('design:'.length) : null, doc.filename].filter(Boolean) as string[]
  for (const name of names) {
    for (const dir of ['public/design/home', 'public/design']) {
      const p = path.resolve(process.cwd(), dir, name)
      if (fs.existsSync(p)) return p
    }
  }
  return null
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  const log = (msg: string) => payload.logger.info({ msg: `[blob check] ${msg}` })
  if (!token) {
    log('no BLOB_READ_WRITE_TOKEN, media is on local disk: nothing to check')
    return
  }

  let page = 1
  let checked = 0
  let fixed = 0
  const unfixable: string[] = []
  for (;;) {
    const res = await payload.find({ collection: 'media', limit: 100, page, depth: 0, pagination: true })
    for (const doc of res.docs as unknown as MediaDoc[]) {
      if (!doc.url || !doc.filename || !/^https?:\/\//.test(doc.url)) continue
      checked++
      const targets: { url: string; width?: number; mime?: string | null }[] = [{ url: doc.url, mime: doc.mimeType }]
      for (const [name, size] of Object.entries(doc.sizes || {})) {
        if (size?.filename && size.url && /^https?:\/\//.test(size.url)) targets.push({ url: size.url, width: WIDTHS[name], mime: size.mimeType || doc.mimeType })
      }
      const missing: typeof targets = []
      for (const t of targets) if (!(await exists(t.url, token))) missing.push(t)
      if (!missing.length) continue

      const local = findLocal(doc)
      if (!local) {
        unfixable.push(doc.filename)
        continue
      }
      const original = fs.readFileSync(local)
      for (const t of missing) {
        const pathname = decodeURIComponent(new URL(t.url).pathname.replace(/^\//, ''))
        const body = t.width ? await sharp(original).resize({ width: t.width, withoutEnlargement: true }).toBuffer() : original
        await put(pathname, body, {
          access: 'public',
          addRandomSuffix: false,
          allowOverwrite: true,
          contentType: t.mime || undefined,
          token,
        })
      }
      fixed++
      log(`re-uploaded ${doc.filename} (${missing.length} file${missing.length === 1 ? '' : 's'})`)
    }
    if (!res.hasNextPage) break
    page++
  }
  log(`checked ${checked} media, fixed ${fixed}`)
  if (unfixable.length) log(`missing in Blob with no local copy: ${unfixable.join(', ')}`)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Nothing to undo: only missing files were uploaded.
}
