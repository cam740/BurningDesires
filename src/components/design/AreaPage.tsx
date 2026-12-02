import { Fragment } from 'react'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import type { Crumb } from '@/components/blocks/shared'
import type { DHeroBlock, Location, Setting } from '@/payload-types'
import { media as asMedia, telHref } from '@/lib/utils'

import { DFaq, DHero, DQuote, DReviews, type Ctx } from './blocks'
import { IPhone } from './icons'
import { DLink, DRich } from './ui'

type Block = NonNullable<Location['layout']>[number]

/** The "(redesign)" blocks (dHero, dFeature, dRange…). */
const isDesign = (b: Block) => /^d[A-Z]/.test(b.blockType)

/** Design markup needs the template's scope; the other blocks keep the site's own styles. */
const Design = ({ children }: { children: React.ReactNode }) => (
  <div className="bd tpl-location area-sec">
    <div className="v3">{children}</div>
  </div>
)

/**
 * Area pages (/locations/*) without a redesign template: the Location template's hero and
 * quote panel around the page's own sections. Hero settings are in Site settings → Redesign →
 * Area pages hero; the H1 and intro line come from the page's Hero block and the photo from its
 * Showroom block. The page's "(redesign)" blocks render as the Location template's sections
 * (see migration 20261202_160000_location_design_layouts); older blocks still render, with
 * reviews and FAQs in the design's style.
 */
export function AreaPage({ doc, crumbs, settings }: { doc: Location; crumbs: Crumb[]; settings: Setting }) {
  const layout = doc.layout || []
  const ctx: Ctx = { settings, crumbs, title: doc.title, swapHero: true }
  const ah = settings.areaHero
  const hero = layout.find((b) => b.blockType === 'hero')
  const showroom = layout.find((b) => b.blockType === 'locationShowroom')
  const heroImage = (showroom && showroom.blockType === 'locationShowroom' && asMedia(showroom.image) ? showroom.image : null) || ah?.image
  const heroBlock: DHeroBlock = {
    blockType: 'dHero',
    style: 'page',
    eyebrow: ah?.eyebrow,
    heading: (hero?.blockType === 'hero' && hero.heading) || doc.title,
    background: 'image',
    image: heroImage,
    showRating: ah?.showRating ?? true,
    showHelpMeChoose: ah?.showHelpMeChoose ?? true,
    textColor: ah?.textColor || 'light',
    overlay: ah?.overlay ?? true,
    firstStep: ah?.firstStep || 'tiles',
  }
  const lead = hero?.blockType === 'hero' ? <DRich data={hero.subheading} className="hero-lead" /> : null

  // Consecutive ordinary blocks render together, as do consecutive design ("(redesign)") blocks
  const out: React.ReactNode[] = []
  let run: Block[] = []
  let design: Block[] = []
  const flush = () => {
    if (run.length) out.push(<RenderBlocks key={`r${out.length}`} blocks={run} crumbs={crumbs} settings={settings} title={doc.title} />)
    if (design.length)
      out.push(
        <Design key={`d${out.length}`}>
          <RenderBlocks blocks={design} crumbs={crumbs} settings={settings} title={doc.title} design swapHero />
        </Design>,
      )
    run = []
    design = []
  }
  const hasQuote = layout.some((b) => b.blockType === 'dQuote')
  layout.forEach((b, i) => {
    if (b === hero || b.blockType === 'dHero') return
    if (isDesign(b)) {
      if (run.length) flush()
      design.push(b)
      return
    }
    if (design.length) flush()
    if (b.blockType === 'locationShowroom') {
      flush()
      // Straight after the showroom section it reads as that section's map and contact card
      const follows = layout[i - 1]?.blockType === 'dShowroom'
      out.push(
        <Design key={b.id || `s${out.length}`}>
          <section className={follows ? 'show area-contact' : 'show'}>
            <div className="wrap">
              <div className="show-grid">
                {b.mapEmbedUrl ? (
                  <iframe src={b.mapEmbedUrl} title={`Map: ${settings.siteName || 'Burning Desires'} showroom`} className="area-map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                ) : null}
                <div className="info">
                  <div className="icard">
                    <div>
                      {b.contactLabel ? <h3>{b.contactLabel}</h3> : null}
                      {settings.phone ? (
                        <p>
                          <a href={telHref(settings.phone)} className="area-tel">
                            <IPhone />
                            {settings.phone}
                          </a>
                        </p>
                      ) : null}
                      {settings.email ? (
                        <a className="lnk" href={`mailto:${settings.email}`} style={{ fontSize: 16 }}>
                          {settings.email}
                        </a>
                      ) : null}
                      {b.link ? <DLink className="btn" link={b.link} style={{ marginTop: 16 }} /> : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Design>,
      )
    } else if (b.blockType === 'reviews') {
      flush()
      out.push(
        <Design key={b.id || `v${out.length}`}>
          <DReviews block={{ blockType: 'dReviews', heading: b.heading, reviews: b.reviews, showAllLink: true, showTrust: true }} ctx={ctx} />
        </Design>,
      )
    } else if (b.blockType === 'faqs') {
      flush()
      out.push(
        <Design key={b.id || `f${out.length}`}>
          <DFaq block={{ blockType: 'dFaq', style: 'flow', heading: b.heading, questions: b.questions }} />
        </Design>,
      )
    } else run.push(b)
  })
  flush()
  return (
    <>
      <div className="bd tpl-location area-hero">
        <div className="v3">
          <DHero block={heroBlock} ctx={ctx} lead={lead} />
        </div>
      </div>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
      {hasQuote ? null : (
        <Design>
          <DQuote block={{ blockType: 'dQuote' }} ctx={ctx} />
        </Design>
      )}
    </>
  )
}
