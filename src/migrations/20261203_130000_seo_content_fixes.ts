import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Content fixes from the SEO/technical audit (December 2026). Every step reads the current value and
 * only writes when something differs, so the migration can run again safely.
 *
 * H5  The three placeholder reviews (Mathew, Samantha, Daryl) are hidden ("Show on site" off), not deleted.
 * H6  tel:0177220716375 (a mistyped link in the area pages' showroom cards) → tel:01772716375;
 *     /gas-fires' "call us on 01772 974287" (only in the designer's mock-up, never on the live site) → 01772 716375.
 * M7  Live H1s, titles and descriptions restored where the rebuild changed them (home H1 "…transform your Preston home";
 *     /blog H1 "Blog"; 11 area-page H1s; 3 titles; 7 descriptions).
 * M8  Links to URLs that redirect are pointed at their final URL (content, menus, redirects themselves);
 *     the /locations hub drops the 11 duplicate "Electric fireplaces <town>" links (now the same URLs)
 *     and lists the restored area pages; /projects lists the Lytham Residential Project; footer link groups.
 * M9  Default share image (Site settings → SEO).
 * M12 One address format; footer contact fields cleared (the footer shows Site settings);
 *     structured-data business details; contact emails in content use the Site settings email.
 * M13 Blog posts whose body starts at H3 (no H2) have their headings moved up one level.
 * M14 Alt text for content images that had none (src/migrations/data/media-alt.json).
 * M15 Stub posts: the two with a matching project are unpublished and 301 to it; the rest noindex;
 *     their all-caps meta titles fixed. The furniture placeholder ("Customization for personal touch")
 *     removed from the product pages' benefits strip. "cozy" → "cosy", "customization" → "customisation".
 * L16 Titles over 60 / under 30 characters, and the missing BBQube description.
 */

type Json = Record<string, unknown>
const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v))
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

const SITE_RE = /^https?:\/\/(www\.)?burningdesires\.co\.uk/i
const ADDRESS = '137–141 Garstang Road\nFulwood\nPreston PR2 3EB'
const ADDRESS_LINE = '137–141 Garstang Road, Fulwood, Preston PR2 3EB'

/* M7: live wording (migration.csv old_* columns) */
const H1: Record<string, string> = {
  'alderley-edge': 'Fireplaces & Stoves in Alderley Edge',
  blackburn: 'Fireplaces & Gas Fires in Blackburn',
  bradford: 'Gas Fires, Log Burners & Fireplaces in Bradford',
  cheshire: 'Fireplaces & Log Burners in Cheshire',
  halifax: 'Log Burners & Fireplaces in Halifax',
  huddersfield: 'Fireplaces & Wood-Burning Stoves Huddersfield',
  lancashire: 'Fireplaces & Log Burner Installation in Lancashire',
  lancaster: 'Fireplaces & Stoves in Lancaster and Morecambe',
  manchester: 'Fireplaces & Stoves in Manchester',
  stockport: 'Fireplaces & Gas Fires in Stockport',
  'west-yorkshire': 'Fireplaces & Stoves in West Yorkshire',
}
const LOCATION_TITLE: Record<string, string> = {
  'alderley-edge': 'Fireplaces & Stoves, Alderley Edge | Burning Desires',
  blackburn: 'Fireplaces & Gas Fires, Blackburn | Burning Desires',
  stockport: 'Fireplaces & Gas Fires, Stockport | Burning Desires',
  // L16: over 60 characters
  'cheadle-hulme': 'Fireplaces Cheadle Hulme | Installation | Burning Desires',
  'electric-fireplaces-stoke-on-trent': 'Electric Fireplaces Stoke-on-Trent | Burning Desires',
}
const LOCATION_DESC: Record<string, string> = {
  blackburn: 'Find your ideal gas fire in Blackburn. Electric and bioethanol fires and log burners are also available. Book your visit to our Preston showroom today.',
  cheshire: 'Gas, electric, and bioethanol fires and log burners, installed across Cheshire by registered engineers. Visit the showroom now.',
  chester: 'Find your ideal gas fireplace in Chester. Electric, wood-burning log burner and bioethanol fire options also available. Book your showroom visit today.',
  huddersfield: 'Find your ideal fireplace in Huddersfield. Gas and electric fires, plus wood-burning stoves, supplied and installed. Book your showroom visit today.',
  lancashire: 'Find your ideal fireplace or log burner in Lancashire. Gas, electric, and bioethanol options, supplied and installed. Book your showroom visit today.',
  lancaster: 'Find your ideal fireplace or stove in Lancaster. Gas, electric and bioethanol fires, supplied and installed. Book your showroom visit today.',
  'west-yorkshire': 'Find your ideal fireplace or stoves in West Yorkshire. Gas, electric, and bioethanol fires, supplied and installed. Book your showroom visit.',
}
const HOME_H1 = 'Fireplaces that\ntransform your\nPreston home'
const BLOG_H1 = 'Blog'
/* L16 */
const PAGE_TITLE: Record<string, string> = {
  '/about': 'About Us | Fireplace Specialists in Preston | Burning Desires',
  '/locations': 'Areas We Cover | Fireplaces & Stoves | Burning Desires',
  '/projects': 'Fireplace Projects | Our Installations | Burning Desires',
}
const PRODUCT_META: Record<string, { title?: string; description?: string }> = {
  firebloom: { title: 'Firebloom Outdoor Fire | Burning Desires' },
  'bbqube-outdoor-grill-heater': {
    description: 'The BBQube outdoor grill and heater: cook and keep warm outside with one wood-fired stove. See it at our Preston showroom or enquire today.',
  },
}
/* M15: stub posts → matching project (301), otherwise noindex */
const STUB_TO_PROJECT: Record<string, string> = {
  'our-work-at-the-gilpin-hotel': '/projects/gilpin-hotel',
  'northcote-luxury-hotel': '/projects/northcote',
}

/** Title Case for the stubs' ALL-CAPS meta titles (small words lower case, as in the post titles). */
const titleCase = (s: string) => {
  const small = new Set(['a', 'an', 'and', 'at', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with'])
  return s
    .toLowerCase()
    .split(/(\s+)/)
    .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join('')
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[seo fixes] ${msg}` })
  const settings = (await payload.findGlobal({ slug: 'settings', depth: 0, req })) as unknown as Json
  const email = (settings.email as string) || ''

  /* ---------------------------------------------------------------- redirects → final destinations */
  const redirects = await payload.find({ collection: 'redirects', limit: 1000, depth: 1, pagination: false, req })
  const norm = (u: string) => {
    const p = u.replace(SITE_RE, '').split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase()
    return p || '/'
  }
  const targetOf = (r: (typeof redirects.docs)[number]): string | null => {
    const to = r.to as { type?: string; url?: string | null; reference?: { relationTo?: string; value?: unknown } | null } | undefined
    if (to?.type === 'reference' && isObj(to.reference?.value)) {
      const v = to.reference!.value as Json
      const rel = to.reference!.relationTo
      if (rel === 'posts') return `/blog/${v.slug}`
      if (rel === 'projects') return `/projects/${v.slug}`
      if (rel === 'locations') return `/locations/${v.slug}`
      if (rel === 'products') return `/product/${v.slug}`
      return (v.path as string) || null
    }
    return to?.url ? to.url.replace(SITE_RE, '') || '/' : null
  }
  const hop = new Map<string, string>()
  for (const r of redirects.docs) {
    const t = targetOf(r)
    if (r.from && t) hop.set(norm(r.from), t)
  }
  // Stub posts with a matching project now redirect there
  for (const [slug, to] of Object.entries(STUB_TO_PROJECT)) hop.set(`/blog/${slug}`, to)
  const finalOf = (url: string): string | null => {
    let cur = norm(url)
    const seen = new Set<string>()
    let out: string | null = null
    while (hop.has(cur) && !seen.has(cur)) {
      seen.add(cur)
      out = hop.get(cur)!
      cur = norm(out)
    }
    return out
  }

  /* ---------------------------------------------------------------- generic content pass */
  const textFixes: [RegExp, string][] = [
    [/\bcozy\b/g, 'cosy'],
    [/\bCozy\b/g, 'Cosy'],
    [/\bCOZY\b/g, 'COSY'],
    [/\bcustomization\b/g, 'customisation'],
    [/\bCustomization\b/g, 'Customisation'],
    [/\bCUSTOMIZATION\b/g, 'CUSTOMISATION'],
    [/01772 974287/g, '01772 716375'],
    [/137–141 Garstang Road, Fulwood, Preston, Lancs PR2 3EB/g, ADDRESS_LINE],
    ...(email
      ? ([
          [/sales@burningdesires\.co\.uk/g, email],
          [/enquiries@burningdesires\.uk/g, email],
        ] as [RegExp, string][])
      : []),
  ]
  const fixUrl = (u: string): string => {
    if (/^tel:/i.test(u)) {
      const digits = u.replace(/\D/g, '')
      if (digits === '0177220716375' || digits === '01772974287') return 'tel:01772716375'
      return u
    }
    if (/^mailto:/i.test(u) && email && /(sales@burningdesires\.co\.uk|enquiries@burningdesires\.uk)/i.test(u)) return `mailto:${email}`
    if (!(u.startsWith('/') || SITE_RE.test(u)) || u.startsWith('//')) return u
    const fin = finalOf(u)
    return fin ?? u
  }
  /** Walk a document value; returns the number of changes made in place. */
  const fixValue = (v: unknown, key = ''): [unknown, number] => {
    if (typeof v === 'string') {
      if (key === 'url' || key === 'href') {
        const n = fixUrl(v)
        return [n, n === v ? 0 : 1]
      }
      if (key === 'filename' || key === 'mimeType' || key === 'blockType' || key === 'slug' || key === 'path') return [v, 0]
      let s = v
      for (const [re, to] of textFixes) s = s.replace(re, to)
      return [s, s === v ? 0 : 1]
    }
    if (Array.isArray(v)) {
      let n = 0
      const out = v.map((x) => {
        const [y, c] = fixValue(x, key)
        n += c
        return y
      })
      return [out, n]
    }
    if (isObj(v)) {
      let n = 0
      const out: Json = {}
      for (const [k, x] of Object.entries(v)) {
        const [y, c] = fixValue(x, k)
        n += c
        out[k] = y
      }
      return [out, n]
    }
    return [v, 0]
  }

  type Coll = 'pages' | 'posts' | 'projects' | 'locations' | 'products'
  const docsOf = async (collection: Coll) => (await payload.find({ collection, limit: 2000, depth: 0, pagination: false, draft: false, req })).docs as unknown as Json[]
  const save = async (collection: Coll, doc: Json, data: Json, label: string) => {
    await payload.update({ collection, id: doc.id as number, data: { ...data, _status: doc._status || 'published' } as never, req, context })
    log(label)
  }

  const CONTENT_KEYS: Record<Coll, string[]> = {
    pages: ['layout'],
    projects: ['layout'],
    locations: ['layout'],
    posts: ['content', 'excerpt', 'sidebarCard'],
    products: ['description', 'supportingContent', 'benefits'],
  }

  const allLocations = (await docsOf('locations')).filter((d) => d._status === 'published')
  const allProjects = (await docsOf('projects')).filter((d) => d._status === 'published')

  for (const collection of ['pages', 'projects', 'locations', 'posts', 'products'] as Coll[]) {
    for (const doc of await docsOf(collection)) {
      const data: Json = {}
      let changes = 0
      for (const key of CONTENT_KEYS[collection]) {
        if (doc[key] === undefined || doc[key] === null) continue
        const [fixed, n] = fixValue(clone(doc[key]), key)
        if (n) {
          data[key] = fixed
          changes += n
        }
      }
      const layout = (data.layout || (doc.layout ? clone(doc.layout) : undefined)) as Json[] | undefined
      const slug = doc.slug as string
      const meta = { ...((doc.meta as Json) || {}) }
      let metaChanged = false
      const setMeta = (k: string, v: unknown) => {
        if (meta[k] !== v) {
          meta[k] = v
          metaChanged = true
        }
      }

      /* M7 area-page H1s (the page's hero heading; Manchester's design hero) */
      if (collection === 'locations' && H1[slug] && Array.isArray(layout)) {
        const hero = layout.find((b) => b.blockType === 'hero') || layout.find((b) => b.blockType === 'dHero')
        if (hero && hero.heading !== H1[slug]) {
          hero.heading = H1[slug]
          data.layout = layout
          changes++
        }
      }
      if (collection === 'locations') {
        if (LOCATION_TITLE[slug]) setMeta('title', LOCATION_TITLE[slug])
        if (LOCATION_DESC[slug]) setMeta('description', LOCATION_DESC[slug])
      }
      /* M7 home H1 */
      if (collection === 'pages' && doc.path === '/' && Array.isArray(layout)) {
        const hero = layout.find((b) => b.blockType === 'dHero')
        if (hero && hero.heading !== HOME_H1) {
          hero.heading = HOME_H1
          data.layout = layout
          changes++
        }
      }
      if (collection === 'pages' && PAGE_TITLE[doc.path as string]) setMeta('title', PAGE_TITLE[doc.path as string])

      /* M8 /locations hub: no duplicate links after the redirect fix, plus the restored area pages */
      if (collection === 'pages' && doc.path === '/locations' && Array.isArray(layout)) {
        for (const b of layout.filter((x) => x.blockType === 'linkList')) {
          const links = (b.links as Json[]) || []
          const linkUrl = (l: Json) => ((l.link as Json)?.url as string) || ''
          const seenUrl = new Set<string>()
          // Keep the last link to each URL ("Fireplaces <town>" after "Electric fireplaces <town>")
          const kept = [...links].reverse().filter((l) => {
            const u = norm(linkUrl(l))
            if (seenUrl.has(u)) return false
            seenUrl.add(u)
            return true
          }).reverse()
          for (const loc of allLocations) {
            const u = `/locations/${loc.slug}`
            if (seenUrl.has(u)) continue
            seenUrl.add(u)
            kept.push({ link: { type: 'custom', url: u, label: loc.title, newTab: false } })
          }
          // "Electric fireplaces …" first (as before), then the area pages in alphabetical order
          const label = (l: Json) => String((l.link as Json)?.label || '')
          const ordered = [...kept.filter((l) => /^electric/i.test(label(l))), ...kept.filter((l) => !/^electric/i.test(label(l))).sort((a, c) => label(a).localeCompare(label(c)))]
          if (!same(ordered.map(linkUrl), links.map(linkUrl))) {
            b.links = ordered.map((l) => {
              const { id: _id, ...rest } = l
              void _id
              return rest
            })
            data.layout = layout
            changes++
          }
        }
      }

      /* M8 /projects hub: the Lytham Residential Project was missing */
      if (collection === 'pages' && doc.path === '/projects' && Array.isArray(layout)) {
        const carousel = layout.find((b) => b.blockType === 'carousel' && Array.isArray(b.slides))
        const slides = (carousel?.slides as Json[]) || []
        const has = slides.some((s) => /lytham-residential-project/.test(String((s.link as Json)?.url || '')))
        const project = allProjects.find((p) => p.slug === 'lytham-residential-project')
        if (carousel && !has && project) {
          const imageOf = (p: Json): number | null => {
            let found: number | null = null
            const walk = (v: unknown, k = '') => {
              if (found) return
              if ((k === 'image' || k === 'images') && typeof v === 'number') found = v
              else if (Array.isArray(v)) v.forEach((x) => walk(x, k))
              else if (isObj(v)) Object.entries(v).forEach(([kk, x]) => walk(x, kk))
            }
            walk((p.meta as Json)?.image, 'image')
            walk(p.layout)
            return found
          }
          slides.push({
            image: imageOf(project),
            heading: 'Residential Project, \nLytham',
            content: null,
            link: { type: 'custom', newTab: false, url: '/projects/lytham-residential-project', label: 'View more' },
          })
          carousel.slides = slides
          data.layout = layout
          changes++
        }
      }

      /* M13 posts that start at H3: move headings up one level */
      if (collection === 'posts') {
        const content = (data.content || (doc.content ? clone(doc.content) : null)) as Json | null
        const kids = ((content?.root as Json)?.children as Json[]) || []
        const tags = kids.filter((k) => k.type === 'heading').map((k) => k.tag)
        if (tags.length && !tags.includes('h2') && tags.includes('h3')) {
          for (const k of kids) if (k.type === 'heading') k.tag = ({ h3: 'h2', h4: 'h3', h5: 'h4', h6: 'h5' } as Record<string, string>)[k.tag as string] || k.tag
          data.content = content
          changes++
        }
        /* M15 stub posts (no featured image, one line, by Helen Bailey on 1 Jan 2025) */
        const stub = !doc.featuredImage && doc.author === 'Helen Bailey' && String(doc.publishedAt || '').startsWith('2025-01-01')
        if (stub) {
          const t = (meta.title as string) || ''
          if (t && t === t.toUpperCase()) {
            const nice = titleCase(t)
            setMeta('title', nice.length + ' | Burning Desires'.length <= 60 ? `${nice} | Burning Desires` : nice)
          }
          if (doc.slug === 'transform-your-home-scandinavian-style') setMeta('title', 'Scandinavian Style Ideas | Burning Desires')
          if (STUB_TO_PROJECT[slug]) {
            if (doc._status === 'published') {
              await payload.update({ collection: 'posts', id: doc.id as number, data: { ...data, ...(metaChanged ? { meta } : {}), _status: 'draft' } as never, req, context })
              log(`post ${slug}: unpublished, 301 → ${STUB_TO_PROJECT[slug]}`)
            }
            continue
          }
          setMeta('noIndex', true)
        }
      }

      /* L16 product titles/descriptions */
      if (collection === 'products' && PRODUCT_META[slug]) {
        const pm = PRODUCT_META[slug]
        if (pm.title) setMeta('title', pm.title)
        if (pm.description && !meta.description) setMeta('description', pm.description)
      }

      if (metaChanged) {
        data.meta = meta
        changes++
      }
      if (changes) await save(collection, doc, data, `${collection} ${doc.path || slug}: ${changes} change(s)`)
    }
  }

  /* ---------------------------------------------------------------- redirects */
  for (const [slug, to] of Object.entries(STUB_TO_PROJECT)) {
    const from = `/blog/${slug}`
    const found = await payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1, depth: 0, req })
    if (!found.docs[0]) {
      await payload.create({ collection: 'redirects', data: { from, to: { type: 'custom', url: to } } as never, req, context })
      log(`redirect ${from} → ${to}`)
    }
  }
  // Every redirect goes straight to its final URL (no chains)
  const all = await payload.find({ collection: 'redirects', limit: 1000, depth: 1, pagination: false, req })
  for (const r of all.docs) {
    const t = targetOf(r)
    if (!t) continue
    const fin = finalOf(t)
    if (fin && norm(fin) !== norm(t) && norm(fin) !== norm(r.from)) {
      await payload.update({ collection: 'redirects', id: r.id, data: { to: { type: 'custom', url: fin } } as never, req, context })
      log(`redirect ${r.from}: ${t} → ${fin}`)
    }
  }

  /* ---------------------------------------------------------------- reviews (H5) */
  const PLACEHOLDER = /cozy retreat|exquisite design|first purchase from Burning Desires/i
  const reviews = await payload.find({ collection: 'reviews', limit: 500, depth: 0, pagination: false, req })
  for (const r of reviews.docs) {
    if (['Mathew', 'Samantha', 'Daryl'].includes(r.name) && PLACEHOLDER.test(r.content || '') && r.showOnSite !== false) {
      const [content] = fixValue(r.content, 'content')
      await payload.update({ collection: 'reviews', id: r.id, data: { showOnSite: false, content: content as string }, req, context })
      log(`review ${r.name}: hidden`)
    }
  }

  /* ---------------------------------------------------------------- media alt text (M14) */
  const ALT = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/migrations/data/media-alt.json'), 'utf8')) as Record<string, string>
  const noAlt = await payload.find({ collection: 'media', where: { or: [{ alt: { equals: '' } }, { alt: { exists: false } }] }, limit: 2000, depth: 0, pagination: false, req })
  let alts = 0
  for (const m of noAlt.docs) {
    const alt = m.filename ? ALT[m.filename] : undefined
    if (!alt) continue
    // Metadata only (no file): the shared req never carries an upload here
    await payload.update({ collection: 'media', id: m.id, data: { alt }, req, context })
    alts++
  }
  log(`alt text on ${alts} media`)

  /* ---------------------------------------------------------------- globals */
  // Settings: address format, business details, default share image, blog H1, benefits strip
  const s = (await payload.findGlobal({ slug: 'settings', depth: 0, req })) as unknown as Json
  const sPatch: Json = {}
  if (s.address !== ADDRESS) sPatch.address = ADDRESS
  const business = (s.business as Json) || {}
  if (!business.streetAddress) {
    sPatch.business = {
      streetAddress: '137–141 Garstang Road',
      addressLocality: 'Preston',
      addressRegion: 'Lancashire',
      postalCode: 'PR2 3EB',
      latitude: 53.7762,
      longitude: -2.7092,
      openingHours: [
        { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
        { days: ['Saturday'], opens: '09:00', closes: '16:00' },
      ],
      areaServed: ['Preston', 'Lancashire', 'Greater Manchester', 'Cheshire', 'West Yorkshire', 'Merseyside'].join('\n'),
    }
  }
  if (!s.defaultMetaImage) {
    const img = await payload.find({ collection: 'media', where: { sourceUrl: { equals: 'design:hero-location.jpg' } }, limit: 1, depth: 0, req })
    if (img.docs[0]) sPatch.defaultMetaImage = img.docs[0].id
  }
  if (s.blogPageTitle !== BLOG_H1) sPatch.blogPageTitle = BLOG_H1
  const product = clone((s.product as Json) || {})
  const benefits = ((product.benefits as Json[]) || []).filter((b) => !/customi[sz]ation for personal touch|tailor your furniture/i.test(`${b.title} ${b.text}`))
  if (benefits.length !== ((product.benefits as Json[]) || []).length) {
    product.benefits = benefits
    sPatch.product = product
  }
  if (Object.keys(sPatch).length) {
    await payload.updateGlobal({ slug: 'settings', data: sPatch as never, req, context })
    log(`settings: ${Object.keys(sPatch).join(', ')}`)
  }

  // Footer: contact details come from Site settings; link groups for area pages and projects
  const f = (await payload.findGlobal({ slug: 'footer', depth: 0, req })) as unknown as Json
  const fPatch: Json = {}
  if (f.phone || f.email || f.address) Object.assign(fPatch, { phone: null, email: null, address: null })
  if (!((f.linkGroups as Json[]) || []).length) {
    const place = (t: string) => t.replace(/^Fireplaces\s+/i, '')
    fPatch.linkGroups = [
      {
        title: 'Areas we cover',
        links: [...allLocations]
          .sort((a, b) => place(String(a.title)).localeCompare(place(String(b.title))))
          .map((l) => ({ label: place(String(l.title)), url: `/locations/${l.slug}` })),
      },
      {
        title: 'Our projects',
        links: [...allProjects].sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0)).map((p) => ({ label: String(p.title), url: `/projects/${p.slug}` })),
      },
    ]
  }
  if (Object.keys(fPatch).length) {
    await payload.updateGlobal({ slug: 'footer', data: fPatch as never, req, context })
    log(`footer: ${Object.keys(fPatch).join(', ')}`)
  }

  // Menus (header + footer) also link straight to final URLs
  for (const slug of ['header', 'footer'] as const) {
    const g = (await payload.findGlobal({ slug, depth: 0, req })) as unknown as Json
    const { id: _id, createdAt: _c, updatedAt: _u, globalType: _g, ...rest } = g
    void _id
    void _c
    void _u
    void _g
    const [fixed, n] = fixValue(clone(rest))
    if (n) {
      await payload.updateGlobal({ slug, data: fixed as never, req, context })
      log(`${slug}: ${n} link/text fix(es)`)
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content migration: restore from a database backup if needed.
}
