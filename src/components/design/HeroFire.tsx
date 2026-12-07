'use client'

import { useEffect, useRef } from 'react'

/**
 * The home hero's looping fire, laid over the poster photo's fireplace. A muted, looping,
 * inline MP4/WebM (was a 785 KB animated WebP), started only after the page has loaded,
 * and never on small screens or for visitors who prefer reduced motion. The poster is the
 * page's LCP image and loads with high priority.
 */
export function HeroFireMedia({ poster, posterSmall }: { poster: string; posterSmall?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const ok = () => window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)').matches
    const start = () => {
      if (!ok() || v.dataset.started) return
      v.dataset.started = '1'
      for (const [src, type] of [
        ['/design/home/hero-fire.mp4', 'video/mp4'],
        ['/design/home/hero-fire.webm', 'video/webm'],
      ]) {
        const s = document.createElement('source')
        s.src = src
        s.type = type
        v.appendChild(s)
      }
      v.load()
      v.play().catch(() => {})
    }
    if (document.readyState === 'complete') {
      const id = window.setTimeout(start, 300)
      return () => window.clearTimeout(id)
    }
    window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [])
  return (
    <div className="hero-media" aria-hidden="true">
      {/* Phones get a tighter crop of the fireplace (the design's mobile hero) */}
      <picture>
        {posterSmall ? <source media="(max-width: 760px)" srcSet={posterSmall} /> : null}
        <img className="hm-still" src={poster} alt="" fetchPriority="high" loading="eager" decoding="async" />
      </picture>
      <video className="hm-fire" ref={ref} muted loop playsInline preload="none" tabIndex={-1} />
    </div>
  )
}
