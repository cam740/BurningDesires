'use client'

import { Children, type ReactNode } from 'react'

import { ArrowSmall } from '@/components/Icons'
import { cn } from '@/lib/utils'

import { usePerView, useSlider } from './useSlider'

/** Round arrow button from the redesign (ink circle, gold arrow). */
export const circle = (dark = true) =>
  cn('flex h-[46px] w-[46px] items-center justify-center rounded-full transition-colors', dark ? 'bg-ink text-gold hover:bg-ink-2' : 'bg-white/90 text-ink hover:bg-white')

/**
 * Horizontal slider showing N items per view (per breakpoint), with arrows underneath.
 * Items are server-rendered and passed as children.
 */
export function TrackSlider({
  children,
  perView,
  gapPx = 0,
  itemClassName,
  arrowsClassName,
  dark = true,
  className,
}: {
  children: ReactNode
  perView: { base: number; md?: number; lg?: number }
  gapPx?: number
  itemClassName?: string
  arrowsClassName?: string
  dark?: boolean
  className?: string
}) {
  const items = Children.toArray(children)
  const n = usePerView(perView)
  const { index, next, prev } = useSlider(items.length, n)
  const width = `calc((100% - ${gapPx * (n - 1)}px) / ${n})`
  return (
    <div className={className}>
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ gap: `${gapPx}px`, transform: `translateX(calc(${-index} * (${width} + ${gapPx}px)))` }}
        >
          {items.map((item, i) => (
            <div key={i} className={cn('flex-shrink-0 box-border', itemClassName)} style={{ width }}>
              {item}
            </div>
          ))}
        </div>
      </div>
      {items.length > n ? (
        <div className={cn('mt-6 flex items-center justify-center gap-3', arrowsClassName)}>
          <button type="button" onClick={prev} aria-label="Previous" className={circle(dark)}>
            <ArrowSmall className="h-5 w-5 rotate-180" />
          </button>
          <button type="button" onClick={next} aria-label="Next" className={circle(dark)}>
            <ArrowSmall className="h-5 w-5" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
