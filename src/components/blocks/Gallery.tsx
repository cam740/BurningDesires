import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { GalleryBlock } from '@/payload-types'
import { cn } from '@/lib/utils'

import { FadeSlider } from './FadeSlider'

/** Grid of three photographs, or a large cross-fading slider, with optional text and button. */
export function Gallery({ block }: { block: GalleryBlock }) {
  const images = (block.images || []).filter((i) => i.image)
  const text = hasContent(block.intro) || block.link
  return (
    <section className={cn('bg-cream', block.removeBottomMargin ? 'pb-6 pt-14 lg:pt-[88px]' : 'u-sec')}>
      <div className="u-wrap">
        {block.style === 'slider' ? (
          <FadeSlider className="relative h-[300px] bg-panel md:h-[480px] lg:h-[600px]" autoplayMs={6000}>
            {images.map((img, i) => {
              const next = images[(i + 1) % images.length]
              return (
                <div key={img.id || i} className="relative h-full w-full">
                  <Media resource={img.image} fill sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
                  {images.length > 1 ? (
                    <div className="absolute bottom-6 right-6 hidden h-[150px] w-[220px] border-4 border-white shadow-[var(--shadow-card)] md:block">
                      <Media resource={next.image} fill sizes="220px" className="object-cover" />
                    </div>
                  ) : null}
                </div>
              )
            })}
          </FadeSlider>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {images.map((img, i) => (
              <div key={img.id || i} className="relative aspect-[4/3] overflow-hidden bg-panel md:aspect-[3/4] lg:aspect-[4/5]">
                <Media resource={img.image} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        {text ? (
          <div className="mx-auto mt-10 max-w-[1000px] md:mt-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
              <RichText data={block.intro} className="rt flex-1 [&_h2]:!mt-0" />
              {block.link ? (
                <div className="flex-shrink-0">
                  <CMSLink link={block.link} variant="primary" />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
