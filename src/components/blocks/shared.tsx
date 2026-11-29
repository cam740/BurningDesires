import Image from 'next/image'
import Link from 'next/link'

import { Check } from '@/components/Icons'
import type { Setting } from '@/payload-types'
import { cn } from '@/lib/utils'

export type Crumb = { label: string; url: string }

/** Text fields keep editor line breaks (the old site used <br> in headings). */
export function Lines({ text, className, as: Tag = 'span' }: { text?: string | null; className?: string; as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div' }) {
  if (!text) return null
  return <Tag className={cn('whitespace-pre-line', className)}>{text}</Tag>
}

export function Breadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  if (!crumbs.length) return null
  const all = [{ label: 'Home', url: '/' }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" className={cn('container-custom', className)}>
      <div className="overflow-x-auto scrollbar-hide">
        <ol className="flex items-center justify-center md:justify-start gap-2 text-sm min-w-max px-4 md:px-0">
          {all.map((c, i) => (
            <li key={c.url + i} className="flex items-center gap-2 whitespace-nowrap">
              {i > 0 ? <span className="text-gray-400"> &gt; </span> : null}
              {i < all.length - 1 ? (
                <Link href={c.url} className="inline-block text-black hover:text-beige transition-colors font-serif text-[14px] leading-[20px] uppercase">
                  {c.label}
                </Link>
              ) : (
                <span className="text-[#888] font-serif text-[14px] leading-[20px] uppercase">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

/** Google rating and trust points strip (content from Site settings). */
export function TrustBar({ settings, className }: { settings: Setting; className?: string }) {
  const rating = settings.googleRating
  const count = settings.googleReviewCount
  const ratingEl = (
    <div className="flex items-center gap-[10px]">
      <span className="flex flex-col leading-[1.2]">
        <span className="text-[14px] font-bold">{rating != null ? `${rating.toFixed(1)} on Google` : 'Google reviews'}</span>
        {count ? <span className="text-[13px] opacity-85">{count} reviews</span> : null}
      </span>
      <Image src="/theme/google-reviews.png" alt="Google Reviews" width={58} height={46} className="h-[46px] w-[58px] object-contain" />
    </div>
  )
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-x-[12px] gap-y-[6px] font-sans text-[#3a3632] md:gap-x-[40px]', className)}>
      {settings.googleReviewsUrl ? (
        <a href={settings.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
          {ratingEl}
        </a>
      ) : (
        ratingEl
      )}
      {(settings.trustPoints || []).map((t) => (
        <span key={t.id || t.text} className="flex items-center gap-[6px] text-[14px]">
          <Check className="shrink-0" />
          {t.text}
        </span>
      ))}
    </div>
  )
}

/** Thin grey rule used between sections. */
export const Divider = ({ className }: { className?: string }) => <div className={cn('h-px bg-[#E6E6E6]', className)} />
