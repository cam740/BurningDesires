import fs from 'fs'
import path from 'path'

import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Content for the second version of the design (December 2026). Every step reads the current value
 * and only writes what is missing or different, so the migration can run again safely.
 *
 * - Forms "Online estimate" (every estimator answer is a field) and "Ask our experts" (home page
 *   question form), each with one notification email like 20261203_100000_enquiry_emails:
 *   To = Site settings → Enquiry notification email, subject "New enquiry: <title>", body {{*:table}}.
 * - Online estimate global: its form.
 * - Header: "Inspiration" leaves the menus (the page and its URL stay); "Showroom" moves to the right,
 *   beside the new "Contact" link (was "Request a price").
 * - New design images uploaded to Media from public/design/home (found again by sourceUrl
 *   "design:<file>"). Uploads never use the migration's shared `req` (see 20261203_110000).
 * - Home page: new hero heading and subline with the online estimate card, the eyebrow line above
 *   the reviews, "Find the right fire for your home" cards, the brand row, the estimate band with the
 *   trust strip, the DIY SOS panel after the styles, and the "Ask our experts" form.
 * - /gas-fires: the hero card and the band under the range cards become the online estimate.
 *
 * Stored form submissions are never touched.
 */

type Json = Record<string, unknown>
const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v))
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

const text = (t: string) => ({ type: 'text', text: t, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const para = (t: string) => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, children: [text(t)] })
const rich = (...lines: string[]) => ({ root: { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr', children: lines.map(para) } })
const emailBody = (title: string) =>
  rich(`A new enquiry was sent from the website form "${title}":`, '{{*:table}}', 'Reply to this email to answer the customer directly (when they gave an email address).')

const FORMS: { title: string; submitButtonLabel: string; fields: Json[]; confirmation: string[] }[] = [
  {
    title: 'Online estimate',
    submitButtonLabel: 'Get my estimate',
    fields: [
      { blockType: 'text', name: 'fireType', label: 'Fire type', required: true },
      { blockType: 'text', name: 'install', label: 'Install or supply only' },
      { blockType: 'text', name: 'tier', label: 'Budget' },
      { blockType: 'text', name: 'setting', label: 'Setting' },
      { blockType: 'text', name: 'hearth', label: 'Hearth' },
      { blockType: 'text', name: 'chimney', label: 'Chimney' },
      { blockType: 'text', name: 'firstName', label: 'First name', required: true },
      { blockType: 'text', name: 'phone', label: 'Phone number', required: true },
      { blockType: 'email', name: 'email', label: 'Email address', required: true },
      { blockType: 'text', name: 'page', label: 'Sent from page' },
    ],
    confirmation: ['Thanks, we’ve got your details', 'We’ll be in touch with your estimate.'],
  },
  {
    title: 'Ask our experts',
    submitButtonLabel: 'Send message',
    fields: [
      { blockType: 'text', name: 'firstName', label: 'First Name', required: true, width: 50 },
      { blockType: 'text', name: 'phone', label: 'Phone Number', required: true, width: 50 },
      { blockType: 'email', name: 'email', label: 'Email Address', required: true, width: 100 },
      { blockType: 'textarea', name: 'question', label: 'Your question', width: 100 },
    ],
    confirmation: ['Thanks, we’ve got your message', 'One of our experts will be in touch.'],
  },
]

/** New design images, with alt text from the design. */
const IMAGES: Record<string, string> = {
  'cat-electric-2.jpg': 'British Fires Holbury electric fire on a pale wall',
  'cat-wood-2.jpg': 'DG Prostyle wood-burning fire with a log store in a neutral room',
  'cat-bio-p.jpg': 'Bioethanol fire built into a timber feature wall',
  'cat-gas-2.jpg': 'Kalfire gas fire in a beige, neutral living room',
  'brand-kalfire.png': 'Kalfire Fireplaces',
  'brand-chesneys.png': 'Chesneys',
  'brand-neverdark.png': 'Neverdark',
  'brand-britishfires.png': 'British Fires',
  'brand-planika.png': 'Planika',
}

const HOME = {
  heading: 'Bring warmth\nand style home',
  subline: 'Fireplace supply and installation\nfor effortless comfort',
  cardsHeading: 'Find the right fire for your home',
  cards: [
    {
      file: 'cat-electric-2.jpg',
      title: 'Electric fireplaces',
      url: '/electric-fires',
      text: 'Choose electric if you have no chimney. Inset, wall-mounted and media wall designs, with no flue needed.',
    },
    {
      file: 'cat-wood-2.jpg',
      title: 'Wood-burning stoves',
      url: '/stoves',
      text: 'Choose a stove for the glow of real wood. Multi-fuel and wood-burning models, fitted by HETAS-registered installers.',
    },
    {
      file: 'cat-bio-p.jpg',
      title: 'Bioethanol fires',
      url: '/bioethanol-fires',
      text: 'Choose bioethanol for a real flame with no chimney, flue or gas supply, from a range of leading brands.',
    },
    {
      file: 'cat-gas-2.jpg',
      title: 'Gas fireplaces',
      url: '/gas-fires',
      text: 'Choose gas for a real flame at the touch of a button. Inset, frameless and tunnel styles, fitted by Gas Safe registered engineers.',
    },
  ],
  brandsHeading: 'Explore our brands',
  brands: [
    { file: 'brand-kalfire.png', url: '/brands/kalfire', height: 48 },
    { file: 'brand-chesneys.png', url: '/brands/chesneys', height: 34 },
    { file: 'brand-neverdark.png', url: '/brands/neverdark', height: 44 },
    { file: 'brand-britishfires.png', url: '/brands/british-fires', height: 62 },
    { file: 'brand-planika.png', url: '/brands/planika', height: 42 },
  ],
  quoteHeading: 'Have a question?\nAsk our experts',
  quoteText:
    'We have experts on every type of fire, from gas and electric to bioethanol and wood-burning, and we can supply and install in every kind of home. Whatever you’d like to know, send us a message or give us a call and we’ll be happy to help.',
  quoteFootnote: 'Gas Safe & HETAS registered · Family business since 1991',
}

const link = (label: string, url: string) => ({ type: 'custom', newTab: false, url, label })

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[design v2] ${msg}` })

  /* ---------------------------------------------------------------- forms */
  const settings = (await payload.findGlobal({ slug: 'settings', depth: 0, req })) as unknown as Json
  const to = ((settings.enquiryEmail as string) || (settings.email as string) || '').trim()
  const formIds: Record<string, number> = {}
  for (const f of FORMS) {
    const found = await payload.find({ collection: 'forms', where: { title: { equals: f.title } }, limit: 1, depth: 0, req })
    if (found.docs[0]) {
      formIds[f.title] = found.docs[0].id
      log(`form ${f.title}: exists (#${found.docs[0].id}), left alone`)
      continue
    }
    const doc = await payload.create({
      collection: 'forms',
      data: {
        title: f.title,
        submitButtonLabel: f.submitButtonLabel,
        fields: f.fields,
        confirmationType: 'message',
        confirmationMessage: rich(...f.confirmation),
        emails: to ? [{ emailTo: to, subject: `New enquiry: ${f.title}`, message: emailBody(f.title) }] : [],
      } as never,
      req,
      context,
    })
    formIds[f.title] = doc.id
    log(`form ${f.title}: created (#${doc.id})${to ? `, notification to ${to}` : ', no enquiry email in Site settings'}`)
  }

  /* ---------------------------------------------------------------- estimator global */
  const est = (await payload.findGlobal({ slug: 'estimator', depth: 0, req })) as unknown as Json
  if (!est.form) {
    await payload.updateGlobal({ slug: 'estimator', data: { form: formIds['Online estimate'] } as never, req, context })
    log('online estimate: form set')
  }

  /* ---------------------------------------------------------------- header */
  const header = (await payload.findGlobal({ slug: 'header', depth: 0, req })) as unknown as Json
  const isInspiration = (n: Json) => /^\/inspiration\/?$/.test(String(n.url || '')) || /^inspiration$/i.test(String(n.label || '').trim())
  const nav = clone((header.navItems as Json[]) || [])
    .filter((n) => !isInspiration(n))
    .map((n) => (/^showroom$/i.test(String(n.label || '').trim()) ? { ...n, right: true } : n))
  const mobileNav = clone((header.mobileNav as Json[]) || []).filter((n) => !isInspiration(n))
  const headerData: Json = {}
  if (!same(nav, header.navItems)) headerData.navItems = nav
  if (!same(mobileNav, header.mobileNav || [])) headerData.mobileNav = mobileNav
  if (header.ctaLabel !== 'Contact') headerData.ctaLabel = 'Contact'
  if (!header.ctaUrl) headerData.ctaUrl = '/contact-us'
  if (Object.keys(headerData).length) {
    await payload.updateGlobal({ slug: 'header', data: headerData as never, req, context })
    log(`header: ${Object.keys(headerData).join(', ')}`)
  }

  /* ---------------------------------------------------------------- media */
  const media: Record<string, number | null> = {}
  for (const [file, alt] of Object.entries(IMAGES)) {
    const sourceUrl = `design:${file}`
    const found = await payload.find({ collection: 'media', where: { sourceUrl: { equals: sourceUrl } }, limit: 1, depth: 0, req })
    if (found.docs[0]) {
      media[file] = found.docs[0].id
      continue
    }
    const filePath = path.resolve(process.cwd(), 'public/design/home', file)
    if (!fs.existsSync(filePath)) {
      log(`image missing: ${filePath}`)
      media[file] = null
      continue
    }
    // Own request: an upload on the shared req would be written over later Media changes
    const doc = await payload.create({ collection: 'media', data: { alt, sourceUrl }, filePath, context })
    media[file] = doc.id
    log(`uploaded ${file}`)
  }

  /* ---------------------------------------------------------------- pages */
  const pageByPath = async (p: string) =>
    (await payload.find({ collection: 'pages', where: { path: { equals: p } }, limit: 1, depth: 0, draft: true, req })).docs[0] as unknown as
      | (Json & { id: number; layout?: Json[] })
      | undefined
  const save = async (doc: Json & { id: number }, layout: Json[], label: string) => {
    if (same(layout, doc.layout)) return log(`${label}: up to date`)
    await payload.update({ collection: 'pages', id: doc.id, data: { layout, _status: (doc._status as string) || 'published' } as never, req, context })
    log(label)
  }

  // Home
  const home = await pageByPath('/')
  if (!home?.layout?.length) log('home page not found')
  else if (home.layout.some((b) => b.blockType === 'dEstimate')) log('home: already on the new design')
  else {
    const out: Json[] = []
    let panel: Json | null = null
    const heroEyebrow = home.layout.find((b) => b.blockType === 'dHero' && b.style === 'home')?.eyebrow as string | undefined
    for (const b0 of home.layout) {
      const b = clone(b0)
      switch (b.blockType) {
        case 'dHero':
          if (b.style === 'home') Object.assign(b, { heading: HOME.heading, subline: HOME.subline, eyebrow: null, panel: 'estimate', showHelpMeChoose: true, showRating: true })
          break
        case 'dReviews':
          // The hero's eyebrow line now sits above the reviews
          Object.assign(b, { eyebrow: heroEyebrow || b.eyebrow || null, showTrust: false, link: link('See examples of our work', '/projects') })
          break
        case 'dCards':
          if (b.style === 'homeCats') {
            const old = (b.items as Json[]) || []
            b.heading = HOME.cardsHeading
            b.items = HOME.cards.map((c) => {
              const prev = old.find((o) => o.url === c.url)
              return { image: media[c.file] ?? prev?.image ?? null, title: c.title, text: c.text, url: c.url }
            })
          }
          break
        case 'dBrands':
          Object.assign(b, {
            heading: HOME.brandsHeading,
            helpTitle: null,
            helpText: null,
            helpLink: { type: 'custom', newTab: false, url: null, label: null },
            logos: HOME.brands.filter((l) => media[l.file]).map((l) => ({ image: media[l.file], url: l.url, height: l.height })),
            link: link('Discover all our brands', '/brands'),
          })
          break
        case 'dProjects':
          if (b.style === 'home' && b.panelTitle) {
            panel = {
              blockType: 'dPanel',
              eyebrow: b.panelEyebrow || null,
              title: b.panelTitle,
              url: b.panelUrl || null,
              text: b.panelText || null,
              link: link('View project', (b.panelUrl as string) || '/projects'),
            }
            Object.assign(b, { panelEyebrow: null, panelTitle: null, panelUrl: null, panelText: null, panelLink: { type: 'custom', newTab: false, url: null, label: null } })
          }
          out.push(b)
          out.push({ blockType: 'dEstimate', showTrust: true })
          continue
        case 'dQuote':
          Object.assign(b, { heading: HOME.quoteHeading, text: HOME.quoteText, form: formIds['Ask our experts'], footnote: HOME.quoteFootnote })
          break
      }
      out.push(b)
      if (b.blockType === 'dCards' && b.style === 'homeStyles' && panel) {
        out.push(panel)
        panel = null
      }
    }
    // Block ids are re-created by Payload for the new blocks; existing blocks keep theirs
    await save(home, out, 'home: new hero, cards, brands, estimate band, DIY SOS panel and question form')
  }

  // /gas-fires: the online estimate in the hero card and under the range cards
  const gas = await pageByPath('/gas-fires')
  if (gas?.layout?.length) {
    const layout = gas.layout.map((b0) => {
      const b = clone(b0)
      if (b.blockType === 'dHero' && b.showHelpMeChoose) b.panel = 'estimate'
      if (b.blockType === 'dRange' && b.helpTitle) b.showEstimate = true // the help bar's text stays stored
      return b
    })
    await save(gas, layout, '/gas-fires: online estimate in the hero and under the range cards')
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info({ msg: '[design v2] content changes are not reverted automatically (restore from a backup if needed)' })
}
