import Image from 'next/image'
import Link from 'next/link'

import { Star } from '@/components/Icons'
import type { Setting } from '@/payload-types'
import { cn } from '@/lib/utils'

export type Crumb = { label: string; url: string }

/** Text fields keep editor line breaks (the old site used <br> in headings). */
export function Lines({ text, className, as: Tag = 'span' }: { text?: string | null; className?: string; as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div' }) {
  if (!text) return null
  return <Tag className={cn('whitespace-pre-line', className)}>{text}</Tag>
}

/** Breadcrumb trail (design: small Jakarta text, underlined links, muted current page). */
export function Breadcrumbs({ crumbs, className, dark }: { crumbs: Crumb[]; className?: string; dark?: boolean }) {
  if (!crumbs.length) return null
  const all = [{ label: 'Home', url: '/' }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" className={cn('u-wrap', className)}>
      <div className="overflow-x-auto scrollbar-hide">
        <ol className="flex min-w-max items-center gap-2 text-[13px] leading-[22px] md:text-[14px]">
          {all.map((c, i) => (
            <li key={c.url + i} className="flex items-center gap-2 whitespace-nowrap">
              {i > 0 ? (
                <span aria-hidden className={cn('text-[11px]', dark ? 'text-white/70' : 'text-muted')}>
                  {' > '}
                </span>
              ) : null}
              {i < all.length - 1 ? (
                <Link
                  href={c.url}
                  className={cn('underline underline-offset-[3px] transition-colors', dark ? 'text-white hover:text-sand' : 'text-ink-2 hover:text-bronze')}
                >
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={dark ? 'text-white/80' : 'text-muted'}>
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

const Stars = ({ rating, className }: { rating: number; className?: string }) => (
  <span className={cn('flex items-center gap-[2px]', className)} aria-hidden>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={cn('h-[14px] w-[14px]', i >= Math.round(rating) && 'opacity-30')} />
    ))}
  </span>
)

/**
 * Google rating and trust points (content from Site settings), drawn as the redesign's
 * strip of four cells divided by thin rules.
 */
export function TrustBar({ settings, className, compact }: { settings: Setting; className?: string; compact?: boolean }) {
  const rating = settings.googleRating
  const count = settings.googleReviewCount
  const ratingEl = (
    <span className="flex items-center justify-center gap-3">
      <Image src="/theme/google-reviews.png" alt="Google Reviews" width={58} height={46} className="h-[38px] w-[48px] object-contain" />
      <span className="flex flex-col items-start leading-tight">
        <span className="font-display text-[22px] leading-[1.1] text-ink">{rating != null ? `${rating.toFixed(1)} on Google` : 'Google reviews'}</span>
        <span className="mt-1 flex items-center gap-2">
          {rating != null ? <Stars rating={rating} /> : null}
          {count ? <span className="text-[12px] font-bold uppercase tracking-[0.02em] text-ink">{count} reviews</span> : null}
        </span>
      </span>
    </span>
  )
  const cell = cn('relative flex items-center justify-center px-4 py-4 text-center', !compact && 'u-trust-cell')
  const points = settings.trustPoints || []
  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2', !compact && points.length >= 3 && 'md:grid-cols-4', className)}>
      <div className={cell}>
        {settings.googleReviewsUrl ? (
          <a href={settings.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80">
            {ratingEl}
          </a>
        ) : (
          ratingEl
        )}
      </div>
      {points.map((t) => (
        <div key={t.id || t.text} className={cell}>
          <span className="font-display text-[22px] leading-[1.15] text-ink">{t.text}</span>
        </div>
      ))}
    </div>
  )
}

/** Thin rule used between sections. */
export const Divider = ({ className }: { className?: string }) => <div className={cn('h-px bg-line', className)} />

/** Section heading block: optional eyebrow, display heading, optional intro. */
export function SectionHead({
  heading,
  as = 'h2',
  className,
  headingClassName,
  center,
}: {
  heading?: string | null
  as?: 'h1' | 'h2' | 'h3' | 'div' | 'p'
  className?: string
  headingClassName?: string
  center?: boolean
}) {
  if (!heading) return null
  return (
    <div className={cn(center && 'text-center', className)}>
      <Lines as={as} text={heading} className={cn('block u-t-h2', headingClassName)} />
    </div>
  )
}
