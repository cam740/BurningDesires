import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Data migration for the 2026 redesign: puts the designer's copy and images into the CMS.
 *
 * - Uploads the design images (public/design/home) to Media, once per file name.
 * - Creates the "Quote request" and "Help me choose" forms.
 * - Rewrites the layouts of /, /gas-fires, /about, /contact-us and /locations/manchester,
 *   the "What should you burn on a log-burning stove?" post, the first three reviews,
 *   and the Header, Footer and Site settings globals.
 *
 * Content comes from src/migrations/data/design-content.json (built from
 * scripts/design/content.ts). Meta titles, descriptions and slugs are not touched.
 * Every step looks documents up by file name, title, path or slug, so re-running it updates
 * the same documents instead of creating duplicates.
 */

type Json = Record<string, unknown>

/** Existing site images reused where the design pointed at live-site photos. */
const EXISTING_FILES: Record<string, string> = {
  manchesterIntro: 'hall-5-1.jpeg',
  manchesterMediaWall: 'nf1900-mediawall.jpg',
  manchesterWhere: 'pexels-max-w-1673439416-34760007.jpg',
  manchesterType0: 'gas-fires.jpg',
  manchesterType1: 'luxury-electric.jpg',
  manchesterType2: 'stoves3.jpg',
  manchesterType3: 'Planika_Prime_Fire_2_Arrangement_23_3000px-scaled.jpg',
  aboutHeritage: 'fireplace-home.jpg',
  contactChester: '650sq-Suite-Orange-DeluxeLogs-Angle-2000x1554_LR.jpg',
  postStove: 'stoves3.jpg',
}

const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === 'object' && !Array.isArray(v)

/** Deep-merge plain objects (arrays and values from `b` replace those in `a`). */
const merge = (a: Json, b: Json): Json => {
  const out: Json = { ...a }
  for (const [k, v] of Object.entries(b)) out[k] = isObj(v) && isObj(a[k]) ? merge(a[k] as Json, v) : v
  return out
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const data = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/migrations/data/design-content.json'), 'utf8')) as Json
  const context = { disableRevalidate: true }
  const mediaAlt = data.mediaAlt as Record<string, string>
  const existingAlt = data.existingAlt as Record<string, string>
  const log = (msg: string) => payload.logger.info({ msg: `[design content] ${msg}` })

  const byFilename = async (filename: string) => {
    const found = await payload.find({ collection: 'media', where: { filename: { equals: filename } }, limit: 1, depth: 0, req })
    return found.docs[0] || null
  }

  // Design images are found again by sourceUrl "design:<file>", so a re-run never uploads twice
  const mediaIds = new Map<string, Promise<number | null>>()
  const upload = async (file: string): Promise<number | null> => {
    const sourceUrl = `design:${file}`
    const found = await payload.find({ collection: 'media', where: { sourceUrl: { equals: sourceUrl } }, limit: 1, depth: 0, req })
    if (found.docs[0]) return found.docs[0].id
    const filePath = path.resolve(process.cwd(), 'public/design/home', file)
    if (!fs.existsSync(filePath)) {
      log(`missing image ${file}`)
      return null
    }
    const doc = await payload.create({ collection: 'media', data: { alt: mediaAlt[file] || '', sourceUrl }, filePath, req, context })
    return doc.id
  }
  const media = (file: string) => {
    if (!mediaIds.has(file)) mediaIds.set(file, upload(file))
    return mediaIds.get(file)!
  }

  const existing = async (key: string): Promise<number | null> => {
    const doc = await byFilename(EXISTING_FILES[key] || '')
    if (!doc) {
      log(`existing image not found for ${key}`)
      return null
    }
    if (!doc.alt && existingAlt[key]) await payload.update({ collection: 'media', id: doc.id, data: { alt: existingAlt[key] }, req, context })
    return doc.id
  }

  /* Forms */
  const formIds: Record<string, number> = {}
  for (const [key, f] of Object.entries(data.forms as Record<string, Json>)) {
    const fields = (f.fields as Json[]).map((x) => ({
      ...x,
      ...(Array.isArray(x.options) ? { options: (x.options as string[][]).map(([label, value]) => ({ label, value })) } : {}),
    }))
    const docData = {
      title: f.title as string,
      submitButtonLabel: f.submitButtonLabel as string,
      fields,
      confirmationType: 'message',
      confirmationMessage: f.confirmation,
    } as never
    const found = await payload.find({ collection: 'forms', where: { title: { equals: f.title } }, limit: 1, depth: 0, req })
    const doc = found.docs[0]
      ? await payload.update({ collection: 'forms', id: found.docs[0].id, data: docData, req, context })
      : await payload.create({ collection: 'forms', data: docData, req, context })
    formIds[key] = doc.id
  }
  log(`forms ${Object.keys(formIds).join(', ')}`)

  /* Resolve $media / $existing / $form markers */
  const resolve = async (v: unknown): Promise<unknown> => {
    if (Array.isArray(v)) {
      const out: unknown[] = []
      for (const x of v) out.push(await resolve(x))
      return out
    }
    if (!isObj(v)) return v
    if (typeof v.$media === 'string') return media(v.$media)
    if (typeof v.$existing === 'string') return existing(v.$existing)
    if (typeof v.$form === 'string') return formIds[v.$form] ?? null
    const out: Json = {}
    for (const [k, x] of Object.entries(v)) out[k] = await resolve(x)
    return out
  }

  /* Reviews: the first three (the ones every reviews block shows by default) */
  const reviews = await payload.find({ collection: 'reviews', sort: 'createdAt', limit: 3, depth: 0, req })
  const designReviews = data.reviews as Json[]
  for (let i = 0; i < designReviews.length; i++) {
    const r = designReviews[i]
    const docData = { name: r.name as string, content: r.content as string, date: r.date as string, rating: 5 }
    if (reviews.docs[i]) await payload.update({ collection: 'reviews', id: reviews.docs[i].id, data: docData, req, context })
    else await payload.create({ collection: 'reviews', data: docData, req, context })
  }
  log('reviews')

  /* Pages and area pages */
  for (const p of data.pages as Json[]) {
    const found = await payload.find({ collection: 'pages', where: { path: { equals: p.path } }, limit: 1, depth: 0, req })
    if (!found.docs[0]) {
      log(`page ${p.path} not found`)
      continue
    }
    const layout = await resolve(p.layout)
    await payload.update({ collection: 'pages', id: found.docs[0].id, data: { template: p.template, layout, _status: 'published' } as never, req, context })
    log(`page ${p.path}`)
  }
  for (const l of data.locations as Json[]) {
    const found = await payload.find({ collection: 'locations', where: { slug: { equals: l.slug } }, limit: 1, depth: 0, req })
    if (!found.docs[0]) {
      log(`location ${l.slug} not found`)
      continue
    }
    const layout = await resolve(l.layout)
    await payload.update({ collection: 'locations', id: found.docs[0].id, data: { template: l.template, layout, _status: 'published' } as never, req, context })
    log(`location ${l.slug}`)
  }

  /* Posts */
  for (const p of data.posts as Json[]) {
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: p.slug } }, limit: 1, depth: 0, req })
    if (!found.docs[0]) continue
    const patch: Json = { _status: 'published' }
    if (p.excerpt) patch.excerpt = p.excerpt
    if (p.content) patch.content = p.content
    if (p.sidebarCard) patch.sidebarCard = await resolve(p.sidebarCard)
    await payload.update({ collection: 'posts', id: found.docs[0].id, data: patch as never, req, context })
    log(`post ${p.slug}`)
  }

  /* Alt text for blog featured images that have none (design alt where it has one) */
  const POST_IMAGE_ALT: Record<string, string> = {
    'what-to-burn-on-your-log-burning-stove': 'Grey freestanding wood-burning stove with a log basket beside a large window',
    'official-kalfire-dealer': 'Kalfire corner gas fire in a dark feature wall',
    'electric-fires-and-fireplaces-of-the-future': 'Electric fire',
    'unveiling-our-luxury-fireplace-showroom': 'Burning Desires luxury fireplace showroom in Preston',
  }
  for (const [slug, alt] of Object.entries(POST_IMAGE_ALT)) {
    const found = await payload.find({ collection: 'posts', where: { slug: { equals: slug } }, limit: 1, depth: 1, req })
    const img = found.docs[0]?.featuredImage
    if (img && typeof img === 'object' && !img.alt) await payload.update({ collection: 'media', id: img.id, data: { alt }, req, context })
  }

  /* Globals */
  for (const slug of ['header', 'footer', 'settings'] as const) {
    const current = (await payload.findGlobal({ slug, depth: 0, req })) as unknown as Json
    const patch = (await resolve(data[slug])) as Json
    const next = merge(current, patch)
    delete next.id
    delete next.createdAt
    delete next.updatedAt
    delete next.globalType
    await payload.updateGlobal({ slug, data: next as never, req, context })
    log(`global ${slug}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content migration: restore earlier content from a database backup if needed.
}
