'use client'

import { Children, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { usePerView, useSlider } from './useSlider'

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
        <div className={cn('flex justify-center items-center gap-4 mt-8', arrowsClassName)}>
          <button type="button" onClick={prev} aria-label="Previous" className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dark ? '/theme/arrow-left-black.svg' : '/theme/arrow-left.svg'} alt="" className="w-8 h-8" />
          </button>
          <button type="button" onClick={next} aria-label="Next" className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-70">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dark ? '/theme/arrow-right-black.svg' : '/theme/arrow-right.svg'} alt="" className="w-8 h-8" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
