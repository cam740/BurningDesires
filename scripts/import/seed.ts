/**
 * Load scripts/import/data/content.json (produced by scrape.py) into Payload.
 *
 *   npm run import:seed
 *
 * Idempotent: documents are matched on path / slug / title / source URL and
 * updated in place, so it is safe to re-run after re-scraping.
 */
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { getPayload, type Payload } from 'payload'
import { EnvHttpProxyAgent, setGlobalDispatcher } from 'undici'

// Respect HTTP(S)_PROXY (Node's built-in fetch ignores it)
if (process.env.HTTPS_PROXY || process.env.https_proxy) setGlobalDispatcher(new EnvHttpProxyAgent())

const dirname = path.dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(fs.readFileSync(path.join(dirname, 'data/content.json'), 'utf8'))
const SITE = 'https://burningdesires.co.uk'
// Always spread into a fresh object per operation: Payload mutates req.context (e.g. the
// storage adapter sets skipCloudStorage), and a shared object would leak that between creates.
const ctx = { disableRevalidate: true }

const payload: Payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.default({
  config: await config,
})

const log = (...a: unknown[]) => console.log('[import]', ...a)
const hex = () => crypto.randomBytes(12).toString('hex')

/* ------------------------------------------------------------------ media */

const mediaCache = new Map<string, number | null>()
const failedHosts = new Map<string, number>()
const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  mp4: 'video/mp4',
}

/** WordPress thumbnails look like name-300x262.png; try the original first. */
const originalOf = (url: string) => url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1')

/**
 * The old WordPress media host (cms.burningdesires.co.uk) is not public to this
 * importer, but the live site's Next.js image optimiser proxies it. Without an
 * Accept header for webp/avif it returns the original format at full size.
 */
const fetchUrlOf = (url: string) => {
  const u = new URL(url, SITE)
  if (/(^|\.)cms\.burningdesires\.co\.uk$|nimpr\.uk$/.test(u.hostname)) {
    const canonical = `https://cms.burningdesires.co.uk${u.pathname}`
    return `${SITE}/_next/image?url=${encodeURIComponent(canonical)}&w=3840&q=75`
  }
  return u.toString()
}

async function download(url: string): Promise<{ buf: Buffer; type: string } | null> {
  const target = fetchUrlOf(url)
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(target, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)', Accept: '*/*' } })
      if ([400, 401, 403, 404].includes(res.status)) return null
      if (!res.ok) throw new Error(String(res.status))
      const buf = Buffer.from(await res.arrayBuffer())
      return { buf, type: res.headers.get('content-type')?.split(';')[0] || '' }
    } catch {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
    }
  }
  const host = new URL(target).hostname
  failedHosts.set(host, (failedHosts.get(host) || 0) + 1)
  return null
}

async function ensureMedia(rawUrl: string | null | undefined, alt = ''): Promise<number | null> {
  if (!rawUrl) return null
  const url = new URL(rawUrl, SITE).toString().replace(/^http:\/\//, 'https://').replace('cmses7l3qr.nimpr.uk', 'cms.burningdesires.co.uk')
  if (mediaCache.has(url)) return mediaCache.get(url)!
  const existing = await payload.find({
    collection: 'media',
    where: { sourceUrl: { equals: url } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs[0]) {
    mediaCache.set(url, existing.docs[0].id)
    return existing.docs[0].id
  }
  let file = null
  let finalUrl = url
  const orig = originalOf(url)
  if (orig !== url) {
    file = await download(orig)
    if (file) finalUrl = orig
  }
  if (!file) file = await download(url)
  if (!file) {
    log('  ! media unavailable', url)
    mediaCache.set(url, null)
    return null
  }
  const name = decodeURIComponent(path.basename(new URL(finalUrl).pathname))
  const ext = name.split('.').pop()?.toLowerCase() || ''
  const mimetype = MIME[ext] || file.type || 'application/octet-stream'
  try {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: alt || '', sourceUrl: url },
      file: { data: file.buf, mimetype, name, size: file.buf.length },
      context: { ...ctx },
    })
    mediaCache.set(url, doc.id)
    return doc.id
  } catch (e) {
    log('  ! media create failed', url, (e as Error).message)
    mediaCache.set(url, null)
    return null
  }
}

/* ------------------------------------------------------------------ rich text */

const blankParagraph = () => ({
  type: 'paragraph',
  version: 1,
  format: '',
  indent: 0,
  direction: null,
  textFormat: 0,
  textStyle: '',
  children: [],
})

function convertFragment(html: string) {
  if (!html.trim()) return []
  const state = convertHTMLToLexical({ editorConfig, html, JSDOM })
  return (state.root.children || []) as Record<string, unknown>[]
}

/**
 * HTML -> Lexical. The stock converter handles text, headings, lists and links;
 * images, YouTube iframes and tables are converted here into upload/block/table nodes.
 */
async function htmlToLexical(html: string | null | undefined) {
  if (!html || (!html.replace(/<[^>]+>/g, '').trim() && !/<img|<iframe|<table/.test(html))) return null
  const dom = new JSDOM(`<body>${html}</body>`)
  const doc = dom.window.document
  const body = doc.body

  // Repoint document links (PDFs etc.) at Payload media
  for (const a of Array.from(body.querySelectorAll('a[href]'))) {
    const href = a.getAttribute('href') || ''
    if (/\/wp-content\/uploads\//.test(href) && !/\.(jpe?g|png|webp|gif|svg)$/i.test(href)) {
      const id = await ensureMedia(href)
      if (id) {
        const m = await payload.findByID({ collection: 'media', id, depth: 0 })
        // Local files: keep site-relative; Vercel Blob: keep the absolute CDN URL
        if (m?.url)
          a.setAttribute('href', m.url.includes('/api/media/file/') ? m.url.replace(/^https?:\/\/[^/]+/, '') : m.url)
      }
    }
  }

  // Hoist images / iframes / tables to top level so they become their own nodes
  for (const el of Array.from(body.querySelectorAll('img, iframe, table'))) {
    let top: Element = el
    while (top.parentElement && top.parentElement !== body) top = top.parentElement
    if (top !== el) top.after(el)
  }

  const out: Record<string, unknown>[] = []
  let buffer = ''
  const flush = () => {
    out.push(...convertFragment(buffer))
    buffer = ''
  }

  for (const node of Array.from(body.childNodes)) {
    if (node.nodeType === 3) {
      if (node.textContent?.trim()) buffer += `<p>${node.textContent}</p>`
      continue
    }
    if (node.nodeType !== 1) continue
    const el = node as Element
    const tag = el.tagName.toLowerCase()
    if (tag === 'img') {
      flush()
      const id = await ensureMedia(el.getAttribute('src'), el.getAttribute('alt') || '')
      if (id)
        out.push({
          type: 'upload',
          version: 3,
          format: '',
          id: hex(),
          fields: null,
          relationTo: 'media',
          value: id,
        })
    } else if (tag === 'iframe') {
      flush()
      const src = el.getAttribute('src') || ''
      if (/youtube|youtu\.be/.test(src)) {
        out.push({
          type: 'block',
          version: 2,
          format: '',
          fields: { id: hex(), blockName: '', blockType: 'youtube', url: src },
        })
      }
    } else if (tag === 'table') {
      flush()
      const rows = Array.from(el.querySelectorAll('tr'))
      out.push({
        type: 'table',
        version: 1,
        format: '',
        indent: 0,
        direction: null,
        children: rows.map((tr) => ({
          type: 'tablerow',
          version: 1,
          format: '',
          indent: 0,
          direction: null,
          children: Array.from(tr.children).map((cell) => {
            const inner = cell.innerHTML.trim()
            const kids = convertFragment(/^<(p|h\d|ul|ol)/i.test(inner) ? inner : `<p>${inner}</p>`)
            return {
              type: 'tablecell',
              version: 1,
              format: '',
              indent: 0,
              direction: null,
              headerState: cell.tagName.toLowerCase() === 'th' ? 1 : 0,
              colSpan: Number(cell.getAttribute('colspan') || 1),
              rowSpan: Number(cell.getAttribute('rowspan') || 1),
              backgroundColor: null,
              children: kids.length ? kids : [blankParagraph()],
            }
          }),
        })),
      })
    } else {
      buffer += el.outerHTML
    }
  }
  flush()
  if (!out.length) return null
  return {
    root: {
      type: 'root',
      version: 1,
      format: '',
      indent: 0,
      direction: null,
      children: out,
    },
  }
}


/* ------------------------------------------------------------------ generic upsert */

async function upsert(
  collection: string,
  where: Record<string, unknown>,
  docData: Record<string, unknown>,
  draft = false,
) {
  const found = await payload.find({
    collection: collection as never,
    where: where as never,
    limit: 1,
    depth: 0,
    draft: true,
  })
  const args = {
    collection: collection as never,
    data: docData as never,
    context: { ...ctx },
    ...(draft ? { draft: false } : {}),
  }
  if (found.docs[0])
    return payload.update({
      ...args,
      id: (found.docs[0] as { id: number }).id,
    })
  return payload.create(args)
}


/* ------------------------------------------------------------------ forms */

const confirm = (msg: string) => ({
  root: {
    type: 'root',
    version: 1,
    format: '',
    indent: 0,
    direction: null,
    children: [
      {
        ...blankParagraph(),
        children: [{ type: 'text', version: 1, text: msg, format: 0, detail: 0, mode: 'normal', style: '' }],
      },
    ],
  },
})
const THANKS = 'Thank you for getting in touch. A member of our team will contact you shortly.'
const formIds: Record<string, number> = {}

async function seedForms() {
  for (const [key, f] of Object.entries(data.forms as Record<string, { title: string; submitButtonLabel: string; fields: Record<string, unknown>[] }>)) {
    const fields = f.fields.map((x) => {
      const out: Record<string, unknown> = { blockType: x.blockType, name: x.name, label: x.label, required: x.required }
      if (x.blockType !== 'checkbox') out.width = x.width ?? 50
      if (x.placeholder) out.placeholder = x.placeholder
      return out
    })
    const doc = await upsert(
      'forms',
      { title: { equals: f.title } },
      {
        title: f.title,
        submitButtonLabel: f.submitButtonLabel,
        fields,
        confirmationType: 'message',
        confirmationMessage: confirm(key === 'appointment' ? 'Thank you – your appointment request has been sent. We will call you to confirm a time.' : THANKS),
      },
    )
    formIds[key] = (doc as { id: number }).id
  }
  log('forms', Object.keys(formIds).length)
}

/* ------------------------------------------------------------------ resolve placeholders */

async function resolve(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    const out = []
    for (const v of value) {
      const r = await resolve(v)
      if (r !== undefined && r !== null) out.push(r)
    }
    return out
  }
  if (!value || typeof value !== 'object') return value
  const obj = value as Record<string, unknown>
  if ('$media' in obj) return ensureMedia(obj.$media as string, (obj.alt as string) || '')
  if ('$static' in obj) return ensureMedia(obj.$static as string, (obj.alt as string) || '')
  if ('$form' in obj) return formIds[obj.$form as string] ?? null
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (k.endsWith('_html')) {
      const lex = await htmlToLexical(v as string)
      if (lex) out[k.slice(0, -5)] = lex
    } else {
      const r = await resolve(v)
      if (r !== null && r !== undefined) out[k] = r // null groups crash Payload's validation
    }
  }
  return out
}

const metaOf = async (m: { title?: string; description?: string; image?: unknown; noIndex?: boolean } | null | undefined) =>
  m
    ? {
        title: m.title || undefined,
        description: m.description || undefined,
        image: (await resolve(m.image)) || undefined,
        noIndex: Boolean(m.noIndex),
      }
    : undefined

/** Layout blocks: drop rows whose image could not be imported where an image is the whole point. */
const cleanLayout = (layout: Record<string, unknown>[]) =>
  layout.map((b) => {
    if (b.blockType === 'gallery' && Array.isArray(b.images)) b.images = (b.images as { image?: unknown }[]).filter((i) => i.image)
    return b
  })

/* ------------------------------------------------------------------ defaults */

type AnyField = {
  type: string
  name?: string
  defaultValue?: unknown
  fields?: AnyField[]
  tabs?: { fields: AnyField[] }[]
}

/** Collect a field config's defaultValues into a data object (groups, rows, tabs, collapsibles). */
function defaultsOf(fields: AnyField[]): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const f of fields) {
    if (f.type === 'tabs') Object.assign(out, ...(f.tabs || []).map((t) => defaultsOf(t.fields)))
    else if ((f.type === 'row' || f.type === 'collapsible') && f.fields) Object.assign(out, defaultsOf(f.fields))
    else if (f.type === 'group' && f.name && f.fields) out[f.name] = defaultsOf(f.fields)
    else if (f.name && f.defaultValue !== undefined && typeof f.defaultValue !== 'function')
      out[f.name] = f.defaultValue
  }
  return out
}

/** Deep merge: values in `b` win, but undefined/null never overwrite. */
function merge(a: Record<string, unknown>, b: Record<string, unknown>): Record<string, unknown> {
  const out = { ...a }
  for (const [k, v] of Object.entries(b)) {
    if (v === undefined || v === null) continue
    out[k] =
      v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])
        ? merge(a[k] as Record<string, unknown>, v as Record<string, unknown>)
        : v
  }
  return out
}

const globalFields = (slug: string) =>
  (payload.config.globals.find((g) => g.slug === slug)?.fields || []) as unknown as AnyField[]

/* ------------------------------------------------------------------ main */

async function preloadMedia() {
  // Download every referenced image up front, a few at a time.
  const urls = new Map<string, string>()
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk)
    if (!v || typeof v !== 'object') return
    const o = v as Record<string, unknown>
    if (typeof o.$media === 'string') urls.set(o.$media, (o.alt as string) || '')
    if (typeof o.$static === 'string') urls.set(o.$static, '')
    for (const [k, x] of Object.entries(o)) {
      if (k.endsWith('_html') && typeof x === 'string') {
        for (const m of x.matchAll(/<img[^>]*src="([^"]+)"[^>]*?(?:alt="([^"]*)")?/g)) urls.set(m[1], m[2] || '')
      } else walk(x)
    }
  }
  walk(data)
  const list = [...urls.entries()]
  log(`media: ${list.length} referenced`)
  const queue = [...list]
  let done = 0
  await Promise.all(
    Array.from({ length: 6 }).map(async () => {
      while (queue.length) {
        const [u, alt] = queue.shift()!
        await ensureMedia(u, alt)
        if (++done % 50 === 0) log(`  media ${done}/${list.length}`)
      }
    }),
  )
}

// SEED_ONLY=globals (comma-separated: media,reviews,pages,projects,locations,products,posts,globals,redirects)
const ONLY = process.env.SEED_ONLY?.split(',').map((x) => x.trim())
const want = (step: string) => !ONLY || ONLY.includes(step)

async function ensureAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) return
  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs) return log('admin: users already exist, skipping')
  await payload.create({ collection: 'users', data: { email, password, name: 'Admin' } })
  log('admin user created:', email)
}

type LayoutDocData = {
  path: string
  slug: string
  title: string
  parentPath?: string | null
  breadcrumbParent?: string | null
  meta?: Record<string, unknown>
  layout: unknown[]
  showLatestPosts?: boolean
  showInstagram?: boolean
  hideHeaderFooter?: boolean
}

async function main() {
  await ensureAdmin()
  if (want('media')) await preloadMedia()
  await seedForms()

  if (want('reviews')) {
    for (const r of data.reviews) {
      await upsert('reviews', { name: { equals: r.name } }, { name: r.name, rating: r.rating, content: r.content })
    }
    log('reviews', data.reviews.length)
  }

  // Pages: parents before children
  const pages = [...(data.pages as LayoutDocData[])].sort((a, b) => a.path.split('/').length - b.path.split('/').length)
  const pageIds: Record<string, number> = {}
  for (const pg of want('pages') ? pages : []) {
    if (pg.parentPath && !pageIds[pg.parentPath]) {
      log('  ! page skipped (parent missing)', pg.path)
      continue
    }
    try {
      const layout = cleanLayout((await resolve(pg.layout)) as Record<string, unknown>[])
      const doc = await upsert(
        'pages',
        { path: { equals: pg.path } },
        {
          title: pg.title,
          slug: pg.path === '/' ? 'home' : pg.slug,
          parent: pg.parentPath ? (pageIds[pg.parentPath] ?? null) : null,
          layout,
          meta: await metaOf(pg.meta),
          showLatestPosts: Boolean(pg.showLatestPosts),
          showInstagram: Boolean(pg.showInstagram),
          hideHeaderFooter: Boolean(pg.hideHeaderFooter),
          _status: 'published',
        },
        true,
      )
      pageIds[pg.path] = (doc as { id: number }).id
      log('page', pg.path)
    } catch (e) {
      log('  ! page failed', pg.path, (e as Error).message)
    }
  }
  // Breadcrumb-only parents (e.g. Products above /gas-fires) once every page exists
  for (const pg of want('pages') ? pages : []) {
    if (pg.breadcrumbParent && pageIds[pg.path] && pageIds[pg.breadcrumbParent]) {
      await payload.update({
        collection: 'pages',
        id: pageIds[pg.path],
        data: { breadcrumbParent: pageIds[pg.breadcrumbParent] },
        context: { ...ctx },
      })
    }
  }

  for (const coll of ['projects', 'locations'] as const) {
    if (!want(coll)) continue
    let order = 0
    for (const d of data[coll] as LayoutDocData[]) {
      try {
        await upsert(
          coll,
          { slug: { equals: d.slug } },
          {
            title: d.title,
            slug: d.slug,
            sortOrder: order++,
            layout: cleanLayout((await resolve(d.layout)) as Record<string, unknown>[]),
            meta: await metaOf(d.meta),
            showLatestPosts: Boolean(d.showLatestPosts),
            showInstagram: Boolean(d.showInstagram),
            _status: 'published',
          },
          true,
        )
        log(coll, d.slug)
      } catch (e) {
        log(`  ! ${coll} failed`, d.slug, (e as Error).message)
      }
    }
  }

  if (want('products')) {
    let order = 0
    for (const p of data.products) {
      const resolved = (await resolve(p)) as Record<string, unknown>
      await upsert(
        'products',
        { slug: { equals: p.slug } },
        {
          title: p.title,
          slug: p.slug,
          price: p.price,
          sortOrder: order++,
          image: resolved.image,
          gallery: ((resolved.gallery as { image?: number }[]) || []).filter((g) => g.image),
          description: resolved.description,
          supportingHeading: p.supportingHeading,
          supportingContent: resolved.supportingContent,
          supportingButtonLabel: p.supportingButtonLabel,
          benefitsHeading: p.benefitsHeading,
          benefits: p.benefits,
          meta: await metaOf(p.meta),
          _status: 'published',
        },
        true,
      )
    }
    log('products', data.products.length)
  }

  const catIds: Record<string, number> = {}
  for (const post of data.posts)
    for (const c of post.categories) {
      if (catIds[c.slug]) continue
      const doc = await upsert('categories', { slug: { equals: c.slug } }, { title: c.title, slug: c.slug })
      catIds[c.slug] = (doc as { id: number }).id
    }
  for (const post of want('posts') ? data.posts : []) {
    try {
      await upsert(
        'posts',
        { slug: { equals: post.slug } },
        {
          title: post.title,
          slug: post.slug,
          publishedAt: post.publishedAt,
          excerpt: post.excerpt,
          author: post.author,
          featuredImage: (await resolve(post.featuredImage)) || null,
          content: (await htmlToLexical(post.content_html)) || confirm(post.excerpt || post.title),
          categories: post.categories.map((c: { slug: string }) => catIds[c.slug]).filter(Boolean),
          meta: await metaOf(post.meta),
          _status: 'published',
        },
        true,
      )
      log('post', post.slug)
    } catch (e) {
      log('  ! post failed', post.slug, (e as Error).message)
    }
  }

  if (want('globals')) {
    type N = { label: string; url?: string | null; style?: string; image?: unknown; children?: N[] }
    const header = {
      ...data.header,
      navItems: (data.header.navItems as N[]).map((l1) => ({
        label: l1.label,
        url: l1.url,
        style: l1.style,
        children: (l1.children || []).map((l2) => ({ label: l2.label, url: l2.url, image: l2.image })),
      })),
    }
    await payload.updateGlobal({
      slug: 'header',
      data: merge(defaultsOf(globalFields('header')), (await resolve(header)) as Record<string, unknown>) as never,
      context: { ...ctx },
    })
    await payload.updateGlobal({
      slug: 'footer',
      data: merge(defaultsOf(globalFields('footer')), (await resolve(data.footer)) as Record<string, unknown>) as never,
      context: { ...ctx },
    })
    const s = data.settings
    const settings = {
      ...s,
      logo: await ensureMedia('/images/logo/logo-scrolled.svg', 'Burning Desires'),
      logoLight: await ensureMedia('/images/logo/logo.svg', 'Burning Desires'),
      instagram: {
        ...s.instagram,
        images: (await Promise.all(
          s.instagram.images.map(async (i: { $static: string; url?: string }) => ({ image: await ensureMedia(i.$static, 'Instagram post'), url: i.url })),
        )).filter((i) => i.image),
      },
      product: {
        ...s.product,
        benefits: await Promise.all(
          s.product.benefits.map(async (b: { title: string; text: string; $icon?: string }) => ({
            title: b.title,
            text: b.text,
            icon: b.$icon ? await ensureMedia(b.$icon, b.title) : undefined,
          })),
        ),
      },
    }
    await payload.updateGlobal({
      slug: 'settings',
      data: merge(defaultsOf(globalFields('settings')), (await resolve(settings)) as Record<string, unknown>) as never,
      context: { ...ctx },
    })
    log('globals done')
  }

  for (const [from, to] of want('redirects') ? (data.redirects as [string, string][]) : []) {
    await upsert('redirects', { from: { equals: from } }, { from, to: { type: 'custom', url: to } })
  }
  log('redirects', data.redirects.length)
  if (failedHosts.size) log('media hosts that failed:', Object.fromEntries(failedHosts))
}

await main()
log('finished')
process.exit(0)
