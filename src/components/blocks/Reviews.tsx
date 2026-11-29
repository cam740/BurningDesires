import { CMSLink } from '@/components/CMSLink'
import { Star } from '@/components/Icons'
import { hasContent, RichText } from '@/components/RichText'
import type { Review, ReviewsBlock } from '@/payload-types'
import { getReviews } from '@/lib/payload'
import { cn } from '@/lib/utils'

import { Lines } from './shared'
import { TrackSlider } from './TrackSlider'

const Card = ({ r }: { r: Review }) => (
  <div className="p-8 text-center">
    <div className="flex justify-center gap-1 mb-4">
      {Array.from({ length: r.rating || 5 }).map((_, i) => (
        <Star key={i} className="w-5 h-5" />
      ))}
    </div>
    <p className="text-[20px] font-medium text-black mb-4 leading-relaxed font-serif uppercase">{r.content}</p>
    <p className="text-[15px] font-sans text-[#848484]">{r.name}</p>
  </div>
)

export async function Reviews({ block }: { block: ReviewsBlock }) {
  const picked = (block.reviews || []).filter((r): r is Review => typeof r === 'object' && r !== null)
  const reviews = picked.length ? picked : await getReviews()
  if (!reviews.length) return null
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[30px] leading-[1.2] font-serif font-medium text-black text-center mb-4 md:mb-12 uppercase" />
        {hasContent(block.content) ? <RichText data={block.content} className="rt text-center max-w-3xl mx-auto mb-8" /> : null}
        <TrackSlider perView={{ base: 1 }} className="md:hidden">
          {reviews.map((r) => (
            <Card key={r.id} r={r} />
          ))}
        </TrackSlider>
        <div className="hidden md:grid md:grid-cols-3 gap-0">
          {reviews.slice(0, 3).map((r, i) => (
            <div key={r.id} className="relative">
              {i > 0 ? <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-300" /> : null}
              <Card r={r} />
            </div>
          ))}
        </div>
        {block.link ? (
          <div className={cn('mt-8 text-center')}>
            <CMSLink link={block.link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
