import { CMSLink } from '@/components/CMSLink'
import { Chevron } from '@/components/Icons'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { CarouselBlock } from '@/payload-types'
import { media } from '@/lib/utils'

import { FadeSlider } from './FadeSlider'
import { Lines } from './shared'
import { TrackSlider } from './TrackSlider'

export function Carousel({ block }: { block: CarouselBlock }) {
  const slides = block.slides || []
  return (
    <section className="section-padding bg-white mb-12">
      <div className="container-custom">
        {block.heading ? (
          <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[40px] leading-[32px] md:leading-[48px] font-serif font-medium mb-4 uppercase text-center" />
        ) : null}
        {hasContent(block.content) ? (
          <RichText data={block.content} className="text-[13px] md:text-[16px] leading-relaxed font-sans font-light mb-8 md:mb-12 text-center max-w-4xl mx-auto text-[#808080] [&_p]:mb-2" />
        ) : null}
        {block.style === 'large' ? (
          <FadeSlider className="h-[350px] md:h-[400px] lg:h-[750px] w-full rounded" arrowPosition="sides-mobile-bottom" autoplayMs={8000}>
            {slides.map((s, i) => (
              <div key={s.id || i} className="relative h-full w-full">
                {media(s.image) ? <Media resource={s.image} fill sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover" /> : <div className="w-full h-full bg-gray-300" />}
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="text-center text-white px-6 -mt-16 md:-mt-20" data-surface="dark">
                    <Lines as="h2" text={s.heading} className="block text-[30px] md:text-[50px] leading-[36px] md:leading-[60px] font-serif font-medium mb-2 md:mb-3 uppercase" />
                    <RichText data={s.content} className="text-[20px] md:text-[24px] leading-[24px] md:leading-[28px] font-serif font-light italic mb-4 md:mb-6" />
                    {s.link ? (
                      <CMSLink
                        link={s.link}
                        variant="none"
                        className="inline-block px-8 py-1.5 border border-white text-white uppercase text-[14px] md:text-[15px] leading-[20px] font-serif font-bold hover:bg-white hover:text-black transition-all"
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </FadeSlider>
        ) : (
          <TrackSlider perView={{ base: 1, md: 2 }} gapPx={32} className="-mx-4 md:mx-0" itemClassName="px-4 md:px-0">
            {slides.map((s, i) => (
              <div key={s.id || i} className="relative h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden rounded group/item">
                {media(s.image) ? <Media resource={s.image} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /> : <div className="w-full h-full bg-gray-200" />}
                <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-[#C79760]/95 via-[#C79760]/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 pb-8 md:pb-10 text-white text-center flex flex-col items-center" data-surface="dark">
                  <Lines as="h3" text={s.heading} className="block text-[24px] md:text-[32px] leading-tight font-serif font-medium mb-2 uppercase translate-y-[10px]" />
                  <div className="mb-2 transition-transform duration-300 group-hover/item:rotate-180 translate-y-[10px]">
                    <Chevron className="w-5 h-5" />
                  </div>
                  <div className="opacity-0 max-h-0 overflow-hidden transition-all duration-300 group-hover/item:opacity-100 group-hover/item:max-h-[500px] group-hover/item:mb-4">
                    <RichText data={s.content} className="text-[14px] md:text-[15px] font-sans font-light [&_p]:mb-2" />
                    {s.link ? (
                      <div className="mt-4">
                        <CMSLink link={s.link} variant="light" />
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </TrackSlider>
        )}
        {block.link ? (
          <div className="mt-8 md:mt-12 text-center">
            <CMSLink link={block.link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
