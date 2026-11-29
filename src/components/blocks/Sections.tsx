import { buttonClass, CMSLink, hrefOf, SmartLink } from '@/components/CMSLink'
import { Mail, Phone } from '@/components/Icons'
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
  VideoBlock,
} from '@/payload-types'
import { cn, telHref, youtubeId } from '@/lib/utils'

import { Divider, Lines } from './shared'

const mb = (remove?: boolean | null) => (remove ? '' : 'mb-8 md:mb-12')

export function TextBlock({ block }: { block: TextBlockType }) {
  if (block.splitText) {
    return (
      <section className={cn('section-padding bg-white', mb(block.removeBottomMargin))}>
        <div className="container-custom">
          {block.outlineText ? (
            <div className="mb-8 md:mb-12 -mx-4 md:mx-0 px-4 md:px-0 md:opacity-60">
              <h2 className="text-[60px] md:text-[120px] lg:text-[214px] leading-[60px] md:leading-[120px] lg:leading-[214px] font-sans font-bold text-black text-center uppercase">
                {block.outlineText}
              </h2>
            </div>
          ) : null}
          {block.outlineText ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="text-center md:text-left">
                <Lines as="h3" text={block.heading} className="block text-[30px] md:text-[41px] leading-[30px] md:leading-[38.8px] font-serif font-medium text-black mb-6" />
                <RichText data={block.content} className="rt text-center md:text-left" />
              </div>
              <div className="flex flex-col text-center md:text-left">
                <RichText data={block.content2} className="rt text-center md:text-left mb-8" />
                {block.link ? (
                  <div>
                    <CMSLink link={block.link} />
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto">
              {block.intro ? <h2 className="text-[18px] md:text-[24px] font-serif font-medium text-black mb-4 text-center uppercase">{block.intro}</h2> : null}
              <Lines as="div" text={block.heading} className="text-[25px] md:text-[40px] font-serif font-medium text-black mb-8 text-center uppercase leading-tight" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-12">
                <RichText data={block.content} className="rt text-center md:text-left" />
                <RichText data={block.content2} className="rt text-center md:text-left" />
              </div>
              {block.link ? (
                <div className="mt-8 text-center">
                  <CMSLink link={block.link} />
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
    <section className={cn('section-padding bg-white', mb(block.removeBottomMargin))}>
      <div className="container-custom">
        {block.outlineText ? (
          <h2 className="mb-8 text-[60px] md:text-[120px] lg:text-[214px] leading-none font-sans font-bold text-black text-center uppercase md:opacity-60">{block.outlineText}</h2>
        ) : null}
        <div className={cn('grid grid-cols-1 gap-4 md:gap-8 lg:gap-16', hasHeading && 'md:grid-cols-2 lg:grid-cols-[1fr_2fr]')}>
          {hasHeading ? (
            <div className="text-center lg:text-left">
              {block.intro ? <p className="font-serif uppercase text-black text-[16px] mb-2">{block.intro}</p> : null}
              <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[40px] leading-[30px] md:leading-[48px] font-serif font-medium text-black uppercase mb-0" />
            </div>
          ) : null}
          <div className="text-center lg:text-left">
            <RichText data={block.content} className="rt" />
            {block.link ? (
              <div className="mt-6">
                <CMSLink link={block.link} />
              </div>
            ) : null}
          </div>
        </div>
        <Divider className="mt-12 md:mt-16" />
      </div>
    </section>
  )
}

export function DisplayImage({ block }: { block: DisplayImageBlock }) {
  return (
    <section className="section-padding bg-white mb-8 md:mb-12">
      <div className="container-custom">
        <div className="relative w-full h-[500px] md:h-[700px] overflow-hidden">
          <div className="absolute inset-0">
            <Media resource={block.image} fill sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center" data-surface="dark">
              <Lines as="h2" text={block.heading} className="block text-[60px] md:text-[150px] leading-[60px] md:leading-[150px] font-sans font-medium text-white/80 uppercase" />
              {block.link ? (
                <div className="mt-6">
                  <CMSLink link={block.link} variant="light" />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CallToAction({ block }: { block: CallToActionBlock }) {
  return (
    <section className="section-padding bg-white mb-8 md:mb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-black flex flex-col justify-end p-8 md:p-12 lg:p-16 min-h-[400px] md:min-h-[500px]" data-surface="dark">
            <Lines as="h2" text={block.heading} className="block text-[29px] md:text-[45px] leading-[36px] md:leading-[54px] font-serif font-normal text-white" />
            {hasContent(block.content) ? (
              <RichText data={block.content} className="mt-4 text-[13px] md:text-[14px] leading-[20px] font-sans text-white [&_p]:mb-2" />
            ) : null}
            {block.link ? (
              <div className="mt-6">
                <CMSLink
                  link={block.link}
                  variant="none"
                  className="inline-block px-8 py-2 border border-white text-white hover:bg-white hover:text-black font-serif font-bold uppercase text-[14px] leading-[20px] transition-all"
                />
              </div>
            ) : null}
          </div>
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-full min-h-[400px]">
            <Media resource={block.image} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function InfoBlock({ block }: { block: InfoBlockType }) {
  const items = block.items || []
  const cta = items.find((i) => i.style === 'cta')
  const text = items.find((i) => i.style !== 'cta')
  const ctaWords = (cta?.heading || '').split(/\s+/)
  const ctaTile = cta ? (
    <div className="relative h-[380px] lg:h-[440px] flex flex-col justify-between p-8 lg:p-10 overflow-hidden bg-taupe">
      <div className="absolute left-0 right-0 bottom-[-15%] flex justify-center pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/theme/fireplace-outline.svg" alt="" width={395} height={343} className="w-[90%] h-auto object-contain" />
      </div>
      <div className="relative z-10">
        <h2 className="text-white font-serif text-left uppercase">
          <span className="block text-[40px] lg:text-[55px] leading-[1.1] font-light tracking-wide">{ctaWords[0]}</span>
          <span className="block text-[50px] lg:text-[70px] leading-[1] font-medium -mt-1">{ctaWords.slice(1).join(' ')}</span>
        </h2>
      </div>
      {cta.link ? (
        <div className="relative z-10">
          <CMSLink link={cta.link} variant="none" className="block w-full py-4 bg-black text-white text-center uppercase text-sm font-serif font-bold tracking-wider hover:bg-gray-900 transition-colors" />
        </div>
      ) : null}
    </div>
  ) : null
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {ctaTile}
          {text ? (
            <div className="px-6 py-10 text-center lg:text-left lg:px-10 lg:pt-0 lg:pb-10 lg:col-span-2 lg:max-w-[50%]">
              <Lines as="h3" text={text.heading} className="block text-[26px] lg:text-[28px] font-serif font-medium text-black mb-6 uppercase" />
              <RichText data={text.content} className="info-block-content text-[13px] leading-[1.6] font-sans text-gray-600 mb-6" />
              {text.link ? <CMSLink link={text.link} variant="none" className="inline-block px-8 py-3 border border-black text-black text-center uppercase text-sm font-serif font-bold tracking-wider hover:bg-black hover:text-white transition-colors" /> : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export function LinkList({ block }: { block: LinkListBlock }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom max-w-3xl">
        <ul className="border-t border-black/15">
          {(block.links || []).map((l, i) => {
            const href = hrefOf(l.link)
            if (!href) return null
            return (
              <li key={l.id || i} className="border-b border-black/15">
                <SmartLink href={href} className="block py-5 md:py-6 font-serif text-lg md:text-2xl font-medium text-black uppercase tracking-wide hover:text-beige transition-colors">
                  {l.link?.label}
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
    <div className="w-full h-[400px] md:h-[600px] mb-12 md:mb-16">
      <iframe src={block.embedUrl} title="Map" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  )
}

export function Video({ block }: { block: VideoBlock }) {
  const file = block.videoFile && typeof block.videoFile === 'object' ? block.videoFile.url : null
  const url = file || block.videoUrl || ''
  const yt = youtubeId(url)
  return (
    <section className="section-padding bg-white mb-8 md:mb-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-center">
          <div className="w-full relative">
            <div className="relative w-full overflow-hidden bg-black aspect-video border border-black shadow-[0_30px_70px_rgba(0,0,0,0.28)]">
              {yt ? (
                <iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title="Video" className="absolute inset-0 h-full w-full" allowFullScreen />
              ) : url ? (
                <video src={url} className="absolute inset-0 h-full w-full object-cover" controls playsInline preload="metadata" />
              ) : null}
            </div>
          </div>
          <div className="text-left bg-[#111111] text-white p-7 md:p-10 lg:p-12 border-l-4 border-beige" data-surface="dark">
            <RichText
              data={block.content}
              className="rt !text-white/80 text-[14px] md:text-[16px] leading-[22px] md:leading-[27px] [&_h2]:!text-white [&_h2]:uppercase [&_h3]:!text-white [&_strong]:text-white [&_b]:text-white"
            />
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

const panelBg: Record<string, string> = { green: 'bg-sage', brown: 'bg-beige', none: 'bg-white' }

export function TwoColumn({ block }: { block: TwoColumnBlock }) {
  const bg = panelBg[block.background || 'green'] || 'bg-sage'
  const dark = block.background !== 'none'
  if (block.fullWidth) {
    return (
      <section className={cn('relative bg-white overflow-visible section-padding', mb(block.removeBottomMargin))}>
        <div className={cn('relative grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch')}>
          <div
            className={cn(
              'relative flex flex-col justify-center items-center p-8 md:py-12 md:px-12 text-white z-10 min-h-[500px] md:min-h-[700px]',
              bg,
              block.reverse ? 'md:order-2 md:pl-20 lg:pl-32' : 'md:pr-20 lg:pr-32',
            )}
            data-surface="dark"
          >
            <div className="container-custom text-center w-full max-w-full">
              {block.heading ? (
                <h2 className="text-[26px] md:text-[56px] leading-[31px] md:leading-[56px] font-serif font-medium mb-4 md:mb-6 uppercase">
                  {block.heading.split(/\s+/).map((w, i) => (
                    <span key={i} className="block">
                      {w}
                    </span>
                  ))}
                </h2>
              ) : null}
              {block.eyebrow ? (
                <div className="w-full md:max-w-[66%] md:mx-auto mb-6 md:mb-8">
                  <Lines as="h3" text={block.eyebrow} className="block text-[36px] md:text-[66px] leading-[36px] md:leading-[66px] font-serif font-light italic" />
                </div>
              ) : null}
              {block.link ? (
                <CMSLink link={block.link} variant="none" className="inline-block px-8 py-3 border-2 border-white text-white hover:bg-white hover:text-beige font-serif font-bold uppercase text-[15px] leading-[20px] transition-all mb-8 md:mb-12" />
              ) : null}
              <RichText data={block.content} className="rich-text text-[13px] leading-[18.2px] font-sans text-white max-w-[500px] mx-auto text-center pb-4 md:pb-8" />
            </div>
          </div>
          <div className={cn('hidden md:relative md:flex items-start lg:items-center min-h-[500px] lg:min-h-[700px] py-0 md:py-12 lg:py-16', block.reverse ? 'md:order-1 md:pl-12 justify-start' : 'md:pr-12 justify-end')}>
            <div className={cn('relative w-full md:w-[calc(100%+80px)] lg:w-[calc(100%+128px)] h-[500px] md:h-[600px] overflow-hidden z-20', block.reverse ? 'md:-mr-20 lg:-mr-32' : 'md:-ml-20 lg:-ml-32')}>
              <Media resource={block.image} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className={cn('section-padding bg-white', mb(block.removeBottomMargin))}>
      <div className="container-custom">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div
            className={cn(
              'relative flex flex-col justify-center items-start p-8 md:p-12 z-10 min-h-[450px] lg:min-h-[603px]',
              bg,
              dark ? 'text-white' : 'text-black',
              block.reverse && 'lg:order-2 lg:pl-24',
            )}
            data-surface={dark ? 'dark' : undefined}
          >
            {block.eyebrow ? (
              <h2 className="text-[31px] md:text-[53px] leading-[31px] md:leading-[53px] font-serif font-medium mb-6 md:mb-8 uppercase whitespace-pre-line">{block.eyebrow}</h2>
            ) : null}
            <Lines
              as="h3"
              text={block.heading}
              className={cn(
                'block font-serif font-medium mb-8 uppercase',
                block.eyebrow && !block.smallHeading
                  ? 'text-[56px] md:text-[96px] lg:text-[116px] leading-[46px] md:leading-[81px] lg:leading-[96px] -mt-4 md:-mt-8'
                  : 'text-[24px] md:text-[32px] leading-[30px] md:leading-[38px]',
              )}
            />
            <RichText data={block.content} className={cn('rt rich-text mb-8 max-w-[400px]', dark && '!text-white')} />
            {block.link ? (
              <CMSLink
                link={block.link}
                variant="none"
                className={cn(
                  'inline-block px-8 py-2 border-2 font-serif font-bold uppercase text-[15px] leading-[20px] transition-all',
                  dark ? 'border-white text-white hover:bg-white hover:text-[#2D4A3E]' : 'bg-black text-white border-black hover:bg-gray-800',
                )}
              />
            ) : null}
          </div>
          <div className={cn('relative flex items-start lg:items-center justify-center min-h-[450px] lg:min-h-[603px] py-0 md:py-12 lg:py-16', block.reverse && 'lg:order-1')}>
            <div className={cn('relative w-full h-[450px] md:h-[600px] overflow-hidden z-20', block.reverse ? 'md:-mr-16 lg:-mr-24' : 'md:-ml-16 lg:-ml-24')}>
              <Media resource={block.image} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TwoColumnRepeater({ block }: { block: TwoColumnRepeaterBlock }) {
  return (
    <section className="section-padding bg-white mb-8 md:mb-12">
      <div className="container-custom">
        {hasContent(block.content) ? <RichText data={block.content} className="rt mb-8 text-center" /> : null}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {(block.items || []).map((it, i) => {
            const href = hrefOf(it.link)
            const inner = (
              <>
                <div className="absolute inset-0">
                  <Media resource={it.image} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-center text-white z-10">
                  <Lines as="h3" text={it.heading} className="block text-[30px] md:text-[50px] leading-[35px] md:leading-[50px] font-serif font-medium mb-4 uppercase" />
                  <RichText data={it.content} className="text-[18px] md:text-[48px] leading-[22px] md:leading-[54px] font-serif font-light mb-6" />
                  {it.link?.label ? (
                    <span className="inline-block px-8 py-3 bg-black border-2 border-white text-white font-serif font-bold uppercase text-sm hover:bg-[#333] transition-all">{it.link.label}</span>
                  ) : null}
                </div>
              </>
            )
            return href ? (
              <SmartLink key={it.id || i} href={href} className="group relative block h-[350px] md:h-[600px] overflow-hidden">
                {inner}
              </SmartLink>
            ) : (
              <div key={it.id || i} className="group relative block h-[350px] md:h-[600px] overflow-hidden">
                {inner}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function LocationShowroom({ block }: { block: LocationShowroomBlock }) {
  return (
    <section className="pt-6 md:pt-12 pb-0 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-8 lg:gap-6 items-start">
          <div className="relative w-full aspect-[4/3]">
            <Media resource={block.image} fill sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover" />
          </div>
          <div>
            {block.mapEmbedUrl ? (
              <div className="relative w-full h-[444px]">
                <iframe src={block.mapEmbedUrl} title="Map" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              </div>
            ) : null}
            {block.contactLabel ? <p className="mt-8 text-[15px] font-sans text-[#808080]">{block.contactLabel}</p> : null}
            <div className="mt-4 space-y-3">
              {block.phone ? (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-black" />
                  <a href={telHref(block.phone)} className="inline-block !no-underline text-black text-[20px] md:text-[22px] font-cormorant-infant !font-medium hover:opacity-70 transition-opacity">
                    {block.phone}
                  </a>
                </div>
              ) : null}
              {block.email ? (
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0 text-black" />
                  <a href={`mailto:${block.email}`} className="inline-block !no-underline text-black text-[16px] font-serif !font-medium hover:opacity-70 transition-opacity">
                    {block.email}
                  </a>
                </div>
              ) : null}
            </div>
            {block.link ? (
              <div className="mt-6">
                <CMSLink link={block.link} className={buttonClass.outline} variant="none" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
