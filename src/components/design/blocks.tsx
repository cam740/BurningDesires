import type { CSSProperties } from 'react'

import type {
  DBlogBlock,
  DBrandsBlock,
  DCardsBlock,
  DEstimateBlock,
  DFaqBlock,
  DFeatureBlock,
  DHeroBlock,
  DInstagramBlock,
  DPanelBlock,
  DProjectsBlock,
  DQuoteBlock,
  DRangeBlock,
  DReviewsBlock,
  DShowroomBlock,
  DStepsBlock,
  DStoryBlock,
  DTimelineBlock,
  Form,
  Media,
  Review,
  Setting,
} from '@/payload-types'
import { getLatestPosts, getReviews, visibleReviews } from '@/lib/payload'
import { media as asMedia, instagramReady, isInstagramPost, mediaUrl } from '@/lib/utils'

import type { Crumb } from '@/components/blocks/shared'

import { HelpMeChoose, type HmcCopy, QuoteForm } from './Forms'
import { EstimateEntry } from './EstimateEntry'
import { HeroFireMedia } from './HeroFire'
import { LgRefract } from './LgRefract'
import { IArrow, IChev, IGoogle, IPin } from './icons'
import { A, Br, DImg, DLink, DRich, heroImg, starText, telOf } from './ui'

/** swapHero: location pages put the place name in a small H1 and the eyebrow line in the big display type. */
export type Ctx = { settings: Setting; crumbs: Crumb[]; title: string; swapHero?: boolean; /** The page's design template (main = home). */ template?: string | null }

const formOf = (f: unknown) => (f && typeof f === 'object' && 'fields' in (f as Form) ? (f as Form) : null)
const two = (n: number) => String(n).padStart(2, '0')
const px = (n: number) => `${n}px`

/** A textarea with blank lines between paragraphs, as separate <p>s with the same props. */
function Paras({ text, ...props }: { text?: string | null } & React.HTMLAttributes<HTMLParagraphElement>) {
  if (!text) return null
  return (
    <>
      {text.split(/\n\s*\n/).map((t, i) => (
        <p key={i} {...props}>
          {t}
        </p>
      ))}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

export function hmcCopy(settings: Setting): HmcCopy | null {
  const h = settings.helpMeChoose
  if (!h?.form) return null
  const tiles: Record<string, string> = {}
  for (const t of h.tileImages || []) {
    const m = asMedia(t.image) as Media | null
    if (m?.url) tiles[t.value] = mediaUrl(m.url)
  }
  return {
    title: h.title || '',
    step2Title: h.step2Title || '',
    step3Title: h.step3Title || '',
    nextLabel: h.nextLabel || '',
    backLabel: h.backLabel || '',
    callLabel: h.callLabel || '',
    sendAnotherLabel: h.sendAnotherLabel || '',
    lastStepLabel: h.lastStepLabel || '',
    doneLabel: h.doneLabel || '',
    ofLabel: h.ofLabel || '',
    firstStep: h.firstStep === 'tiles' ? 'tiles' : 'dropdown',
    tiles,
  }
}

export function Hmc({ settings, className, firstStep, children }: { settings: Setting; className?: string; firstStep?: string | null; children?: React.ReactNode }) {
  const base = hmcCopy(settings)
  const copy = base && (firstStep === 'tiles' || firstStep === 'dropdown') ? { ...base, firstStep: firstStep as HmcCopy['firstStep'] } : base
  const form = formOf(settings.helpMeChoose?.form)
  if (!copy || !form) return null
  return (
    <HelpMeChoose form={form} copy={copy} className={className}>
      {children}
    </HelpMeChoose>
  )
}

export function GooglePill({ settings }: { settings: Setting }) {
  const r = settings.googleRating ?? 4
  return (
    <A className="gpill" href={settings.googleReviewsUrl}>
      <IGoogle />
      <span className="gp-t">
        <span className="gp-r">
          <span className="gp-stars" role="img" aria-label={`${r.toFixed(1)} out of 5 stars`}>
            {starText(r)}
          </span>
        </span>
        <span className="gp-l">{settings.ratingLabel}</span>
      </span>
    </A>
  )
}

export function Crumbs({ crumbs, last }: { crumbs: Crumb[]; last?: string | null }) {
  const all = [{ label: 'Home', url: '/' }, ...crumbs]
  return (
    <ol className="crumb">
      {all.map((c, i) =>
        i < all.length - 1 ? (
          <li key={c.url + i}>
            <A href={c.url}>{c.label}</A>
          </li>
        ) : (
          <li key={c.url + i} aria-current="page">
            {last || c.label}
          </li>
        ),
      )}
    </ol>
  )
}

/** Trust strip in the reviews section (absolute layout from the design). */
const trustPos: { left: number; width: number; style?: CSSProperties; vStyle?: CSSProperties; lStyle?: CSSProperties }[] = [
  { left: 134.26, width: 224.9, style: { textAlign: 'left' }, vStyle: { fontSize: 26.18 }, lStyle: { textAlign: 'center' } },
  { left: 406.1, width: 288.6 },
  { left: 748.4, width: 259.5 },
  { left: 1057.2, width: 280.8 },
]
const trustDiv = [390.44, 714.87, 1039.3]

function TrustAbs({ settings, top = 461 }: { settings: Setting; top?: number }) {
  const items = settings.trustStrip || []
  return (
    <div className="tr3" style={{ top }}>
      {items.map((t, i) => {
        const p = trustPos[i] || { left: 134 + i * 300, width: 260 }
        const style = { left: p.left, width: p.width, ...p.style }
        const inner = (
          <>
            <p className="ts-v" style={p.vStyle}>
              {t.value}
            </p>
            <p className="ts-l" style={p.lStyle}>
              {t.label}
            </p>
          </>
        )
        return [
          i > 0 ? <span key={`d${i}`} className="trd" style={{ left: trustDiv[i - 1] ?? p.left - 20 }} /> : null,
          t.url ? (
            <A key={t.id || i} href={t.url} style={style}>
              {inner}
            </A>
          ) : (
            <div key={t.id || i} style={style}>
              {inner}
            </div>
          ),
        ]
      })}
    </div>
  )
}

/** Trust strip in normal flow (blog hub). */
export function TrustFlow({ settings }: { settings: Setting }) {
  return (
    <div className="wrap">
      <div className="trust">
        {(settings.trustStrip || []).map((t, i) => {
          const inner = (
            <>
              <p className="ts-v" style={i === 0 ? { fontSize: 23.4 } : undefined}>
                {t.value}
              </p>
              <p className="ts-l">{t.label}</p>
            </>
          )
          return t.url ? (
            <A key={t.id || i} href={t.url}>
              {inner}
            </A>
          ) : (
            <div key={t.id || i}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}

const reviewDate = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Europe/London' }) : ''

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

export function DHero({ block, ctx, lead }: { block: DHeroBlock; ctx: Ctx; lead?: React.ReactNode }) {
  const home = block.style === 'home'
  const swap = Boolean(ctx.swapHero && !home && block.eyebrow)
  const fire = block.background === 'fire'
  const bg = !fire ? heroImg(block.image) : null
  // The form panel: "Help me choose" or the online estimate's tiles. The Google rating sits in
  // the panel (new design); without a panel it stays under the heading.
  const panel = block.showHelpMeChoose ? (block.panel === 'estimate' ? 'estimate' : 'helpMeChoose') : null
  const pill = block.showRating ? <GooglePill settings={ctx.settings} /> : null
  const pillOutside = Boolean(pill && !panel)
  // The photo is an <img> (LCP: high fetch priority, responsive) behind the text, styled like the
  // template's cover background; the template's default CSS background is switched off.
  const style = {
    '--hero-tint': 'rgba(26,23,21,0)',
    ...(bg ? { backgroundImage: 'none' } : {}),
  } as CSSProperties
  return (
    <section className={[home ? 'hero h3' : 'hero short h3', block.overlay && 'ov', block.textColor === 'light' && 'light'].filter(Boolean).join(' ')} style={style}>
      {bg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img {...bg} alt="" aria-hidden="true" className="hero-bg" style={{ objectPosition: block.imagePosition || 'center' }} />
      ) : null}
      {fire ? <HeroFireMedia poster="/design/home/hero-fire-poster.jpg" posterSmall="/design/home/hero-fire-poster-zoom.jpg" /> : null}
      {panel ? <LgRefract /> : null}
      <div className="fx">
        <div className="hero-txt" style={{ left: 142, top: home ? 170 : 136 }}>
          {!home && ctx.crumbs.length ? <Crumbs crumbs={ctx.crumbs} last={block.breadcrumbLabel} /> : null}
          {swap ? (
            <>
              <h1 className="eyebrow">{block.heading || ctx.title}</h1>
              <p className="hdisp">
                <Br text={block.eyebrow} />
              </p>
            </>
          ) : (
            <>
              {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
              <h1>
                <Br text={block.heading || ctx.title} />
              </h1>
            </>
          )}
          {block.subline ? (
            <p className="hero-sub">
              <Br text={block.subline} />
            </p>
          ) : null}
          {lead}
          {swap && pillOutside ? (
            <div className="gpill-flow">
              <GooglePill settings={ctx.settings} />
            </div>
          ) : null}
        </div>
        {!swap && pillOutside ? <GooglePill settings={ctx.settings} /> : null}
        {panel === 'estimate' ? <EstimateEntry variant="card" idPrefix="est-hero" rating={pill} /> : null}
        {panel === 'helpMeChoose' ? (
          <Hmc settings={ctx.settings} firstStep={block.firstStep}>
            {pill}
          </Hmc>
        ) : null}
      </div>
    </section>
  )
}

export async function DReviews({ block, ctx }: { block: DReviewsBlock; ctx: Ctx }) {
  const picked = visibleReviews((block.reviews || []).filter((r): r is Review => typeof r === 'object' && r !== null))
  const reviews = (picked.length ? picked : await getReviews()).slice(0, 3)
  const s = ctx.settings
  const eyebrow = block.eyebrow ? <p className="eyebrow s3-eyebrow">{block.eyebrow}</p> : null
  // No review is ticked "Show on site": no reviews, just the eyebrow line and the trust strip
  if (!reviews.length)
    return (
      <>
        {eyebrow ? (
          // Sized so the next section's heading sits where the reviews heading would (46px under the eyebrow)
          <section className="s3 rv3-none" style={{ height: 26, marginTop: 20 }}>
            <div className="fx">{eyebrow}</div>
          </section>
        ) : null}
        {block.showTrust ? (
          <section className="trust-only">
            <TrustFlow settings={s} />
          </section>
        ) : null}
      </>
    )
  // With the eyebrow line above it (new design) the heading sits at 146 and the cards at 260
  const top = eyebrow ? 79 : 0
  return (
    <section className="s3" style={{ height: (eyebrow ? 523 : 480) + (block.showTrust ? 80 : 0), marginTop: eyebrow ? 20 : undefined }}>
      <div className="fx">
        {eyebrow}
        <h2 className="t3h" style={{ left: 132, top: 67 + top, fontSize: 52, lineHeight: '58px', color: '#151616' }}>
          {block.heading}
        </h2>
        <div className="rv3" style={{ left: 132.6, top: eyebrow ? 260 : 133 }}>
          {reviews.map((r) => (
            <figure className="rv3c" key={r.id}>
              <div className="rv3t">
                <span className="rv3a" aria-hidden="true">
                  {(r.name || '?').trim().charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className="rev-name">{r.name}</p>
                  {r.date ? <p className="rev-date">{reviewDate(r.date)}</p> : null}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/home/google-g.png" alt="Google review" className="rv3g" loading="lazy" />
              </div>
              <div className="rev-stars" role="img" aria-label={`${r.rating || 5} out of 5 stars`}>
                {Array.from({ length: r.rating || 5 }).map((_, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src="/design/home/star.png" alt="" loading="lazy" />
                ))}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="vf" src="/design/home/verified.png" alt="" loading="lazy" />
              </div>
              <blockquote>“{r.content}”</blockquote>
            </figure>
          ))}
        </div>
        {block.showAllLink && s.googleReviewsUrl ? (
          <A className="rv3all" style={{ left: 134.5, top: 347 + top }} href={s.googleReviewsUrl}>
            <span>{s.reviewsLinkLabel}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/design/home/google.svg" alt="Google" loading="lazy" />
            <span className="gstars" aria-hidden="true">
              {starText(s.googleRating)}
            </span>
          </A>
        ) : null}
        <DLink className="br3-all" link={block.link} style={{ left: 134, right: 'auto', top: 498 }} arrow />
        {block.showTrust ? <TrustAbs settings={s} top={eyebrow ? 560 : 461} /> : null}
      </div>
    </section>
  )
}

const homeCatPos: CSSProperties[] = [
  { left: 136, top: 214 },
  { left: 729, top: 214 },
  { left: 136, top: 1154, width: 562 },
  { left: 729, top: 1154 },
]

export function DCards({ block }: { block: DCardsBlock }) {
  const items = block.items || []
  if (block.style === 'homeCats') {
    return (
      <section className="s3" style={{ height: 214 + Math.ceil(items.length / 2) * 940 + 33, marginTop: 20 }}>
        <div className="fx">
          <h2 className="t3h" style={{ left: 134, top: 100, fontSize: 52, lineHeight: '58px' }}>
            {block.heading}
          </h2>
          {items.map((it, i) => (
            <A key={it.id || i} className="cat3" style={homeCatPos[i] || { left: 136 + (i % 2) * 593, top: 214 + Math.floor(i / 2) * 940 }} href={it.url}>
              <DImg resource={it.image} sizes="(min-width: 1240px) 562px, 100vw" />
              <h3>{it.title}</h3>
              {it.text ? (
                <>
                  <span className="cat3-rule" />
                  <p className="cat3-d">{it.text}</p>
                </>
              ) : null}
            </A>
          ))}
        </div>
      </section>
    )
  }
  if (block.style === 'homeStyles') {
    return (
      <section className="s3" style={{ height: 782, marginTop: 20 }}>
        <div className="fx">
          <h2 className="t3h" style={{ left: 142, top: 100, fontSize: 52, lineHeight: '58px' }}>
            {block.heading}
          </h2>
          <div className="row3">
            {items.map((it, i) => (
              <A key={it.id || i} className="sty3" style={{ left: 142 + i * 395, top: 214 }} href={it.url}>
                <DImg resource={it.image} sizes="(min-width: 1240px) 370px, 262px" />
                <h3>{it.title}</h3>
                {it.text ? <p>{it.text}</p> : null}
              </A>
            ))}
          </div>
        </div>
      </section>
    )
  }
  if (block.style === 'benefits') {
    return (
      <section className={block.alt ? 'sec alt' : 'sec'}>
        <div className="wrap">
          <div className="sec-intro center">
            <h2 className="h2m">{block.heading}</h2>
            <Paras text={block.intro} />
          </div>
          <div className="g4" style={{ marginTop: 0 }}>
            {items.map((it, i) => (
              <div className="icol" key={it.id || i}>
                <DImg resource={it.image} className="icol-img" sizes="(min-width: 1240px) 280px, 50vw" />
                <h3>{it.title}</h3>
                {it.text ? <p>{it.text}</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={block.alt ? 'sec alt' : 'sec'}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2 className="h2" style={{ lineHeight: 1 }}>
              {block.heading}
            </h2>
            {block.intro ? <p style={{ margin: '18px 0 0' }}>{block.intro}</p> : null}
          </div>
        </div>
        <div className="rgrid">
          {items.map((it, i) => (
            <A className="rcard" key={it.id || i} href={it.url}>
              <DImg resource={it.image} sizes="(min-width: 1240px) 280px, 50vw" />
              <h3>{it.title}</h3>
              {it.text ? <p>{it.text}</p> : null}
            </A>
          ))}
        </div>
      </div>
    </section>
  )
}

const logoPos: CSSProperties[] = [
  { left: 461, top: 97 },
  { left: 678, top: 96 },
  { left: 882, top: 114 },
]

export function DBrands({ block }: { block: DBrandsBlock }) {
  // New design: a heading, one row of logos and an underlined "Discover all our brands" link,
  // straight under the product cards (the help bar has moved to the estimate band).
  if (!block.helpTitle) {
    return (
      <section className="s3 br3" style={{ height: 176 }}>
        <div className="fx">
          <div className="br3-blk" style={{ top: 0 }}>
            <h2 className="t3h br3-h">
              <Br text={block.heading?.replace(/\s*\n\s*/g, ' ')} />
            </h2>
            <div className="br3-row">
              {(block.logos || []).map((l, i) => {
                const m = asMedia(l.image) as Media | null
                const h = l.height || 44
                return (
                  <A key={l.id || i} className="logo3" href={l.url}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m?.url ? mediaUrl(m.url) : ''}
                      alt={m?.alt || ''}
                      width={m?.width || undefined}
                      height={m?.height || undefined}
                      style={{ height: h, width: 'auto' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </A>
                )
              })}
            </div>
            <DLink className="br3-all" link={block.link} arrow />
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="s3 z2" style={{ height: 343 }}>
      <div className="fx">
        <span className="rule3" style={{ left: 134, top: 0, width: 1161 }} />
        <h2 className="t3h" style={{ left: 132, top: 62, fontSize: 52, lineHeight: '55.68px', fontWeight: 400, width: 299, whiteSpace: 'nowrap' }}>
          <Br text={block.heading} />
        </h2>
        {(block.logos || []).map((l, i) => {
          const m = asMedia(l.image) as Media | null
          return (
            <A key={l.id || i} className="logo3" style={logoPos[i] || { left: 461 + i * 210, top: 100 }} href={l.url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m?.url ? mediaUrl(m.url) : ''}
                alt={m?.alt || ''}
                style={{ width: m?.width || undefined, height: m?.height || undefined }}
                loading="lazy"
                decoding="async"
              />
            </A>
          )
        })}
        <DLink className="btn-out" link={block.link} style={{ position: 'absolute', left: 1039, top: 109, width: 216 }} />
        <div className="hb3" style={{ left: 132, top: 255 }}>
          <h3 style={{ left: 21, top: 22, position: 'absolute' }}>{block.helpTitle}</h3>
          {block.helpText ? <p style={{ left: 21, top: 53, position: 'absolute' }}>{block.helpText}</p> : null}
          <DLink className="btn" link={block.helpLink} />
        </div>
      </div>
    </section>
  )
}

export function DProjects({ block }: { block: DProjectsBlock }) {
  const items = block.items || []
  if (block.style === 'band') {
    return (
      <section className="projs pv2">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="fr">{block.heading}</h2>
            </div>
            <div className="btns">
              {(block.links || []).map((l, i) => (
                <DLink key={l.id || i} link={l.link} className={i === 0 ? 'btn' : 'btn-out'} />
              ))}
            </div>
          </div>
          {block.panelTitle ? (
            <div className="diy2 tall">
              <h3>
                <A href={block.panelUrl}>{block.panelTitle}</A>
              </h3>
              <DRich data={block.panelText} className="diy2-txt" />
              <DLink className="btn" link={block.panelLink} />
            </div>
          ) : null}
          <div className="g4p">
            {items.map((it, i) => (
              <A className="pcard2" key={it.id || i} href={it.url}>
                <DImg resource={it.image} sizes="(min-width: 1240px) 280px, 50vw" />
                <span>
                  <h3>{it.title}</h3>
                  {it.text ? <p>{it.text}</p> : null}
                </span>
              </A>
            ))}
          </div>
        </div>
      </section>
    )
  }
  const btn = block.links?.[0]?.link
  return (
    <section className="s3" style={{ height: block.panelTitle ? 1111 : 768, marginTop: 20 }}>
      <div className="fx">
        <h2 className="t3h" style={{ left: 128.5, top: 100, fontSize: 52, lineHeight: '58px' }}>
          {block.heading}
        </h2>
        <DLink className="br3-all" link={btn} style={{ top: 117 }} arrow />
        {/* "display: contents" on desktop; a sideways-scrolling row on phones */}
        <div className="row3">
          {items.map((it, i) => (
            <A className="pc3" key={it.id || i} style={{ left: [133, 431, 730, 1028][i] ?? 133 + i * 298, top: 214 }} href={it.url}>
              <DImg resource={it.image} sizes="(min-width: 1240px) 280px, 244px" />
              <span>
                <h3>{it.title}</h3>
                {it.text ? <p>{it.text}</p> : null}
              </span>
            </A>
          ))}
        </div>
        {block.panelTitle ? (
          <div className="diy3" style={{ left: 134, top: 845 }}>
            {block.panelEyebrow ? <p className="d3e">{block.panelEyebrow}</p> : null}
            <h3>
              <A href={block.panelUrl}>{block.panelTitle}</A>
            </h3>
            <DRich data={block.panelText} className="d3p" />
            <DLink className="btn" link={block.panelLink} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function DQuote({ block, ctx }: { block: DQuoteBlock; ctx: Ctx }) {
  const q = ctx.settings.quote
  const heading = block.heading || q?.heading
  const text = block.text || q?.text
  const form = formOf(block.form) || formOf(q?.form)
  return (
    <section className="cta c3" data-surface="dark">
      <div className="fx">
        <h2 className="fr" style={{ position: 'absolute', left: 132.5, top: 112 }}>
          <Br text={heading} />
        </h2>
        {text ? (
          <p className="c3p" style={{ left: 133, top: 238 }}>
            {text}
          </p>
        ) : null}
        {form ? (
          <QuoteForm
            form={form}
            callLabel={q?.callLabel || ''}
            phone={ctx.settings.phone}
            tel={telOf(ctx.settings.phone)}
            note={block.footnote || q?.note}
            againLabel={ctx.settings.helpMeChoose?.sendAnotherLabel || ''}
            style={{ position: 'absolute', left: 740.5, top: 100, width: 552, padding: 0 }}
          />
        ) : null}
      </div>
    </section>
  )
}

type Para = { root: { children: unknown[] } & Record<string, unknown> }
const paragraphs = (data: unknown) => {
  const root = (data as Para | null)?.root
  if (!root?.children) return []
  return root.children.map((c) => ({ root: { ...root, children: [c] } }))
}

/** Natural aspect ratio of a media item as a CSS variable (used by the Location template). */
const ratio = (m: unknown): CSSProperties | undefined => {
  const x = asMedia(m) as Media | null
  return x?.width && x?.height ? ({ '--ar': `${x.width} / ${x.height}` } as CSSProperties) : undefined
}

/** Plain text of a rich text node. */
const plain = (n: unknown): string => {
  const node = n as { text?: string; children?: unknown[]; type?: string }
  if (node.type === 'linebreak') return '\n'
  if (typeof node.text === 'string') return node.text
  return (node.children || []).map(plain).join('')
}

function Hours({ hours, style }: { hours?: { label?: string | null; value?: string | null; id?: string | null }[] | null; style?: CSSProperties }) {
  if (!hours?.length) return null
  return (
    <table className="htable" style={style}>
      <tbody>
        {hours.map((h, i) => (
          <tr key={h.id || i}>
            <th scope="row">{h.label}</th>
            <td>{h.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function DFeature({ block }: { block: DFeatureBlock }) {
  const links = block.links || []
  const buttons = links.length ? (
    links.map((l, i) => <DLink key={l.id || i} link={l.link} className={i === 0 ? 'btn' : 'btn-out'} style={i === 0 && block.style === 'home' ? { width: 237 } : undefined} />)
  ) : null
  if (block.style === 'home') {
    const paras = paragraphs(block.content)
    return (
      <section className="s3" style={{ height: 841 }}>
        <div className="fx">
          <div className="bs3" style={{ left: 133, top: 100 }}>
            <DImg resource={block.image} sizes="(min-width: 1240px) 600px, 100vw" />
            <h2 className="fr" style={{ left: 631.5, top: 118.8 }}>
              <Br text={block.heading} />
            </h2>
            {paras.map((p, i) => (
              <p key={i} style={{ left: 631.5, top: 257.8 + i * 91.4 }}>
                {plain(p.root)}
              </p>
            ))}
            {buttons ? (
              <div className="btns" style={{ left: 634, top: 440.2 }}>
                {buttons}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={block.alt ? 'besp alt' : 'besp'}>
      <div className="wrap">
        <div className="besp-card">
          <DImg resource={block.image} sizes="(min-width: 1240px) 580px, 100vw" style={ratio(block.image)} />
          <div className="besp-txt">
            <h2 className="h2">
              <Br text={block.heading} />
            </h2>
            <DRich data={block.content} checks />
            {block.hoursTitle ? <p style={{ margin: 0, fontWeight: 700, color: '#1A1715', fontSize: 14 }}>{block.hoursTitle}</p> : null}
            <Hours hours={block.hours} style={{ maxWidth: 380 }} />
            {buttons ? <div className="btns">{buttons}</div> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

export function DSteps({ block }: { block: DStepsBlock }) {
  const items = block.items || []
  if (block.style === 'home') {
    return (
      <section className="s3 how3" style={{ height: 632 }}>
        <div className="fx">
          <h2 className="t3h" style={{ left: 132, top: 100, fontSize: 52, lineHeight: '58px' }}>
            {block.heading}
          </h2>
          {block.intro ? (
            <p className="h3p" style={{ left: 132, top: 182, width: 1050 }}>
              {block.intro}
            </p>
          ) : null}
          {items.map((it, i) => (
            <div className="stp" key={it.id || i} style={{ left: 132 + i * 395, top: 263 }}>
              <span className="stn">{two(i + 1)}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </section>
    )
  }
  return (
    <section className="why">
      <div className="wrap">
        <h2 className="h2m">{block.heading}</h2>
        <Paras text={block.intro} className="why-sub" />
        <div className="why4" style={{ '--n': items.length } as CSSProperties}>
          {items.map((it, i) => (
            <div key={it.id || i}>
              <span className="wn">{two(i + 1)}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DTimeline({ block }: { block: DTimelineBlock }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div style={{ maxWidth: 760 }}>
            <h2 className="h2" style={{ lineHeight: 1 }}>
              {block.heading}
            </h2>
            <Paras text={block.intro} style={{ margin: '18px 0 0' }} />
          </div>
        </div>
        <div className="g75">
          <ol className="steps">
            {(block.items || []).map((it, i) => (
              <li className="step" key={it.id || i}>
                <span className="num">{i + 1}</span>
                <div className="scard">
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {block.panelTitle ? (
            <div className="dpanel" data-surface="dark">
              <h3>{block.panelTitle}</h3>
              <DRich data={block.panelContent} checks />
              <DLink className="btn" link={block.panelLink} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export function DStory({ block }: { block: DStoryBlock }) {
  return (
    <section className="range">
      <div className="wrap" style={{ paddingTop: 40 }}>
        <div className="range-top" style={{ gridTemplateColumns: 'minmax(0,5fr) minmax(0,7fr)' }}>
          <div className="range-intro" style={{ position: 'sticky', top: 104 }}>
            <h2 className="h2">{block.heading}</h2>
            {block.lead ? <p className="lead">{block.lead}</p> : null}
            {block.link ? (
              <div className="btns" style={{ marginTop: 28 }}>
                <DLink className="btn" link={block.link} />
              </div>
            ) : null}
          </div>
          <ol className="steps" style={{ paddingTop: 37 }}>
            {(block.items || []).map((it, i) => (
              <li className="step" key={it.id || i}>
                <span className="num">{i + 1}</span>
                <div className="scard">
                  <p>{it.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function DRange({ block, ctx }: { block: DRangeBlock; ctx: Ctx }) {
  const cats = block.cardStyle !== 'pcards'
  const asideParas = paragraphs(block.asideContent)
  return (
    <section className="range">
      <div className="wrap" style={cats ? undefined : { paddingTop: 52 }}>
        <div className="range-top">
          <div className="range-intro">
            <h2 className="h2">{block.heading}</h2>
            <Paras text={block.lead} className="lead" />
          </div>
          {block.asideTitle ? (
            <div className="surr">
              <h3>{block.asideTitle}</h3>
              {block.asideText ? <p>{block.asideText}</p> : null}
              {block.pills?.length ? (
                <div className="bpills">
                  {block.pills.map((p, i) => (
                    <A key={p.id || i} className="pill" href={p.url}>
                      {p.label}
                    </A>
                  ))}
                </div>
              ) : null}
              <DImg
                resource={block.asideImage}
                sizes="(min-width: 1240px) 520px, 100vw"
                style={cats ? { width: '100%', height: 190, objectFit: 'cover', objectPosition: '50% 100%' } : { maxWidth: '100%', height: 238, display: 'block', objectFit: 'cover', width: '100%' }}
              />
              {asideParas.map((p, i) =>
                cats ? (
                  <div key={i} style={{ margin: '16px 0 0', fontSize: 15 }}>
                    <DRich data={p} />
                  </div>
                ) : (
                  <div key={i} style={i === 0 ? { marginTop: 20, marginBottom: 16 } : { margin: 0 }}>
                    <DRich data={p} />
                  </div>
                ),
              )}
            </div>
          ) : null}
        </div>
        {cats ? (
          <div className="cats" style={{ marginTop: 52 }}>
            {(block.items || []).map((it, i) => (
              <A className="cat" key={it.id || i} href={it.url}>
                <DImg resource={it.image} sizes="(min-width: 1240px) 370px, 50vw" />
                <h3>{it.title}</h3>
              </A>
            ))}
          </div>
        ) : (
          <div className="g4" style={{ marginTop: 52 }}>
            {(block.items || []).map((it, i) => (
              <div className="pcard" key={it.id || i}>
                <DImg resource={it.image} sizes="(min-width: 1240px) 280px, 50vw" />
                <span>
                  <h3>{it.title}</h3>
                  <DRich data={it.text} className="pcard-txt" />
                </span>
              </div>
            ))}
          </div>
        )}
        {block.showEstimate ? (
          <EstimateEntry variant="band" idPrefix="est-range" className="ib3-flow" rating={<GooglePill settings={ctx.settings} />} />
        ) : block.helpTitle ? (
          <div className="helpbar">
            <div>
              <div>
                <h3>{block.helpTitle}</h3>
                {block.helpText ? <p style={{ width: 731, maxWidth: '100%' }}>{block.helpText}</p> : null}
              </div>
            </div>
            <DLink className="btn" link={block.helpLink} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

type Card = NonNullable<DShowroomBlock['cards']>[number]

function InfoCard({ c }: { c: Card }) {
  const list = c.linksStyle === 'list'
  return (
    <div className="icard">
      <div style={c.hours?.length ? { flex: 1 } : undefined}>
        {c.title ? <h3>{c.title}</h3> : null}
        <DRich data={c.content} />
        <Hours hours={c.hours} />
        {c.links?.length ? (
          list ? (
            <ul className="arealinks">
              {c.links.map((l, i) => (
                <li key={l.id || i}>
                  {l.url ? (
                    <A className="lnk" href={l.url}>
                      {l.label}
                    </A>
                  ) : (
                    <span className="lnk" style={{ textDecoration: 'none', color: '#57504A' }}>
                      {l.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px' }}>
              {c.links.map((l, i) => (
                <A key={l.id || i} className="lnk" href={l.url} style={{ fontSize: 16 }}>
                  {l.label}
                </A>
              ))}
            </p>
          )
        ) : null}
        {c.link ? (
          <DLink className="lnk" link={c.link} style={c.hours?.length ? { marginTop: 12 } : /^mailto:/.test(c.link.url || '') ? { fontSize: 16 } : undefined}>
            {c.link.label}
            {/^mailto:/.test(c.link.url || '') ? null : (
              <>
                {' '}
                <IArrow />
              </>
            )}
          </DLink>
        ) : null}
        <DLink className="btn" link={c.button} style={{ marginTop: 16 }} />
      </div>
    </div>
  )
}

export function DShowroom({ block, ctx }: { block: DShowroomBlock; ctx: Ctx }) {
  const cards = block.cards || []
  if (block.style === 'home') {
    const top = [389, 590]
    const height = [185, 172]
    return (
      <section className="s3" style={{ height: 1313 }}>
        <div className="fx">
          <h2 className="t3h" style={{ left: 0, width: 1425, textAlign: 'center', top: 100, fontSize: 52, lineHeight: '58px' }}>
            {block.heading}
          </h2>
          {block.intro ? (
            <p className="h3p" style={{ left: 0, width: 1425, textAlign: 'center', top: 182, fontSize: 15, lineHeight: '28.8px' }}>
              {block.intro}
            </p>
          ) : null}
          <DImg resource={block.image} className="sh3img" style={{ left: 57, top: 267 }} sizes="(min-width: 1240px) 820px, 100vw" />
          <DLink className="btn" link={block.link} style={{ position: 'absolute', left: 975, top: 296, width: 237 }} />
          {cards.map((c, i) => (
            <div className="sh3c" key={c.id || i} style={{ left: 896.5, top: top[i] ?? 389 + i * 200, height: height[i] ?? 172 }}>
              {c.title ? <h3>{c.title}</h3> : null}
              <DRich data={c.content} />
              {c.link ? (
                <DLink className="lnk" link={c.link}>
                  {c.link.label} <IArrow />
                </DLink>
              ) : null}
            </div>
          ))}
          {block.areas?.length ? (
            <details className="areas a3" open style={{ left: 132, top: 862 }}>
              <summary>
                {block.areasTitle} <IChev />
              </summary>
              <ul className="towns">
                {block.areas.map((a, i) => (
                  <li key={a.id || i}>
                    <A className="lnk" href={a.url}>
                      {a.label}
                    </A>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          {block.note ? (
            <div className="show-note" style={{ position: 'absolute', left: 132, top: 1189, margin: 0 }}>
              <DRich data={block.note} />
            </div>
          ) : null}
        </div>
      </section>
    )
  }
  const img = asMedia(block.image) as Media | null
  const map = img?.mimeType === 'image/svg+xml' || img?.url?.endsWith('.svg')
  return (
    <section className={block.alt ? 'show alt' : 'show'} style={block.alt ? { padding: '96px 0' } : undefined}>
      <div className="wrap">
        <div className="show-head center">
          <h2 className="h2m">{block.heading}</h2>
          <Paras text={block.intro} />
        </div>
        <div className="show-grid">
          {map ? (
            <A className="mapbox" href={block.mapUrl || ctx.settings.mapUrl} aria-label={img?.alt ? `Open ${img.alt} in Google Maps` : undefined}>
              <DImg resource={block.image} />
            </A>
          ) : (
            <DImg resource={block.image} sizes="(min-width: 1240px) 700px, 100vw" style={block.alt ? { height: 420 } : undefined} />
          )}
          <div className="info">
            {cards.map((c, i) => (
              <InfoCard key={c.id || i} c={c} />
            ))}
          </div>
        </div>
        {block.chipsTitle ? <p style={{ margin: '32px 0 14px', fontWeight: 700, color: '#1A1715' }}>{block.chipsTitle}</p> : null}
        {block.chips?.length ? (
          <div className="chips">
            {block.chips.map((c, i) => (
              <A key={c.id || i} className="chip" href={c.url}>
                <IPin />
                {c.label}
              </A>
            ))}
          </div>
        ) : null}
        {block.note ? (
          <div style={{ margin: '16px 0 0', fontSize: 15 }}>
            <DRich data={block.note} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

function FaqList({ questions }: { questions: NonNullable<DFaqBlock['questions']> }) {
  return (
    <div className="faq">
      {questions.map((q, i) => (
        <details key={q.id || i} open={i === 0}>
          <summary>
            {q.question}
            <IChev />
          </summary>
          <DRich data={q.answer} className="ans" />
        </details>
      ))}
    </div>
  )
}

export function DFaq({ block }: { block: DFaqBlock }) {
  const qs = block.questions || []
  if (block.style === 'home') {
    return (
      <section className="s3 faq3" style={{ height: 1031 }}>
        <DImg resource={block.image} className="faq3img" style={{ top: 280 }} sizes="534px" />
        <div className="fx">
          <h2 className="faq3h" style={{ left: 133, top: 100 }}>
            <Br text={block.heading} />
          </h2>
          <div className="faq3l" style={{ left: 657.8, top: 100 }}>
            <FaqList questions={qs} />
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="faqsec alt">
      <div className="wrap faq-grid">
        <div className="faq-left">
          <h2 className="h2">
            <Br text={block.heading} />
          </h2>
          <DImg resource={block.image} sizes="534px" style={block.imagePosition ? { objectPosition: block.imagePosition } : undefined} />
        </div>
        <FaqList questions={qs} />
      </div>
    </section>
  )
}

export const monthYear = (d?: string | null) => (d ? new Date(d).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : '')

export async function DBlog({ block, ctx, exclude }: { block: DBlogBlock; ctx: Ctx; exclude?: number }) {
  const posts = await getLatestPosts(3, exclude)
  const readMore = ctx.settings.blog?.readMoreLabel
  // The home board (v2) spaces this section more loosely than the About and blog post boards
  const home = ctx.template === 'main'
  return (
    <section className="s3 bl3-sec" style={{ height: home ? 725 : 627 }}>
      <div className="fx">
        <h2 className="t3h" style={{ left: 0, width: 1425, textAlign: 'center', ...(home ? { top: 100, fontSize: 52, lineHeight: '58px' } : { top: 57, fontSize: 53, lineHeight: '49.68px' }) }}>
          {block.heading}
        </h2>
        <div className="bl3" style={{ left: 133.5, top: home ? 214 : 180 }}>
          {posts.map((p) => {
            const cat = (p.categories || []).find((c) => typeof c === 'object')
            return (
              <A className="bcard" key={p.id} href={`/blog/${p.slug}`}>
                <DImg resource={p.featuredImage} sizes="(min-width: 1240px) 370px, 100vw" />
                {cat && typeof cat === 'object' ? <span className="bnews">{cat.title}</span> : null}
                <h3>{p.title}</h3>
                <time dateTime={p.publishedAt?.slice(0, 7)}>{monthYear(p.publishedAt)}</time>
                <span className="lnk">{readMore}</span>
              </A>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function DInstagram({ block, ctx }: { block: DInstagramBlock; ctx: Ctx }) {
  const ig = ctx.settings.instagram
  const images = (ig?.images || []).filter((i) => i.image && typeof i.image === 'object').slice(0, 7)
  if (!instagramReady(ig?.images)) return null
  // The home board (v2) spaces this section more loosely than the About board
  const home = ctx.template === 'main'
  return (
    <section className="s3 ig3-sec" style={{ height: home ? 471 : 366 }}>
      <div className="fx">
        <h2 className="t3h" style={{ left: 132, ...(home ? { top: 100, fontSize: 52, lineHeight: '58px' } : { top: 71.5, fontSize: 45, lineHeight: '41.04px' }) }}>
          {block.heading || ig?.heading}
        </h2>
        {ig?.handle ? (
          <A className="ig3" style={{ left: 1151.6, top: home ? 117 : 88.3 }} href={ig.url}>
            {ig.handle}
          </A>
        ) : null}
        <div className="ig3g" style={{ left: 132.5, top: home ? 214 : 137 }}>
          <div className="insta">
            {images.map((img, i) => (
              // Placeholder post links (instagram.com/p/example1…) go to the profile
              <A key={img.id || i} href={isInstagramPost(img.url) ? img.url : ig?.url}>
                <DImg resource={img.image} className="cover" sizes="160px" alt={(img.image as Media).alt || ''} />
              </A>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** The online estimate band (fire-type tiles) with the trust strip under it (home page). */
export function DEstimate({ block, ctx }: { block: DEstimateBlock; ctx: Ctx }) {
  return (
    <section className="s3 z2 est-sec" style={{ height: block.showTrust ? 500 : 420 }}>
      <div className="fx">
        <EstimateEntry variant="band" idPrefix="est-band" style={{ left: 132, top: 120 }} rating={<GooglePill settings={ctx.settings} />} />
        {block.showTrust ? <TrustAbs settings={ctx.settings} top={440} /> : null}
      </div>
    </section>
  )
}

/** A light feature panel with an eyebrow, linked title, text and an underlined link (DIY SOS). */
export function DPanel({ block }: { block: DPanelBlock }) {
  return (
    <section className="s3 d3-sec" style={{ height: 283 }}>
      <div className="fx">
        <div className="diy3" style={{ left: 134, top: 0 }}>
          {block.eyebrow ? <p className="d3e">{block.eyebrow}</p> : null}
          <h3>{block.url ? <A href={block.url}>{block.title}</A> : block.title}</h3>
          <DRich data={block.text} className="d3p" />
          <DLink className="br3-all br3-all-light" link={block.link} arrow />
        </div>
      </div>
    </section>
  )
}

export { px }
