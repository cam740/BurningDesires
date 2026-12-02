import { CMSLink, hrefOf, SmartLink } from '@/components/CMSLink'
import { ArrowSmall, Mail, PhoneSolid } from '@/components/Icons'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type {
  CallToActionBlock,
  DisplayImageBlock,
  InfoBlockType,
  LinkListBlock,
  LocationShowroomBlock,
  MapBlock,
  TextBlockType,
  TwoColumnBlock,
  TwoColumnRepeaterBlock,
  Setting,
  VideoBlock,
} from '@/payload-types'
import { cn, media, telHref, youtubeId } from '@/lib/utils'

import { Lines } from './shared'

const pad = (remove?: boolean | null) => (remove ? 'pt-14 pb-4 lg:pt-[88px] lg:pb-6' : 'u-sec')

/** Heading + copy (Services "What types of … do we offer?"), or the split layout with two text columns. */
export function TextBlock({ block }: { block: TextBlockType }) {
  if (block.splitText) {
    return (
      <section className={cn('bg-cream', pad(block.removeBottomMargin))}>
        <div className="u-wrap">
          {block.outlineText ? (
            <h2
              aria-hidden={false}
              className="mb-10 select-none text-center font-display text-[64px] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-gold)] md:mb-14 md:text-[140px] lg:text-[200px]"
            >
              {block.outlineText}
            </h2>
          ) : null}
          {block.outlineText ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
              <div>
                <Lines as="h3" text={block.heading} className="block u-t-h2 mb-6" />
                <RichText data={block.content} className="rt" />
              </div>
              <div className="flex flex-col">
                <RichText data={block.content2} className="rt mb-8" />
                {block.link ? (
                  <div>
                    <CMSLink link={block.link} variant="primary" />
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-[1000px]">
              {block.intro ? <h2 className="u-eyebrow mb-4 text-center">{block.intro}</h2> : null}
              <Lines as="div" text={block.heading} className="u-t-h2 text-center" />
              <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 md:gap-12">
                <RichText data={block.content} className="rt" />
                <RichText data={block.content2} className="rt" />
              </div>
              {block.link ? (
                <div className="mt-10 text-center">
                  <CMSLink link={block.link} variant="primary" />
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>
    )
  }
  const hasHeading = Boolean(block.heading || block.intro)
  return (
    <section className={cn('bg-cream', pad(block.removeBottomMargin))}>
      <div className="u-wrap">
        {block.outlineText ? (
          <h2 className="mb-10 text-center font-display text-[64px] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-gold)] md:text-[140px] lg:text-[200px]">
            {block.outlineText}
          </h2>
        ) : null}
        <div className={cn('grid grid-cols-1 gap-6 md:gap-10 lg:gap-16', hasHeading ? 'lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]' : 'mx-auto max-w-[860px]')}>
          {hasHeading ? (
            <div>
              {block.intro ? <p className="u-eyebrow mb-3">{block.intro}</p> : null}
              <Lines as="h2" text={block.heading} className="block u-t-h2" />
            </div>
          ) : null}
          <div className={cn(hasHeading && 'lg:pt-3')}>
            <RichText data={block.content} className="rt" />
            {block.link ? (
              <div className="mt-8">
                <CMSLink link={block.link} variant="primary" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Full-width photograph with a large display line over it. */
export function DisplayImage({ block }: { block: DisplayImageBlock }) {
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <div className="relative h-[420px] w-full overflow-hidden bg-panel md:h-[620px]">
          <Media resource={block.image} fill sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,23,21,0)_30%,rgba(26,23,21,.65)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-12" data-surface="dark">
            <Lines as="h2" text={block.heading} className="block font-display text-[48px] leading-[0.9] text-white md:text-[110px]" />
            {block.link ? (
              <div className="mt-6">
                <CMSLink link={block.link} variant="light" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Dark panel beside a photograph (the redesign's DIY SOS / "As seen on" panel). */
export function CallToAction({ block }: { block: CallToActionBlock }) {
  const img = media(block.image)
  return (
    <section className="u-sec-tight bg-cream">
      <div className="u-wrap">
        <div className={cn('u-panel-dark grid grid-cols-1 overflow-hidden', img && 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]')} data-surface="dark">
          <div className="order-1 flex flex-col justify-center px-6 py-10 md:px-12 md:py-14 lg:order-2">
            <Lines as="h2" text={block.heading} className="block font-display text-[34px] leading-[1.02] text-white md:text-[46px]" />
            {hasContent(block.content) ? <RichText data={block.content} className="rt rt-sm mt-5 max-w-[520px]" /> : null}
            {block.link ? (
              <div className="mt-8">
                <CMSLink link={block.link} variant="none" className="u-btn" />
              </div>
            ) : null}
          </div>
          {img ? (
            <div className="relative order-2 min-h-[280px] md:min-h-[400px] lg:order-1 lg:min-h-[520px]">
              <Media resource={block.image} fill sizes="(min-width: 1024px) 680px, 100vw" className="object-cover" />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/** Gold call-to-action tile beside text (the redesign's "Fireplaces in Preston, designed for you" card). */
export function InfoBlock({ block }: { block: InfoBlockType }) {
  const items = block.items || []
  const cta = items.find((i) => i.style === 'cta')
  const text = items.find((i) => i.style !== 'cta')
  const ctaWords = (cta?.heading || '').split(/\s+/)
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <div className="u-card grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {cta ? (
            <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-ink p-8 lg:-my-px lg:-ml-px lg:min-h-[440px] lg:p-10" data-surface="dark">
              <div className="pointer-events-none absolute inset-x-0 bottom-[-12%] flex justify-center opacity-25">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/theme/fireplace-outline.svg" alt="" width={395} height={343} className="h-auto w-[85%] object-contain" />
              </div>
              <h2 className="relative z-10 font-display text-white">
                <span className="block text-[40px] leading-[1.05] text-sand lg:text-[50px]">{ctaWords[0]}</span>
                <span className="block text-[48px] leading-[1] lg:text-[64px]">{ctaWords.slice(1).join(' ')}</span>
              </h2>
              {cta.link ? (
                <div className="relative z-10 mt-8">
                  <CMSLink link={cta.link} variant="none" className="u-btn w-full" />
                </div>
              ) : null}
            </div>
          ) : null}
          {text ? (
            <div className="px-6 py-10 md:px-12 lg:py-14">
              <Lines as="h3" text={text.heading} className="block u-t-h2 mb-6" />
              <RichText data={text.content} className="info-block-content rt mb-8" />
              {text.link ? <CMSLink link={text.link} variant="none" className="u-btn-out" /> : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/** List of links (the /locations index), drawn like the redesign's "Areas we serve" grid. */
export function LinkList({ block }: { block: LinkListBlock }) {
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <ul className="grid grid-cols-1 gap-x-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {(block.links || []).map((l, i) => {
            const href = hrefOf(l.link)
            if (!href) return null
            return (
              <li key={l.id || i} className="border-b border-line">
                <SmartLink href={href} className="group flex items-center justify-between gap-3 py-4 text-[17px] font-bold text-bronze hover:text-ink">
                  <span className="underline underline-offset-[3px]">{l.link?.label}</span>
                  <ArrowSmall className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" />
                </SmartLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function MapEmbed({ block }: { block: MapBlock }) {
  if (!block.embedUrl) return null
  return (
    <section className="u-sec-tight bg-cream">
      <div className="u-wrap">
        <div className="h-[380px] w-full overflow-hidden border border-line bg-panel md:h-[520px]">
          <iframe src={block.embedUrl} title="Map of the Burning Desires showroom" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  )
}

export function Video({ block }: { block: VideoBlock }) {
  const file = block.videoFile && typeof block.videoFile === 'object' ? block.videoFile.url : null
  const url = file || block.videoUrl || ''
  const yt = youtubeId(url)
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="relative aspect-video w-full overflow-hidden bg-ink lg:aspect-auto lg:min-h-[420px]">
            {yt ? (
              <iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title="Video" className="absolute inset-0 h-full w-full" allowFullScreen />
            ) : url ? (
              <video src={url} className="absolute inset-0 h-full w-full object-cover" controls playsInline preload="metadata" />
            ) : null}
          </div>
          <div className="u-panel-dark flex flex-col justify-center p-7 md:p-12" data-surface="dark">
            <RichText data={block.content} className="rt [&_h2]:!text-[34px] md:[&_h2]:!text-[42px]" />
            {block.link ? (
              <div className="mt-8">
                <CMSLink link={block.link} variant="none" className="u-btn" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Text beside an image. Boxed: the redesign's white card with the photo breaking out of it
 * (About "From heritage properties…", Location "… specialists for 35 years").
 * Full width: a dark panel beside the image (project pages).
 */
export function TwoColumn({ block }: { block: TwoColumnBlock }) {
  const bg = block.background || 'green'
  if (block.fullWidth) {
    const dark = bg !== 'none'
    return (
      <section className={cn('bg-cream', pad(block.removeBottomMargin))}>
        <div className="u-wrap">
          <div className={cn('grid grid-cols-1 overflow-hidden lg:grid-cols-2', dark ? 'u-panel-dark' : 'u-card')} data-surface={dark ? 'dark' : undefined}>
            <div className={cn('flex flex-col justify-center px-6 py-10 md:px-12 md:py-14', block.reverse && 'lg:order-2')}>
              {block.heading ? (
                <h2 className={cn('font-display text-[38px] leading-[0.98] md:text-[56px]', dark ? 'text-white' : 'text-ink')}>
                  {block.heading.split(/\s+/).map((w, i) => (
                    <span key={i} className="mr-[0.25em] inline-block">
                      {w}
                    </span>
                  ))}
                </h2>
              ) : null}
              {block.eyebrow ? (
                <div className="mt-3">
                  <Lines as="h3" text={block.eyebrow} className={cn('block font-display text-[30px] italic leading-[1.05] md:text-[40px]', dark ? 'text-sand' : 'text-bronze')} />
                </div>
              ) : null}
              {block.link ? (
                <div className="mt-8">
                  <CMSLink link={block.link} variant="none" className="u-btn" />
                </div>
              ) : null}
              <RichText data={block.content} className="rt mt-8 max-w-[520px]" />
            </div>
            <div className={cn('relative min-h-[320px] md:min-h-[460px] lg:min-h-[600px]', block.reverse && 'lg:order-1')}>
              <Media resource={block.image} fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    )
  }
  const dark = bg === 'brown'
  const boxed = bg !== 'none'
  return (
    <section className={cn('bg-cream', pad(block.removeBottomMargin))}>
      <div className="u-wrap">
        <div
          className={cn(
            'relative grid grid-cols-1 items-center gap-0 lg:grid-cols-2',
            boxed && (dark ? 'u-panel-dark' : 'u-card'),
            boxed && 'lg:my-10',
          )}
          data-surface={dark ? 'dark' : undefined}
        >
          <div className={cn('px-6 py-10 md:px-12 lg:py-14', block.reverse ? 'lg:order-1' : 'lg:order-2', !boxed && 'lg:px-16')}>
            {block.eyebrow ? (
              <h2 className={cn('mb-4 whitespace-pre-line font-display text-[38px] leading-[0.98] md:text-[52px]', dark ? 'text-white' : 'text-ink')}>{block.eyebrow}</h2>
            ) : null}
            <Lines
              // A heading under an eyebrow H2 is a sub-heading; on its own it is the section's H2
              as={block.eyebrow ? 'h3' : 'h2'}
              text={block.heading}
              className={cn(
                'mb-6 block font-display',
                block.eyebrow && !block.smallHeading ? 'text-[38px] leading-[0.98] md:text-[52px]' : 'text-[28px] leading-[1.08] md:text-[36px]',
                dark ? 'text-white' : 'text-ink',
              )}
            />
            <RichText data={block.content} className="rt mb-8 max-w-[520px]" />
            {block.link ? <CMSLink link={block.link} variant="none" className="u-btn" /> : null}
          </div>
          <div className={cn('relative min-h-[300px] self-stretch md:min-h-[420px]', block.reverse ? 'lg:order-2' : 'lg:order-1', boxed && 'lg:-my-10', boxed && (block.reverse ? 'lg:-mr-10' : 'lg:-ml-10'))}>
            <Media resource={block.image} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Two-per-row tiles (project list), drawn as the redesign's project cards. */
export function TwoColumnRepeater({ block }: { block: TwoColumnRepeaterBlock }) {
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        {hasContent(block.content) ? <RichText data={block.content} className="rt mx-auto mb-10 max-w-[860px] text-center" /> : null}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {(block.items || []).map((it, i) => {
            const href = hrefOf(it.link)
            const inner = (
              <>
                <span className="relative block aspect-[3/2] overflow-hidden bg-panel">
                  <Media resource={it.image} fill sizes="(min-width: 768px) 570px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="block px-6 pb-7 pt-6">
                  <Lines as="h3" text={it.heading} className="block font-display text-[28px] leading-[1.05] text-ink transition-colors group-hover:text-bronze md:text-[34px]" />
                  <RichText data={it.content} className="rt rt-sm mt-3 [&_p]:mb-2" />
                  {it.link?.label ? <span className="u-lnk mt-4 text-[16px]">{it.link.label}</span> : null}
                </span>
              </>
            )
            return href ? (
              <SmartLink key={it.id || i} href={href} className="u-card group block overflow-hidden">
                {inner}
              </SmartLink>
            ) : (
              <div key={it.id || i} className="u-card group block overflow-hidden">
                {inner}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** Showroom: photograph beside the map and contact cards (the redesign's "Visit our showroom"). */
export function LocationShowroom({ block, settings }: { block: LocationShowroomBlock; settings: Setting }) {
  // Contact details always come from Site settings (one source for the whole site)
  const phone = settings.phone
  const email = settings.email
  const card = 'bg-panel px-6 py-6'
  return (
    <section className="u-sec-tight bg-cream">
      <div className="u-wrap">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-5">
          <div className="relative aspect-[4/3] w-full bg-panel lg:aspect-auto lg:h-full lg:min-h-[480px]">
            <Media resource={block.image} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-4">
            {block.mapEmbedUrl ? (
              <div className="h-[260px] w-full overflow-hidden bg-panel md:h-[300px]">
                <iframe src={block.mapEmbedUrl} title={`Map: ${settings.siteName || 'Burning Desires'} showroom`} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            ) : null}
            <div className={card}>
              {block.contactLabel ? <p className="text-[18px] font-bold text-ink">{block.contactLabel}</p> : null}
              <div className="mt-2 flex flex-col gap-1">
                {phone ? (
                  <a href={telHref(phone)} className="inline-flex items-center gap-2 text-[22px] font-bold text-ink hover:text-bronze">
                    <PhoneSolid className="h-[18px] w-[18px]" />
                    {phone}
                  </a>
                ) : null}
                {email ? (
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-2 break-all font-semibold text-bronze underline underline-offset-[3px] hover:text-ink">
                    <Mail className="h-[18px] w-[18px] flex-none" />
                    {email}
                  </a>
                ) : null}
              </div>
              {block.link ? (
                <div className="mt-5">
                  <CMSLink link={block.link} variant="none" className="u-btn" />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
