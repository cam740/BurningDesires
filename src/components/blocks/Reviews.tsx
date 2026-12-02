import { CMSLink } from '@/components/CMSLink'
import { GoogleG, Star } from '@/components/Icons'
import { hasContent, RichText } from '@/components/RichText'
import type { Review, ReviewsBlock } from '@/payload-types'
import { getReviews, visibleReviews } from '@/lib/payload'

import { Lines } from './shared'
import { TrackSlider } from './TrackSlider'

/**
 * Review card from the redesign: initial avatar, name, stars and the quote, with the Google mark.
 * The DOM keeps the quote before the name (as before); grid placement puts the name on top.
 * The avatar letter is drawn by CSS from data-initial so the page text is unchanged.
 */
const Card = ({ r }: { r: Review }) => (
  <figure className="relative grid h-full grid-cols-[44px_1fr] grid-rows-[auto_auto_1fr] gap-x-3 rounded-[10px] border border-line bg-white p-5 shadow-[var(--shadow-card)]">
    <span
      aria-hidden
      data-initial={(r.name || '?').trim().charAt(0).toUpperCase()}
      className="u-avatar-initial col-start-1 row-span-2 row-start-1 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#e6c9a0] text-[20px] font-semibold text-white"
    />
    <GoogleG className="absolute right-5 top-5 h-5 w-5" />
    <div className="col-start-2 row-start-2 mt-1 flex gap-[2px]" aria-label={`${r.rating || 5} out of 5 stars`} role="img">
      {Array.from({ length: r.rating || 5 }).map((_, i) => (
        <Star key={i} className="h-[17px] w-[17px]" />
      ))}
    </div>
    <blockquote className="col-span-2 row-start-3 mt-4 text-[15px] leading-[1.55] text-ink-2">
      <p className="before:content-['\201C'] after:content-['\201D']">{r.content}</p>
    </blockquote>
    <figcaption className="col-start-2 row-start-1 self-end pr-7 text-[15px] font-semibold leading-tight text-ink">{r.name}</figcaption>
  </figure>
)

export async function Reviews({ block }: { block: ReviewsBlock }) {
  const picked = visibleReviews((block.reviews || []).filter((r): r is Review => typeof r === 'object' && r !== null))
  const reviews = picked.length ? picked : await getReviews()
  if (!reviews.length) return null
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <Lines as="h2" text={block.heading} className="block u-t-h2 mb-4" />
        {hasContent(block.content) ? <RichText data={block.content} className="rt max-w-[760px]" /> : null}
        <div className="mt-8 md:mt-10">
          <TrackSlider perView={{ base: 1 }} gapPx={16} className="md:hidden">
            {reviews.map((r) => (
              <Card key={r.id} r={r} />
            ))}
          </TrackSlider>
          <div className="hidden gap-6 md:grid md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <Card key={r.id} r={r} />
            ))}
          </div>
        </div>
        {block.link ? (
          <div className="mt-8">
            <CMSLink link={block.link} variant="none" className="u-lnk" />
          </div>
        ) : null}
      </div>
    </section>
  )
}
