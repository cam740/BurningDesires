import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { GalleryBlock } from '@/payload-types'
import { cn } from '@/lib/utils'

import { FadeSlider } from './FadeSlider'

export function Gallery({ block }: { block: GalleryBlock }) {
  const images = (block.images || []).filter((i) => i.image)
  const text = hasContent(block.intro) || block.link
  return (
    <section className={cn('section-padding bg-white', !block.removeBottomMargin && 'mb-8 md:mb-12')}>
      <div className="container-custom">
        {block.style === 'slider' ? (
          <FadeSlider className="relative min-h-[410px] md:min-h-[480px] lg:min-h-[546px]" autoplayMs={6000}>
            {images.map((img, i) => {
              const next = images[(i + 1) % images.length]
              return (
                <div key={img.id || i} className="relative h-full w-full p-6 md:p-12">
                  <div className="absolute top-0 right-0 w-[calc(100%-2rem)] md:w-[85%] h-[410px] md:h-[480px] lg:h-[546px]">
                    <Media resource={img.image} fill sizes="(min-width: 768px) 85vw, 100vw" className="object-cover" />
                  </div>
                  {images.length > 1 ? (
                    <div className="relative hidden md:block w-[55%] h-[450px] lg:h-[407px] top-1/2 -translate-y-1/2 -ml-10 mt-[70px]">
                      <Media resource={next.image} fill sizes="55vw" className="object-cover" />
                    </div>
                  ) : null}
                </div>
              )
            })}
          </FadeSlider>
        ) : (
          <div className={cn('grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6', text && 'mb-8 md:mb-12')}>
            {images.map((img, i) => (
              <div key={img.id || i} className="relative h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden">
                <Media resource={img.image} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        {text ? (
          <div className={cn('px-4 md:px-0 max-w-4xl mx-auto', block.style === 'slider' && 'mt-8 md:mt-12')}>
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
              <RichText data={block.intro} className="rt flex-1 [&_h2]:!mt-0" />
              {block.link ? (
                <div className="flex-shrink-0 flex justify-center">
                  <CMSLink link={block.link} variant="dark" />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
