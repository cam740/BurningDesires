import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/payload'
import { getSiteURL } from '@/lib/site'

export const revalidate = 3600

type Doc = { updatedAt?: string | null }
const latest = (docs: Doc[]) => docs.reduce<string | undefined>((max, d) => (d.updatedAt && (!max || d.updatedAt > max) ? d.updatedAt : max), undefined)

/** Published, indexable documents with their real last-modified dates (noindex documents are left out). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteURL()
  try {
    const payload = await getPayloadClient()
    const where = { _status: { equals: 'published' }, 'meta.noIndex': { not_equals: true } } as const
    const opts = { limit: 2000, depth: 0 as const, where, pagination: false }
    const [pages, posts, projects, locations, products] = await Promise.all([
      payload.find({ collection: 'pages', ...opts, select: { path: true, updatedAt: true } }),
      payload.find({ collection: 'posts', ...opts, select: { slug: true, updatedAt: true } }),
      payload.find({ collection: 'projects', ...opts, select: { slug: true, updatedAt: true } }),
      payload.find({ collection: 'locations', ...opts, select: { slug: true, updatedAt: true } }),
      payload.find({ collection: 'products', ...opts, select: { slug: true, updatedAt: true } }),
    ])
    return [
      ...pages.docs.map((p) => ({ url: `${base}${p.path === '/' ? '/' : p.path}`, lastModified: p.updatedAt })),
      { url: `${base}/blog`, lastModified: latest(posts.docs) },
      ...posts.docs.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
      ...projects.docs.map((p) => ({ url: `${base}/projects/${p.slug}`, lastModified: p.updatedAt })),
      ...locations.docs.map((p) => ({ url: `${base}/locations/${p.slug}`, lastModified: p.updatedAt })),
      ...products.docs.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: p.updatedAt })),
    ]
  } catch {
    return [{ url: `${base}/` }]
  }
}
