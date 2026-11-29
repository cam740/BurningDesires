import { CMSLink, hrefOf, SmartLink } from '@/components/CMSLink'
import { TagIcon } from '@/components/Icons'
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
  '5': 'lg:grid-cols-5',
}
const iconWidth: Record<string, string> = {
  '2': 'lg:w-1/2',
  '3': 'lg:w-1/3',
  '4': 'lg:w-1/4',
  '5': 'lg:w-1/5',
}

function ImageCard({ item, cols }: { item: Item; cols: string }) {
  if (item.style === 'content') {
    return (
      <div className="flex flex-col justify-center items-center text-center px-8 h-[465px] md:h-[520px] lg:h-[588px]">
        <Lines as="h2" text={item.heading} className="block text-[25px] md:text-[60px] leading-[32px] md:leading-[60px] font-serif font-medium text-black mb-6 uppercase" />
        {item.subheading ? <p className="font-serif italic text-[20px] md:text-[28px] text-black mb-6">{item.subheading}</p> : null}
        {hasContent(item.content) ? <RichText data={item.content} className="rt mb-6" /> : null}
        {item.link ? (
          <div className="mb-8">
            <CMSLink
              link={item.link}
              variant="none"
              className="inline-block px-8 py-1.5 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 uppercase text-[14px] md:text-[15px] leading-[20px] font-serif font-bold"
            />
          </div>
        ) : null}
      </div>
    )
  }
  const tall = cols === '3' && !item.heading ? 'h-[465px] md:h-[520px] lg:h-[588px]' : 'h-[500px] md:h-[520px] lg:h-[570px]'
  const href = hrefOf(item.link)
  const visual = (
    <div className={cn('relative overflow-hidden group', tall)}>
      <Media resource={item.image} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/90 md:from-black/60 to-transparent" />
      {href ? <div className="absolute inset-x-8 inset-y-0 bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> : null}
      {item.badge ? (
        <span className="absolute top-4 left-4 z-10 bg-beige px-3 py-1 font-serif text-xs font-bold uppercase text-white">{item.badge}</span>
      ) : null}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10 text-center">
        <Lines as="h3" text={item.heading} className="block text-[25px] md:text-[35px] leading-[22px] md:leading-[30px] font-serif font-medium mb-4 uppercase" />
        {item.link?.label ? (
          <span className="inline-block px-8 py-1.5 border border-white bg-black/50 text-white uppercase text-[14px] md:text-[15px] leading-[20px] font-serif font-bold group-hover:bg-white group-hover:text-black transition-all duration-300">
            {item.link.label}
          </span>
        ) : null}
      </div>
    </div>
  )
  return (
    <div className="relative group">
      {href ? (
        <SmartLink href={href} className="block mb-6">
          {visual}
        </SmartLink>
      ) : (
        <div className={cn(hasContent(item.content) && 'mb-6')}>{visual}</div>
      )}
      {hasContent(item.content) ? <RichText data={item.content} className="rt-card text-gray-500 font-sans text-sm leading-relaxed text-center" /> : null}
    </div>
  )
}

function IconItem({ item }: { item: Item }) {
  const icon = media(item.image)
  return (
    <div className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
        {icon ? <Media resource={icon} className="w-[30px] h-[30px] object-contain" /> : <TagIcon />}
      </div>
      <Lines as="h3" text={item.heading} className="block text-[14px] md:text-[16px] leading-[18px] md:leading-[20px] font-medium font-serif mb-2 uppercase text-black" />
      <RichText data={item.content} className="rt-card text-[13px] leading-[18px] font-sans text-center text-[#808080]" />
      {item.link ? (
        <div className="mt-3">
          <CMSLink link={item.link} variant="none" className="font-serif text-sm uppercase underline" />
        </div>
      ) : null}
    </div>
  )
}

export function Columns({ block }: { block: ColumnsBlock }) {
  const items = block.items || []
  const cols = block.columns || '3'
  const style = block.style || 'image'

  if (style === 'iconAside') {
    return (
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_2fr] gap-8 md:gap-12">
            <div className="text-center md:text-left">
              <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[40px] leading-[30px] md:leading-[48px] font-serif font-medium text-black uppercase" />
              {hasContent(block.content) ? <RichText data={block.content} className="rt mt-4" /> : null}
            </div>
            <div className={cn('grid grid-cols-2 gap-4 md:gap-6', lgCols[cols])}>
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
      <section className="section-padding pb-16 md:pb-20 bg-white">
        <div className="container-custom">
          <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[30px] font-serif font-medium text-black text-center mb-2 md:mb-4 uppercase" />
          {hasContent(block.content) ? <RichText data={block.content} className="rt max-w-3xl mx-auto text-center mb-8" /> : <div className="mb-6 md:mb-8" />}
          <div className="mx-auto flex max-w-md flex-wrap justify-center -mx-3 md:max-w-none md:-mx-4">
            {items.map((it, i) => (
              <div key={it.id || i} className={cn('mb-6 w-1/2 px-3 md:mb-8 md:px-4 md:w-1/2', iconWidth[cols])}>
                <IconItem item={it} />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const cards = items.map((it, i) => <ImageCard key={it.id || i} item={it} cols={cols} />)
  return (
    <section className={cn('section-padding bg-white', !block.removeBottomMargin && '')}>
      <div className="container-custom">
        {block.heading ? (
          <Lines as="h2" text={block.heading} className="block mb-2 text-center font-serif text-[25px] font-medium uppercase leading-[1.2] text-black md:mb-4 md:text-[40px]" />
        ) : null}
        {hasContent(block.content) ? <RichText data={block.content} className="rt mx-auto mb-8 max-w-3xl text-center" /> : null}
        {block.carousel ? (
          <TrackSlider perView={{ base: 1, md: 2, lg: Number(cols) > 3 ? 3 : Number(cols) }} itemClassName="px-2 md:px-3">
            {cards}
          </TrackSlider>
        ) : (
          <>
            {block.mobileCarousel ? (
              <TrackSlider perView={{ base: 1 }} className="md:hidden">
                {cards}
              </TrackSlider>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:hidden">{cards}</div>
            )}
            <div className={cn('hidden md:grid md:grid-cols-2 gap-4 md:gap-6', lgCols[cols])}>{cards}</div>
          </>
        )}
        <div className="mb-0 mt-12 h-px bg-[#E6E6E6]" />
      </div>
    </section>
  )
}
