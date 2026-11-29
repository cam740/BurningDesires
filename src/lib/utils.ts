import type { Media } from '@/payload-types'
import { getServerURL } from '@/lib/serverURL'

export const cn = (...c: (string | false | null | undefined | 0)[]) => c.filter(Boolean).join(' ')

type LinkValue = {
  type?: 'reference' | 'custom' | null
  url?: string | null
  reference?: {
    relationTo: string
    value: unknown
  } | null
} | null | undefined

/** URL of a document by collection. */
export const docHref = (relationTo: string, v: { slug?: string | null; path?: string | null }) => {
  if (relationTo === 'posts') return `/blog/${v.slug}`
  if (relationTo === 'projects') return `/projects/${v.slug}`
  if (relationTo === 'locations') return `/locations/${v.slug}`
  if (relationTo === 'products') return `/product/${v.slug}`
  return v.path || '/'
}

/** Resolve the link field (see fields/link.ts) to an href. */
export const resolveHref = (link: LinkValue): string | null => {
  if (!link) return null
  if (link.type === 'reference' && link.reference && link.reference.value && typeof link.reference.value === 'object') {
    return docHref(link.reference.relationTo, link.reference.value as { slug?: string; path?: string })
  }
  return link.url || null
}

/** Strip the old site's absolute origin so imported links stay on this site. */
export const localiseUrl = (url?: string | null) => {
  if (!url) return url ?? ''
  return url.replace(/^https?:\/\/(www\.)?burningdesires\.co\.uk/i, '') || '/'
}

export const media = (m: unknown): Media | null =>
  m && typeof m === 'object' && 'url' in (m as Media) ? (m as Media) : null

export const telHref = (phone?: string | null) => `tel:${(phone || '').replace(/\s+/g, '')}`

export const youtubeId = (url?: string | null) => {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m?.[1] ?? null
}

export const formatPrice = (n?: number | null) =>
  n == null ? null : `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** Payload returns absolute URLs for local media; make same-origin ones relative for next/image. */
export const mediaUrl = (url?: string | null) => {
  if (!url) return ''
  const origin = getServerURL()
  if (origin && url.startsWith(origin)) return url.slice(origin.length) || '/'
  return url.replace(/^https?:\/\/localhost(:\d+)?/, '')
}
