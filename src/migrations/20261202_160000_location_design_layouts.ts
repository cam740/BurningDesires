import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Area pages (/locations/*): rebuilds each page's layout from the Location template's
 * "(redesign)" blocks, in the design's section order, using the page's own copy and images:
 *
 *   intro → dFeature, "Why choose…" → dCards / dSteps, reviews → dReviews,
 *   "Which type…" / "Browse our range…" + media walls → dRange (+ dCards for benefits),
 *   "Where do we install…" → dShowroom, "How does … work?" + "How do we keep … safe?" → dTimeline,
 *   project panel → dProjects, "Find your fireplace…" / "See them for yourself" → dShowroom, FAQs → dFaq.
 *
 * The page's Hero block (H1 + intro line) and Showroom block (hero photo, map and contact
 * details) stay as they are: the area-page hero is still built from them and from
 * Site settings → Redesign → Area pages hero. The quote panel comes from AreaPage.
 *
 * Only shared content is added: the Address and Opening hours cards of the showroom section
 * and the project cards (both as on /locations/manchester and the home page), and the
 * "Our projects" heading and buttons. Pages that already use design blocks (Manchester) are
 * skipped, so the migration can run again safely.
 */

type Json = Record<string, unknown>
type Node = Json & { type?: string; children?: Node[]; text?: string; tag?: string; fields?: Json }
type Rich = { root: Node }

const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const idOf = (v: unknown) => (isObj(v) ? (v.id as number) : (v as number | null | undefined)) ?? null

/** Plain text of a rich text node. */
const plain = (n: Node | undefined): string => {
  if (!n) return ''
  if (n.type === 'linebreak') return '\n'
  if (typeof n.text === 'string') return n.text
  return (n.children || []).map(plain).join('')
}
const nodes = (r: unknown): Node[] => ((isObj(r) && isObj(r.root) ? ((r.root as Node).children as Node[]) : null) || [])
const blank = (n: Node) => n.type !== 'list' && !plain(n).trim()
const hasLink = (n: Node): boolean => n.type === 'link' || n.type === 'autolink' || (n.children || []).some(hasLink)
const rich = (from: unknown, children: Node[]): Rich | null => {
  if (!children.length) return null
  const root = isObj(from) && isObj(from.root) ? (from.root as Node) : { type: 'root', format: '', indent: 0, version: 1, direction: 'ltr' }
  return { root: { ...root, children } }
}
const paragraph = (children: Node[]): Node => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', textFormat: 0, children })
const textNode = (text: string): Node => ({ type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 })
const linkNode = (url: string, label: string, newTab = false): Node => ({
  type: 'link',
  format: '',
  indent: 0,
  version: 3,
  direction: 'ltr',
  fields: { url, newTab: Boolean(newTab), linkType: 'custom' },
  children: [textNode(label)],
})
/** Paragraph texts (no links) joined so the design's textarea fields keep the paragraph breaks. */
const joinParas = (ns: Node[]) =>
  ns
    .map((n) => plain(n).trim())
    .filter(Boolean)
    .join('\n\n')

/** A layout link field without its row id; undefined (field left out) when it has no URL. */
const cleanLink = (l: unknown): Json | undefined => {
  if (!isObj(l) || !(l.url || l.reference)) return undefined
  const { id: _id, ...rest } = l
  void _id
  return { ...rest, reference: isObj(rest.reference) ? { relationTo: (rest.reference as Json).relationTo, value: idOf((rest.reference as Json).value) } : rest.reference }
}
const linkUrl = (l: Json | undefined) => (l && typeof l.url === 'string' ? l.url : '')

/** "1. Free consultation" → "Free consultation": the design numbers the steps itself. */
const stripNumber = (s: string) => s.replace(/^\s*\d+\.\s+/, '')

/** List items → { label, url } (url only when the item is a link). */
const listLinks = (ns: Node[]) =>
  ns
    .filter((n) => n.type === 'list')
    .flatMap((l) => l.children || [])
    .map((li) => {
      const a = (li.children || []).find((c) => c.type === 'link')
      return { label: plain(li).trim(), url: (a?.fields?.url as string) || '' }
    })
    .filter((x) => x.label)

const kind = (b: Json) => b.blockType as string
const heading = (b: Json) => String(b.heading || '')

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const log = (msg: string) => payload.logger.info({ msg: `[location layouts] ${msg}` })

  // Shared pieces, taken from Manchester (already built from the design)
  const man = (await payload.find({ collection: 'locations', where: { slug: { equals: 'manchester' } }, limit: 1, depth: 0, req })).docs[0]
  const manLayout = ((man?.layout || []) as unknown as Json[]).map((b) => b)
  const manShowroom = manLayout.filter((b) => kind(b) === 'dShowroom').pop()
  const manProjects = manLayout.find((b) => kind(b) === 'dProjects')
  const strip = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(strip) : isObj(v) ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'id').map(([k, x]) => [k, strip(x)])) : v
  const sharedCards = ((manShowroom?.cards as Json[]) || []).filter((c) => c.title === 'Address' || c.title === 'Opening hours').map((c) => strip(c) as Json)
  const projectCards = ((manProjects?.items as Json[]) || []).map((c) => ({ ...(strip(c) as Json), image: idOf(c.image) }))
  const projectsHeading = (manProjects?.heading as string) || 'Our projects'
  const projectsLinks = ((manProjects?.links as Json[]) || []).map((l) => strip(l) as Json)

  const all = await payload.find({ collection: 'locations', limit: 200, depth: 0, pagination: false, req })
  for (const doc of all.docs) {
    const layout = (doc.layout || []) as unknown as Json[]
    if (doc.slug === 'manchester' || (doc.template && doc.template !== 'none') || layout.some((b) => /^d[A-Z]/.test(kind(b)))) {
      log(`${doc.slug}: already uses design blocks, skipped`)
      continue
    }

    const used = new Set<Json>()
    const take = (pred: (b: Json) => boolean) => {
      const b = layout.find((x) => !used.has(x) && pred(x))
      if (b) used.add(b)
      return b
    }
    const hero = take((b) => kind(b) === 'hero')
    const showroomBlock = take((b) => kind(b) === 'locationShowroom')
    const display = take((b) => kind(b) === 'displayImage')
    const intro = take((b) => kind(b) === 'textBlock')
    const why = take((b) => kind(b) === 'columns' && /^why choose/i.test(heading(b)))
    const reviews = take((b) => kind(b) === 'reviews')
    const types = take((b) => (kind(b) === 'carousel' && /which type/i.test(heading(b))) || (kind(b) === 'columns' && /browse our range/i.test(heading(b))))
    const gallery = take((b) => kind(b) === 'gallery')
    const benefits = take((b) => kind(b) === 'columns' && /benefits/i.test(heading(b)))
    const where = take(
      (b) =>
        (kind(b) === 'columns' && /^where/i.test(heading(b))) ||
        (kind(b) === 'textBlock' && nodes(b.content).some((n) => n.type === 'list') && !/safe/i.test(heading(b))),
    )
    const how = take((b) => (kind(b) === 'columns' || kind(b) === 'carousel') && /^how does/i.test(heading(b)))
    const safety = take((b) => kind(b) === 'textBlock' && /^how do we keep/i.test(heading(b)))
    const toProject = (b: Json) => /^\/projects\//.test(linkUrl(cleanLink(b.link)))
    const project = take((b) => kind(b) === 'twoColumn' && toProject(b))
    const visit = take(
      (b) =>
        kind(b) === 'callToAction' ||
        (kind(b) === 'twoColumn' && !toProject(b)) ||
        (kind(b) === 'textBlock' && /yourself|showroom/i.test(heading(b))),
    )
    const faqs = take((b) => kind(b) === 'faqs')
    const left = layout.filter((b) => !used.has(b))
    if (left.length) {
      // Never drop content: leave the page alone if a block has no place in the template
      log(`${doc.slug}: unmapped blocks ${left.map(kind).join(', ')}; page left unchanged`)
      continue
    }

    // Images that have no slot of their own fill the design's image slots (intro, areas, FAQs)
    const spare: number[] = []
    if (display && idOf(display.image)) spare.push(idOf(display.image)!)
    if (project?.image && idOf(project.image)) spare.push(idOf(project.image)!)
    const galleryImages = ((gallery?.images as Json[]) || []).map((g) => idOf(g.image)).filter((x): x is number => Boolean(x))
    const slides = (how && kind(how) === 'carousel' ? (how.slides as Json[]) : []) || []
    for (const s of slides) if (idOf(s.image)) spare.push(idOf(s.image)!)
    const asideImage = galleryImages.shift() || null
    spare.push(...galleryImages)
    const nextSpare = () => spare.shift() || null

    const out: Json[] = []
    if (hero) out.push(hero)

    // 2. Intro
    if (intro) {
      const l = cleanLink(intro.link)
      out.push({
        blockType: 'dFeature',
        style: 'card',
        alt: true,
        image: nextSpare(),
        heading: intro.heading,
        content: intro.content,
        links: l ? [{ link: l }] : [],
      })
    }

    // "Why choose us": image cards (or numbered columns when they have no images)
    if (why) {
      const items = (why.items as Json[]) || []
      const withImages = items.some((it) => idOf(it.image))
      const introText = joinParas(nodes(why.content))
      if (withImages) {
        out.push({
          blockType: 'dCards',
          style: 'benefits',
          heading: why.heading,
          intro: introText || null,
          items: items.map((it) => ({ image: idOf(it.image), title: it.heading, text: joinParas(nodes(it.content)) })),
        })
      } else {
        out.push({
          blockType: 'dSteps',
          style: 'why',
          heading: why.heading,
          intro: introText || null,
          items: items.map((it) => ({ title: it.heading, text: joinParas(nodes(it.content)) })),
        })
      }
    }

    // 3. Reviews + trust strip
    if (reviews) {
      out.push({ blockType: 'dReviews', heading: reviews.heading, reviews: ((reviews.reviews as unknown[]) || []).map(idOf), showAllLink: true, showTrust: true })
    }

    // 4. Fireplace types + media walls
    if (types || gallery) {
      const rows = ((types && kind(types) === 'carousel' ? types.slides : types?.items) as Json[]) || []
      const g = nodes(gallery?.intro)
      const gHead = g.find((n) => n.type === 'heading')
      const gRest = g.filter((n) => n !== gHead && !blank(n))
      const gLink = cleanLink(gallery?.link)
      if (gLink) gRest.push(paragraph([linkNode(linkUrl(gLink), String(gLink.label || ''), Boolean(gLink.newTab))]))
      out.push({
        blockType: 'dRange',
        cardStyle: 'pcards',
        heading: types?.heading || null,
        lead: joinParas(nodes(types?.content)) || null,
        asideTitle: gHead ? plain(gHead).trim() : gallery?.heading || null,
        asideImage,
        asideContent: rich(gallery?.intro, gRest),
        items: rows.map((it) => {
          const l = cleanLink(it.link)
          const body = nodes(it.content).filter((n) => !blank(n))
          if (l) body.push(paragraph([linkNode(linkUrl(l), String(l.label || ''), Boolean(l.newTab))]))
          return { image: idOf(it.image), title: it.heading, text: rich(it.content, body) }
        }),
      })
    }
    if (benefits) {
      out.push({
        blockType: 'dCards',
        style: 'benefits',
        heading: benefits.heading,
        intro: joinParas(nodes(benefits.content)) || null,
        items: ((benefits.items as Json[]) || []).map((it) => ({ image: idOf(it.image), title: it.heading, text: joinParas(nodes(it.content)) })),
      })
    }

    // 5. Where we install
    if (where) {
      let image: number | null = null
      let body: Node[] = []
      if (kind(where) === 'columns') {
        const items = (where.items as Json[]) || []
        const imgs = items.map((it) => idOf(it.image)).filter((x): x is number => Boolean(x))
        image = imgs.shift() || null
        spare.unshift(...imgs)
        body = items.flatMap((it) => nodes(it.content))
      } else body = nodes(where.content)
      if (!image) image = nextSpare()
      body = body.filter((n) => !blank(n))
      const firstList = body.findIndex((n) => n.type === 'list')
      const lead = firstList > 0 ? body.slice(0, firstList) : []
      const introText = lead.every((n) => !hasLink(n)) ? joinParas(lead) : ''
      const rest = body.filter((n) => n.type !== 'list' && !(introText && lead.includes(n)))
      const l = kind(where) === 'textBlock' ? cleanLink(where.link) : undefined
      out.push({
        blockType: 'dShowroom',
        style: 'flow',
        alt: true,
        heading: where.heading,
        intro: introText || null,
        image,
        cards: [{ content: rich(where.content, rest), linksStyle: 'list', links: listLinks(body), button: l }],
      })
    }

    // 6. How it works + safety panel
    if (how || safety) {
      const rows = ((how && kind(how) === 'carousel' ? how.slides : how?.items) as Json[]) || []
      out.push({
        blockType: 'dTimeline',
        heading: how?.heading || null,
        intro: joinParas(nodes(how?.content)) || null,
        items: rows.map((it) => ({ title: stripNumber(String(it.heading || '')), text: joinParas(nodes(it.content)) })),
        panelTitle: safety?.heading || null,
        panelContent: safety?.content || null,
        panelLink: cleanLink(how?.link) || cleanLink(safety?.link),
      })
    }

    // 7. Our projects
    if (project) {
      out.push({
        blockType: 'dProjects',
        style: 'band',
        heading: projectsHeading,
        links: projectsLinks,
        panelTitle: [project.eyebrow, project.heading].filter(Boolean).join(' '),
        panelUrl: linkUrl(cleanLink(project.link)) || null,
        panelText: project.content,
        panelLink: cleanLink(project.link),
        items: projectCards,
      })
    }

    // 8. Showroom: intro paragraphs, the shared address and hours cards, then the page's own text and button
    if (visit) {
      const body = nodes(visit.content).filter((n) => !blank(n))
      const introParas: Node[] = []
      while (introParas.length < 2 && body.length > 1 && !hasLink(body[0])) introParas.push(body.shift()!)
      const title = kind(visit) === 'twoColumn' ? [visit.eyebrow, visit.heading].filter(Boolean).join(' ') : visit.heading
      out.push({
        blockType: 'dShowroom',
        style: 'flow',
        heading: title,
        intro: joinParas(introParas) || null,
        image: idOf(visit.image) || nextSpare(),
        cards: [...sharedCards, { content: rich(visit.content, body), button: cleanLink(visit.link) }],
      })
    }
    // Map + contact details (also the source of the hero photo) follow the showroom section
    if (showroomBlock) out.push(showroomBlock)

    // 9. FAQs
    if (faqs) {
      out.push({ blockType: 'dFaq', style: 'flow', heading: faqs.heading, image: nextSpare(), questions: strip(faqs.questions) })
    }

    const layoutOut = out.map((b) => (b === hero || b === showroomBlock ? b : { ...b, blockName: null }))
    await payload.update({ collection: 'locations', id: doc.id, data: { layout: layoutOut, _status: 'published' } as never, req, context })
    log(`${doc.slug}: ${out.map(kind).join(', ')}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
