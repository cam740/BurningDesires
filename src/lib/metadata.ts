import 'server-only'

import type { Metadata } from 'next'

import type { Media } from '@/payload-types'

import { getGlobals } from './payload'
import { isIndexable } from './site'
import { media as asMedia } from './utils'

type Meta =
  | { title?: string | null; description?: string | null; image?: unknown; noIndex?: boolean | null }
  | null
  | undefined

/** robots for a page: never indexable while the site is not live; otherwise honour the page's noindex. */
export const robotsFor = (noIndex?: boolean | null): Metadata['robots'] =>
  !isIndexable() ? { index: false, follow: false } : noIndex ? { index: false, follow: true } : undefined

/**
 * Page metadata. Next.js replaces (not merges) openGraph/twitter objects between layout and page,
 * so every page gets the full set here: canonical (relative to metadataBase = NEXT_PUBLIC_SITE_URL),
 * og:url, og:image (page image → fallback → Site settings default share image) and a large Twitter card.
 */
export async function buildMetadata(
  meta: Meta,
  fallbackTitle: string,
  path: string,
  fallbackImage?: unknown,
  opts: { description?: string | null; type?: 'website' | 'article' } = {},
): Promise<Metadata> {
  const { settings } = await getGlobals()
  const img = (asMedia(meta?.image) || asMedia(fallbackImage) || asMedia(settings.defaultMetaImage)) as Media | null
  const title = meta?.title || `${fallbackTitle} | Burning Desires`
  const description = meta?.description || opts.description || settings.defaultMetaDescription || undefined
  const images = img?.url
    ? [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined, alt: img.alt || undefined }]
    : undefined
  const robots = robotsFor(meta?.noIndex)
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(robots ? { robots } : {}),
    openGraph: {
      title,
      description,
      url: path,
      siteName: settings.siteName || 'Burning Desires',
      locale: 'en_GB',
      type: opts.type || 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images: images?.map((i) => i.url) },
  }
}
