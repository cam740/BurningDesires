import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { HeroBlock, PageHeaderBlock, Setting } from '@/payload-types'
import { CategoryHero } from '@/components/design/CategoryHero'
import type { Ctx as DCtx } from '@/components/design/blocks'
import { cn, media } from '@/lib/utils'

import { FadeSlider } from './FadeSlider'
import { Breadcrumbs, type Crumb, Lines, TrustBar } from './shared'

/** The redesign's animated hero background: a still poster with a looping fire placed over the fireplace. */
export function HeroFire() {
  return (
    <div className="hero-media" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hm-still" src="/design/hero-fire-poster.jpg" alt="" fetchPriority="high" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hm-fire" src="/design/hero-fire.webp" alt="" />
    </div>
  )
}

/** Left-to-right wash that keeps hero text readable over photography. */
const wash = {
  light: 'bg-[linear-gradient(180deg,rgba(246,242,236,.92)_0%,rgba(246,242,236,.75)_55%,rgba(246,242,236,.2)_100%)] md:bg-[linear-gradient(90deg,rgba(246,242,236,.95)_0%,rgba(246,242,236,.88)_36%,rgba(246,242,236,.3)_60%,rgba(246,242,236,0)_72%)]',
  dark: 'bg-[linear-gradient(180deg,rgba(26,23,21,.75)_0%,rgba(26,23,21,.55)_60%,rgba(26,23,21,.35)_100%)] md:bg-[linear-gradient(90deg,rgba(26,23,21,.78)_0%,rgba(26,23,21,.6)_36%,rgba(26,23,21,.15)_60%,rgba(26,23,21,0)_72%)]',
}

export function Hero({ block, crumbs, settings }: { block: HeroBlock; crumbs: Crumb[]; settings: Setting }) {
  if (block.style === 'slider') {
    const slides = block.slides || []
    const fire = block.background === 'fire'
    return (
      <div>
        <FadeSlider className="h-[640px] w-full bg-panel md:h-[720px] lg:h-[780px]" autoplayMs={7000}>
          {slides.map((s, i) => {
            const light = fire
            return (
              <section key={s.id || i} className="relative h-full w-full overflow-hidden" data-surface={light ? undefined : 'dark'}>
                <div className="absolute inset-0">
                  {fire ? <HeroFire /> : <Media resource={s.image} fill priority={i === 0} sizes="100vw" className="object-cover" />}
                  <div className={cn('absolute inset-0', light ? wash.light : wash.dark)} />
                </div>
                <div className="u-wrap relative z-10 flex h-full flex-col justify-center pb-10 pt-10">
                  <div className={cn('max-w-[600px]', light ? 'text-ink' : 'text-white [text-shadow:0_1px_12px_rgba(26,23,21,.4)]')}>
                    {s.eyebrow ? <h1 className={cn('u-eyebrow mb-4', light ? '!text-ink' : '!text-white')}>{s.eyebrow}</h1> : null}
                    <Lines as="h2" text={s.heading} className={cn('block u-t-hero', light ? 'text-ink' : '!text-white')} />
                    {s.subheading ? <p className={cn('u-t-lead mt-6 max-w-[470px]', light ? 'text-body' : '!text-white/90')}>{s.subheading}</p> : null}
                    {s.links?.length ? (
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {s.links.map((l, j) => (
                          <CMSLink
                            key={l.id || j}
                            link={{ ...l.link, appearance: null }}
                            variant="none"
                            className={cn(j === 0 ? 'u-btn' : light ? 'u-btn-out' : 'u-btn-out-dark', 'min-w-[220px]')}
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            )
          })}
        </FadeSlider>
        {block.showTrustBar ? (
          <div className="border-b border-line bg-cream py-4 md:py-6">
            <TrustBar settings={settings} className="u-wrap" />
          </div>
        ) : null}
      </div>
    )
  }
  return (
    <div>
      <section className="bg-cream pb-6 pt-6 md:pb-10 md:pt-8">
        {block.showBreadcrumbs ? <Breadcrumbs crumbs={crumbs} className="mb-8 md:mb-12" /> : null}
        <div className="u-wrap">
          <div className="max-w-[900px]">
            {block.heading ? <Lines as="h1" text={block.heading} className="block u-t-hero" /> : null}
            {hasContent(block.subheading) ? <RichText data={block.subheading} className="u-t-lead rt mt-6 max-w-[760px] [&_p]:mb-2" /> : null}
          </div>
        </div>
      </section>
      {block.showTrustBar ? (
        <div className="border-y border-line bg-cream py-4 md:py-6">
          <TrustBar settings={settings} className="u-wrap" />
        </div>
      ) : null}
    </div>
  )
}

/**
 * Category page header (the redesign's Services hero): the banner image fills the hero
 * behind the breadcrumbs, title and buttons; sub-category cards follow as a card grid.
 */
export function PageHeader({ block, crumbs, ctx }: { block: PageHeaderBlock; crumbs: Crumb[]; ctx?: DCtx }) {
  const cards = block.cards || []
  const hasImage = Boolean(media(block.image))
  const Card = ({ c }: { c: (typeof cards)[number] }) => (
    <CMSLink link={c.link} variant="none" className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden bg-panel">
        <Media resource={c.image} fill sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" alt={`${c.title} category image`} />
      </span>
      <span className="flex flex-col pt-4">
        {block.cardEyebrow ? <p className="order-2 mt-1 text-[14px] text-muted">{block.cardEyebrow}</p> : null}
        <h3 className="order-1 font-display text-[26px] leading-[1.08] text-ink transition-colors group-hover:text-bronze md:text-[28px]">{c.title}</h3>
        <span className="u-lnk order-3 mt-2 text-[15px]">{c.link?.label || 'View Category'}</span>
      </span>
    </CMSLink>
  )
  const text = (
    <div className={cn('max-w-[640px]', hasImage && 'text-ink')}>
      <h1 className="u-t-hero">{block.heading}</h1>
      {block.subheading ? <p className="u-t-lead mt-5 max-w-[520px]">{block.subheading}</p> : null}
      {block.links?.length ? (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {block.links.map((l, i) => (
            <CMSLink
              key={l.id || i}
              link={{ ...l.link, appearance: null }}
              variant="none"
              className={(l.link?.appearance || (i === 0 ? 'primary' : 'outline')) === 'primary' ? 'u-btn' : 'u-btn-out'}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
  const designHero = ctx && block.heading && !/^(locations|brands)$/i.test(block.heading.trim()) ? (
    <CategoryHero
      block={block}
      ctx={ctx}
      lead={
        block.subheading || block.links?.length ? (
          <>
            {block.subheading ? <p className="hero-lead">{block.subheading}</p> : null}
            {block.links?.length ? (
              <div className="btns" style={{ marginTop: 24 }}>
                {block.links.map((l, i) => (
                  <CMSLink key={l.id || i} link={{ ...l.link, appearance: null }} variant="none" className={i === 0 ? 'btn' : 'btn btn-out'} />
                ))}
              </div>
            ) : null}
          </>
        ) : null
      }
    />
  ) : null
  return (
    <>
      {designHero ? designHero : hasImage ? (
        <section className="relative overflow-hidden bg-panel">
          <div className="absolute inset-0">
            <Media resource={block.image} fill priority sizes="100vw" className="object-cover" />
            <div className={cn('absolute inset-0', wash.light)} />
          </div>
          <div className="relative z-10 flex min-h-[520px] flex-col pb-14 pt-6 md:min-h-[640px] md:pt-8 lg:min-h-[700px]">
            {block.showBreadcrumbs !== false ? <Breadcrumbs crumbs={crumbs} /> : null}
            <div className="u-wrap my-auto pt-10">{text}</div>
          </div>
        </section>
      ) : (
        <section className="bg-cream pb-6 pt-6 md:pb-10 md:pt-8">
          {block.showBreadcrumbs !== false ? <Breadcrumbs crumbs={crumbs} className="mb-8 md:mb-12" /> : null}
          <div className="u-wrap">{text}</div>
        </section>
      )}
      {cards.length ? (
        <section className="bg-cream pb-6 pt-12 md:pt-16">
          <div className="u-wrap">
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((c, i) => (
                <Card key={c.id || i} c={c} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
