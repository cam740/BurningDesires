import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { CarouselBlock } from '@/payload-types'
import { cn, media } from '@/lib/utils'

import { Lines } from './shared'

const gridCols = (n: number) =>
  n >= 5 ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' : n === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : n === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'

/**
 * Carousel slides shown as the redesign's white cards (Location "Which type of fireplace suits
 * your home?", Services "What are the benefits…?", home "Projects"): image on top when there is
 * one, serif title, copy and a link. "Large" slides get taller images.
 */
export function Carousel({ block }: { block: CarouselBlock }) {
  const slides = block.slides || []
  const large = block.style === 'large'
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        {block.heading ? <Lines as="h2" text={block.heading} className="block u-t-h2 mb-4" /> : null}
        {hasContent(block.content) ? <RichText data={block.content} className="rt max-w-[760px] [&_p]:mb-2" /> : null}
        <div className={cn('mt-8 grid grid-cols-1 gap-5 md:mt-12', gridCols(slides.length))}>
          {slides.map((s, i) => {
            const img = media(s.image)
            return (
              <div key={s.id || i} className="u-card flex flex-col overflow-hidden">
                {img ? (
                  <div className={cn('relative overflow-hidden bg-panel', large ? 'aspect-[4/5]' : 'aspect-[4/3]')}>
                    <Media resource={s.image} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <Lines
                    as={large ? 'h2' : 'h3'}
                    text={s.heading}
                    className="block font-display text-[24px] leading-[1.08] text-ink"
                  />
                  <RichText data={s.content} className="rt-card mt-3 !text-[14px] !leading-[1.6]" />
                  {s.link ? (
                    <div className="mt-auto pt-5">
                      <CMSLink link={s.link} variant="none" className="u-lnk text-[15px]" />
                    </div>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
        {block.link ? (
          <div className="mt-10 md:mt-12">
            <CMSLink link={block.link} variant="primary" />
          </div>
        ) : null}
      </div>
    </section>
  )
}
