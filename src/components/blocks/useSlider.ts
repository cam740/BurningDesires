'use client'

import { useCallback, useEffect, useState } from 'react'

/** Minimal index-based slider state (wraps around). */
export function useSlider(count: number, perView = 1, autoplayMs = 0) {
  const max = Math.max(0, count - perView)
  const [index, setIndex] = useState(0)
  const next = useCallback(() => setIndex((i) => (i >= max ? 0 : i + 1)), [max])
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? max : i - 1)), [max])
  useEffect(() => {
    if (index > max) setIndex(max)
  }, [index, max])
  useEffect(() => {
    if (!autoplayMs || count <= perView) return
    const t = setInterval(next, autoplayMs)
    return () => clearInterval(t)
  }, [autoplayMs, count, perView, next])
  return { index, setIndex, next, prev, max }
}

/** Number of items visible per breakpoint (matches Tailwind md/lg). */
export function usePerView(map: { base: number; md?: number; lg?: number }) {
  const [n, setN] = useState(map.base)
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth
      setN(w >= 1024 ? (map.lg ?? map.md ?? map.base) : w >= 768 ? (map.md ?? map.base) : map.base)
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [map.base, map.md, map.lg])
  return n
}
