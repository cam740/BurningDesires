import { Fragment } from 'react'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import type { Crumb } from '@/components/blocks/shared'
import type { DHeroBlock, Location, Setting } from '@/payload-types'
import { media as asMedia, telHref } from '@/lib/utils'

import { DFaq, DHero, DQuote, DReviews, type Ctx } from './blocks'
import { IPhone } from './icons'
import { DLink, DRich } from './ui'

type Block = NonNullable<Location['layout']>[number]

/** Design markup needs the template's scope; the other blocks keep the site's own styles. */
const Design = ({ children }: { children: React.ReactNode }) => (
  <div className="bd tpl-location area-sec">
    <div className="v3">{children}</div>
  </div>
)

/**
 * Area pages (/locations/*) without a redesign template: the Location template's hero,
 * reviews, FAQs and quote panel around the page's own content. Hero settings are in
 * Site settings → Redesign → Area pages hero.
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

  // Consecutive ordinary blocks render together; mapped blocks render as design sections
  const out: React.ReactNode[] = []
  let run: Block[] = []
  const flush = () => {
    if (run.length) out.push(<RenderBlocks key={`r${out.length}`} blocks={run} crumbs={crumbs} settings={settings} title={doc.title} />)
    run = []
  }
  for (const b of layout) {
    if (b === hero) continue
    if (b.blockType === 'locationShowroom') {
      flush()
      out.push(
        <Design key={b.id || `s${out.length}`}>
          <section className="show">
            <div className="wrap">
              <div className="show-grid">
                {b.mapEmbedUrl ? (
                  <iframe src={b.mapEmbedUrl} title="Map" className="area-map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                ) : null}
                <div className="info">
                  <div className="icard">
                    <div>
                      {b.contactLabel ? <h3>{b.contactLabel}</h3> : null}
                      {b.phone ? (
                        <p>
                          <a href={telHref(b.phone)} className="area-tel">
                            <IPhone />
                            {b.phone}
                          </a>
                        </p>
                      ) : null}
                      {b.email ? (
                        <a className="lnk" href={`mailto:${b.email}`} style={{ fontSize: 16 }}>
                          {b.email}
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
  }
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
      <Design>
        <DQuote block={{ blockType: 'dQuote' }} ctx={ctx} />
      </Design>
    </>
  )
}
