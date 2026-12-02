import type { Media, Post, Product, Setting } from '@/payload-types'

import { getSiteURL } from './site'
import { media as asMedia, mediaUrl } from './utils'

/**
 * schema.org structured data (JSON-LD) built from the CMS. No AggregateRating/Review markup:
 * the reviews on the site are not first-party reviews collected on it.
 */

type Json = Record<string, unknown>
type Crumb = { label: string; url: string }

const abs = (url?: string | null) => {
  if (!url) return undefined
  if (/^https?:\/\//.test(url)) return url
  return `${getSiteURL()}${url.startsWith('/') ? '' : '/'}${url}`
}
const imgUrl = (m: unknown) => {
  const x = asMedia(m) as Media | null
  return x?.url ? abs(mediaUrl(x.url)) : undefined
}

/** Plain text of a Lexical rich text value. */
export const plainText = (v: unknown): string => {
  const out: string[] = []
  const walk = (n: unknown) => {
    if (!n || typeof n !== 'object') return
    const node = n as { text?: string; type?: string; children?: unknown[]; root?: unknown }
    if (node.root) return walk(node.root)
    if (node.type === 'linebreak') out.push('\n')
    if (typeof node.text === 'string') out.push(node.text)
    node.children?.forEach(walk)
    if (node.type === 'paragraph' || node.type === 'heading' || node.type === 'listitem') out.push('\n')
  }
  walk(v)
  return out
    .join('')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .trim()
}

const e164 = (phone?: string | null) => {
  const d = (phone || '').replace(/[^\d+]/g, '')
  if (!d) return undefined
  if (d.startsWith('+')) return d.replace(/^(\+44)(\d{4})(\d+)$/, '$1 $2 $3')
  return `+44 ${d.replace(/^0/, '').replace(/^(\d{4})(\d+)$/, '$1 $2')}`
}

const DAY_URL = (d: string) => `https://schema.org/${d}`

export function businessJsonLd(settings: Setting): Json {
  const site = getSiteURL()
  const b = settings.business
  const lines = (settings.address || '').split(/\n|,/).map((l) => l.trim()).filter(Boolean)
  const hours = (b?.openingHours || [])
    .filter((h) => h.days?.length && h.opens && h.closes)
    .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: (h.days || []).map(DAY_URL), opens: h.opens, closes: h.closes }))
  const areas = (b?.areaServed || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${site}/#business`,
    name: settings.siteName || 'Burning Desires',
    url: `${site}/`,
    logo: imgUrl(settings.logo),
    image: imgUrl(settings.defaultMetaImage) || imgUrl(settings.logo),
    telephone: e164(settings.phone),
    email: settings.email || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b?.streetAddress || lines[0],
      addressLocality: b?.addressLocality || undefined,
      addressRegion: b?.addressRegion || undefined,
      postalCode: b?.postalCode || undefined,
      addressCountry: 'GB',
    },
    ...(b?.latitude != null && b?.longitude != null ? { geo: { '@type': 'GeoCoordinates', latitude: b.latitude, longitude: b.longitude } } : {}),
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    ...(settings.mapUrl ? { hasMap: settings.mapUrl } : {}),
    sameAs: (settings.socials || []).map((s) => s.url).filter(Boolean),
    ...(areas.length ? { areaServed: areas.map((name) => ({ '@type': 'Place', name })) } : {}),
  }
}

export function websiteJsonLd(settings: Setting): Json {
  const site = getSiteURL()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site}/#website`,
    url: `${site}/`,
    name: settings.siteName || 'Burning Desires',
    publisher: { '@id': `${site}/#business` },
    inLanguage: 'en-GB',
  }
}

export function breadcrumbJsonLd(crumbs: Crumb[]): Json | null {
  if (!crumbs.length) return null
  const all = [{ label: 'Home', url: '/' }, ...crumbs.filter((c) => c.url !== '/')]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(c.url) })),
  }
}

export function faqJsonLd(questions: { question?: string | null; answer?: unknown }[]): Json | null {
  const qs = questions
    .map((q) => ({ q: (q.question || '').trim(), a: plainText(q.answer) }))
    .filter((q) => q.q && q.a)
  if (!qs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qs.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
  }
}

/** FAQ questions from any layout (old "faqs" blocks and the design's "dFaq" blocks). */
export function faqsFromLayout(layout: unknown): { question?: string | null; answer?: unknown }[] {
  if (!Array.isArray(layout)) return []
  return layout.flatMap((b) => {
    const block = b as { blockType?: string; questions?: { question?: string | null; answer?: unknown }[] | null }
    return block.blockType === 'faqs' || block.blockType === 'dFaq' ? block.questions || [] : []
  })
}

export function postJsonLd(post: Post, settings: Setting, path: string): Json {
  const site = getSiteURL()
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.meta?.description || post.excerpt || undefined,
    image: imgUrl(post.featuredImage),
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: post.author ? { '@type': 'Person', name: post.author } : { '@type': 'Organization', name: settings.siteName || 'Burning Desires' },
    publisher: { '@id': `${site}/#business` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
    inLanguage: 'en-GB',
  }
}

export function productJsonLd(product: Product, settings: Setting, path: string): Json {
  const site = getSiteURL()
  const images = [product.image, ...(product.gallery || []).map((g) => g.image)].map(imgUrl).filter(Boolean)
  const description = product.meta?.description || plainText(product.description).slice(0, 500) || undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description,
    ...(images.length ? { image: images } : {}),
    url: abs(path),
    ...(product.price != null
      ? {
          offers: {
            '@type': 'Offer',
            price: product.price.toFixed(2),
            priceCurrency: 'GBP',
            availability: 'https://schema.org/InStock',
            url: abs(path),
            seller: { '@id': `${site}/#business` },
          },
        }
      : {}),
  }
}
