import type { MetadataRoute } from 'next'

import { getSiteURL, isIndexable } from '@/lib/site'

/** Staging and previews block every crawler; SITE_INDEXABLE=true (at launch) opens the site. */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/next'] }],
    sitemap: `${getSiteURL()}/sitemap.xml`,
  }
}
