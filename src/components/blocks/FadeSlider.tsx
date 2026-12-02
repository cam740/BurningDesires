'use client'

import { Children, type ReactNode } from 'react'

import { ArrowSmall } from '@/components/Icons'
import { cn } from '@/lib/utils'

import { circle } from './TrackSlider'

import { useSlider } from './useSlider'

/** Cross-fading slides with arrow buttons (server-rendered slides passed as children). */
export function FadeSlider({
  children,
  className,
  autoplayMs = 0,
  arrows = 'white',
  arrowPosition = 'sides',
}: {
  children: ReactNode
  className?: string
  autoplayMs?: number
  arrows?: 'white' | 'none'
  arrowPosition?: 'sides' | 'sides-mobile-bottom'
}) {
  const slides = Children.toArray(children)
  const { index, next, prev } = useSlider(slides.length, 1, autoplayMs)
  return (
    <div className={cn('relative overflow-hidden', className)}>
      {slides.map((s, i) => (
        <div key={i} className={cn('absolute inset-0 transition-opacity duration-500', i === index ? 'opacity-100 z-[1]' : 'opacity-0 pointer-events-none')} aria-hidden={i !== index} inert={i !== index}>
          {s}
        </div>
      ))}
      {arrows !== 'none' && slides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className={cn(
              'absolute z-20',
              circle(false),
              arrowPosition === 'sides-mobile-bottom'
                ? 'bottom-8 left-1/2 -translate-x-1/2 -ml-12 md:bottom-auto md:top-1/2 md:left-8 md:-translate-y-1/2 md:translate-x-0 md:ml-0'
                : 'top-1/2 left-4 md:left-8 -translate-y-1/2',
            )}
          >
            <ArrowSmall className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className={cn(
              'absolute z-20',
              circle(false),
              arrowPosition === 'sides-mobile-bottom'
                ? 'bottom-8 left-1/2 -translate-x-1/2 ml-4 md:bottom-auto md:top-1/2 md:left-auto md:right-8 md:-translate-y-1/2 md:translate-x-0 md:ml-0'
                : 'top-1/2 right-4 md:right-8 -translate-y-1/2',
            )}
          >
            <ArrowSmall className="h-5 w-5" />
          </button>
        </>
      ) : null}
    </div>
  )
}
