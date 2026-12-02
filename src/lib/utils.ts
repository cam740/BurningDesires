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

/**
 * tel: link for a phone number as typed ("01772 716375", "+44 (0)1772 716375", "tel:01772…").
 * Keeps only digits (and a leading +), drops a "(0)" trunk prefix and turns UK numbers into
 * +44 form, so stray spaces, brackets or dashes never break the link.
 */
export const telHref = (phone?: string | null) => {
  let raw = (phone || '').replace(/^tel:/i, '').replace(/\(0\)/g, '').trim()
  const plus = raw.startsWith('+') || raw.startsWith('00')
  raw = raw.replace(/^00/, '')
  let digits = raw.replace(/\D/g, '')
  if (!digits) return 'tel:'
  if (!plus && digits.startsWith('0')) digits = `44${digits.slice(1)}`
  else if (!plus && digits.length === 10) digits = `44${digits}`
  return `tel:+${digits}`
}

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

/** A real Instagram post or reel URL (not a placeholder such as instagram.com/p/example1). */
export const isInstagramPost = (url?: string | null) =>
  /^https:\/\/(www\.)?instagram\.com\/(p|reel|tv)\/[A-Za-z0-9_-]{5,}\/?(\?.*)?$/.test(url || '') && !/\/(p|reel|tv)\/example\d*\/?$/i.test(url || '')

/** The Instagram strip shows only when it has images and every one links to a real post. */
export const instagramReady = (images?: { url?: string | null; image?: unknown }[] | null) =>
  Boolean(images?.length) && images!.every((i) => isInstagramPost(i.url))
