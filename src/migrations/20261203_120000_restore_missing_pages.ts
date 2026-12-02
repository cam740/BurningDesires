import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { sharedFromManchester, toDesignLayout } from './lib/locationDesignLayout'

/**
 * Audit H1: pages that are live (200, indexed) on burningdesires.co.uk but 404 on the rebuild.
 *
 * - /locations/{blackpool,bolton,burnley,chorley,lytham-st-annes,southport,wigan}: scraped from the
 *   live site with scripts/import/scrape.py and converted to Lexical with scripts/import/to-lexical.ts
 *   (src/migrations/data/restored-locations.json). Each page keeps its own copy, images and the live
 *   meta title, description and H1 (the hero heading), and is laid out with the Location template's
 *   design blocks by the same mapping as migration 20261202_160000 (src/migrations/lib).
 *   Burnley's live page also has a 4-logo brand grid with no place in the template; it is left out.
 * - /thank-you: the live page is a plain enquiry confirmation. It is restored as a page (noindex), so any
 *   ad/analytics conversion set up on that URL keeps working; the site's forms confirm inline.
 * - /home → / (301) in Redirects.
 *
 * Documents are matched by slug/path and only created when missing, so a re-run changes nothing.
 * Images are found in Media by their source URL (all were imported already); a missing one is
 * downloaded and uploaded on its own (no shared req, fresh context per upload).
 */

type Json = Record<string, unknown>
const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const SITE = 'https://burningdesires.co.uk'
const MIME: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml' }

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const log = (msg: string) => payload.logger.info({ msg: `[restore pages] ${msg}` })
  const data = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/migrations/data/restored-locations.json'), 'utf8')) as {
    locations: Json[]
    pages: Json[]
  }

  /* Media by source URL (as the importer stored it) */
  const cache = new Map<string, number | null>()
  const normal = (u: string) => new URL(u, SITE).toString().replace(/^http:\/\//, 'https://').replace('cmses7l3qr.nimpr.uk', 'cms.burningdesires.co.uk')
  const mediaFor = async (raw: string, alt: string): Promise<number | null> => {
    const url = normal(raw)
    if (cache.has(url)) return cache.get(url)!
    const found = await payload.find({ collection: 'media', where: { sourceUrl: { equals: url } }, limit: 1, depth: 0, req })
    if (found.docs[0]) {
      cache.set(url, found.docs[0].id)
      return found.docs[0].id
    }
    // Not imported yet: fetch it through the live site's image endpoint (the WordPress host is private)
    const u = new URL(url)
    const fetchUrl = /cms\.burningdesires\.co\.uk$/.test(u.hostname) ? `${SITE}/_next/image?url=${encodeURIComponent(url)}&w=3840&q=75` : url
    try {
      const res = await fetch(fetchUrl, { headers: { Accept: '*/*', 'User-Agent': 'Mozilla/5.0 (site-migration)' } })
      if (!res.ok) throw new Error(String(res.status))
      const buf = Buffer.from(await res.arrayBuffer())
      const name = decodeURIComponent(path.basename(u.pathname))
      const ext = name.split('.').pop()?.toLowerCase() || ''
      // Uploads never share the migration's req (it would carry this file into later updates)
      const doc = await payload.create({
        collection: 'media',
        data: { alt, sourceUrl: url },
        file: { data: buf, mimetype: MIME[ext] || res.headers.get('content-type') || 'application/octet-stream', name, size: buf.length },
        context: { disableRevalidate: true },
      })
      cache.set(url, doc.id)
      log(`uploaded missing image ${name}`)
      return doc.id
    } catch (err) {
      log(`image unavailable ${url}: ${(err as Error).message}`)
      cache.set(url, null)
      return null
    }
  }
  const resolve = async (v: unknown): Promise<unknown> => {
    if (Array.isArray(v)) {
      const out: unknown[] = []
      for (const x of v) out.push(await resolve(x))
      return out
    }
    if (!isObj(v)) return v
    if (typeof v.$media === 'string') return mediaFor(v.$media, (v.alt as string) || '')
    const out: Json = {}
    for (const [k, x] of Object.entries(v)) {
      const r = await resolve(x)
      if (r !== null && r !== undefined) out[k] = r
    }
    return out
  }
  /** Rows whose image could not be found are dropped where the image is the whole point (as the importer did). */
  const clean = (layout: Json[]) =>
    layout.map((b) => (b.blockType === 'gallery' && Array.isArray(b.images) ? { ...b, images: (b.images as Json[]).filter((i) => i.image) } : b))

  /* Area pages */
  const man = (await payload.find({ collection: 'locations', where: { slug: { equals: 'manchester' } }, limit: 1, depth: 0, req })).docs[0]
  const shared = sharedFromManchester(((man?.layout || []) as unknown as Json[]).map((b) => b))
  const last = await payload.find({ collection: 'locations', sort: '-sortOrder', limit: 1, depth: 0, req })
  let order = ((last.docs[0]?.sortOrder as number) || 0) + 1

  for (const loc of data.locations) {
    const slug = loc.slug as string
    const exists = await payload.find({ collection: 'locations', where: { slug: { equals: slug } }, limit: 1, depth: 0, draft: true, req })
    if (exists.docs[0]) {
      log(`${slug}: exists, skipped`)
      continue
    }
    const layout = clean((await resolve(loc.layout)) as Json[])
    const mapped = toDesignLayout(layout, shared)
    if (!mapped.layout) log(`${slug}: unmapped blocks ${mapped.unmapped.join(', ')}; imported blocks kept`)
    const meta = (loc.meta || {}) as Json
    await payload.create({
      collection: 'locations',
      data: {
        title: loc.title,
        slug,
        sortOrder: order++,
        layout: mapped.layout || layout,
        meta: { title: meta.title || undefined, description: meta.description || undefined, noIndex: false },
        _status: 'published',
      } as never,
      req,
      context: { disableRevalidate: true },
    })
    log(`${slug}: created (${(mapped.layout || layout).map((b) => b.blockType).join(', ')})`)
  }

  /* /thank-you (noindex) */
  const ty = await payload.find({ collection: 'pages', where: { path: { equals: '/thank-you' } }, limit: 1, depth: 0, draft: true, req })
  if (!ty.docs[0]) {
    const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
    const p = (t: string) => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, children: [text(t)] })
    const rich = (...ps: string[]) => ({ root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: ps.map(p) } })
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Thank You',
        slug: 'thank-you',
        template: 'none',
        layout: [
          { blockType: 'hero', style: 'static', heading: 'Thank you for your enquiry', subheading: rich("We've received your submission and our team will be in touch with you shortly."), showBreadcrumbs: true },
          {
            blockType: 'textBlock',
            content: rich('In the meantime, feel free to explore our products or learn more about what we do.'),
            link: { type: 'custom', url: '/products', label: 'View products', newTab: false },
          },
        ],
        meta: { title: 'Thank You | Burning Desires', description: 'Thank you for your enquiry. Our team will be in touch with you shortly.', noIndex: true },
        _status: 'published',
      } as never,
      req,
      context: { disableRevalidate: true },
    })
    log('/thank-you created (noindex)')
  }

  /* /home → / */
  const home = await payload.find({ collection: 'redirects', where: { from: { equals: '/home' } }, limit: 1, depth: 0, req })
  if (!home.docs[0]) {
    await payload.create({ collection: 'redirects', data: { from: '/home', to: { type: 'custom', url: '/' } } as never, req, context: { disableRevalidate: true } })
    log('redirect /home → /')
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content migration: delete the restored documents in the admin if needed.
}
