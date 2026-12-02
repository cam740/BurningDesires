import { CMSLink, hrefOf, SmartLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { ColumnsBlock } from '@/payload-types'
import { cn, media } from '@/lib/utils'

import { Lines } from './shared'
import { TrackSlider } from './TrackSlider'

type Item = NonNullable<ColumnsBlock['items']>[number]

const lgCols: Record<string, string> = {
  '2': 'lg:grid-cols-2',
  '3': 'lg:grid-cols-3',
  '4': 'lg:grid-cols-4',
  '5': 'lg:grid-cols-3 xl:grid-cols-5',
}

/**
 * Image card from the redesign ("Fireplaces and stoves for every home"): photograph,
 * serif title underneath and a text link. "Text only" items are a centred title + button.
 */
function ImageCard({ item, cols, level = 'h3' }: { item: Item; cols: string; level?: 'h2' | 'h3' }) {
  if (item.style === 'content') {
    return (
      <div className="u-card flex h-full flex-col items-start justify-center px-6 py-10 md:px-10">
        <Lines as="h2" text={item.heading} className="block u-t-h2 mb-4" />
        {item.subheading ? <p className="mb-4 font-serif text-[22px] italic text-bronze md:text-[26px]">{item.subheading}</p> : null}
        {hasContent(item.content) ? <RichText data={item.content} className="rt mb-6" /> : null}
        {item.link ? <CMSLink link={item.link} variant="none" className="u-btn-out" /> : null}
      </div>
    )
  }
  const href = hrefOf(item.link)
  const wide = Number(cols) <= 2
  const visual = (
    <>
      <span className={cn('relative block overflow-hidden bg-panel', wide ? 'aspect-[3/2]' : 'aspect-[4/3]')}>
        <Media
          resource={item.image}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.badge ? <span className="u-pill absolute left-4 top-4 z-10 !bg-ink !text-sand">{item.badge}</span> : null}
      </span>
      <span className="block pt-4">
        <Lines as={level} text={item.heading} className="block font-display text-[24px] leading-[1.08] text-ink transition-colors group-hover:text-bronze md:text-[28px]" />
        {item.link?.label ? <span className="u-lnk mt-1 text-[15px]">{item.link.label}</span> : null}
      </span>
    </>
  )
  return (
    <div className="group relative">
      {href ? (
        <SmartLink href={href} className="block">
          {visual}
        </SmartLink>
      ) : (
        <div>{visual}</div>
      )}
      {hasContent(item.content) ? <RichText data={item.content} className="rt-card mt-3" /> : null}
    </div>
  )
}

/**
 * Icon item, drawn as the redesign's numbered "Why choose us" column: a thin rule, a number
 * (CSS counter, so no text is added) or the uploaded icon, a serif title and short copy.
 */
function IconItem({ item }: { item: Item }) {
  const icon = media(item.image)
  return (
    <div className="h-full border-t border-ink/30 pt-4 [counter-increment:col]">
      {icon ? (
        <div className="mb-5 flex h-10 items-center">
          <Media resource={icon} className="h-[30px] w-[30px] object-contain" />
        </div>
      ) : (
        <div aria-hidden className="mb-5 text-[13px] font-semibold tracking-[0.04em] text-ink before:content-[counter(col,decimal-leading-zero)]" />
      )}
      <Lines as="h3" text={item.heading} className="block font-display text-[23px] leading-[1.07] text-ink" />
      <RichText data={item.content} className="rt-card mt-3 !text-[14px] !leading-[1.55]" />
      {item.link ? (
        <div className="mt-3">
          <CMSLink link={item.link} variant="none" className="u-lnk text-[15px]" />
        </div>
      ) : null}
    </div>
  )
}

export function Columns({ block }: { block: ColumnsBlock }) {
  const items = block.items || []
  const cols = block.columns || '3'
  const style = block.style || 'image'
  const center = block.textAlign === 'center'

  if (style === 'iconAside') {
    return (
      <section className="u-bg-why u-sec">
        <div className="u-wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <Lines as="h2" text={block.heading} className="block u-t-h2" />
              {hasContent(block.content) ? <RichText data={block.content} className="rt mt-5" /> : null}
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 [counter-reset:col] sm:grid-cols-2">
              {items.map((it, i) => (
                <IconItem key={it.id || i} item={it} />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (style === 'icon') {
    return (
      <section className="u-bg-why u-sec">
        <div className="u-wrap">
          <Lines as="h2" text={block.heading} className={cn('block u-t-h2', center && 'text-center')} />
          {hasContent(block.content) ? (
            <RichText data={block.content} className={cn('rt mt-5 max-w-[760px]', center && 'mx-auto text-center')} />
          ) : null}
          <div className={cn('mt-10 grid grid-cols-1 gap-x-6 gap-y-10 [counter-reset:col] sm:grid-cols-2 md:mt-12', lgCols[cols])}>
            {items.map((it, i) => (
              <IconItem key={it.id || i} item={it} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Image cards are rendered twice (phone list or carousel, and the tablet/desktop grid), as before
  // Without a section heading the card titles are the section's headings (no H1 → H3 jump)
  const cards = items.map((it, i) => <ImageCard key={it.id || i} item={it} cols={cols} level={block.heading ? 'h3' : 'h2'} />)
  return (
    <section className={cn('bg-cream', block.removeBottomMargin ? 'pb-6 pt-14 lg:pt-[88px]' : 'u-sec')}>
      <div className="u-wrap">
        {block.heading ? <Lines as="h2" text={block.heading} className={cn('block u-t-h2 mb-4', center && 'text-center')} /> : null}
        {hasContent(block.content) ? <RichText data={block.content} className={cn('rt max-w-[760px]', center && 'mx-auto text-center')} /> : null}
        <div className="mt-8 md:mt-12">
          {block.carousel ? (
            <TrackSlider perView={{ base: 1, md: 2, lg: Number(cols) > 3 ? 3 : Number(cols) }} gapPx={24}>
              {cards}
            </TrackSlider>
          ) : (
            <>
              {block.mobileCarousel ? (
                <TrackSlider perView={{ base: 1 }} gapPx={16} className="md:hidden">
                  {cards}
                </TrackSlider>
              ) : (
                <div className="grid grid-cols-1 gap-10 md:hidden">{cards}</div>
              )}
              <div className={cn('hidden gap-x-6 gap-y-12 md:grid md:grid-cols-2', lgCols[cols])}>{cards}</div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
