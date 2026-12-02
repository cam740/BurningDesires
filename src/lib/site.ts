import { getServerURL } from './serverURL'

/**
 * Public URL of the site (canonicals, og:url, sitemap, robots.txt, JSON-LD), without a trailing slash.
 * NEXT_PUBLIC_SITE_URL (e.g. https://burningdesires.co.uk); falls back to the deployment URL.
 * Payload's serverURL and CORS stay on getServerURL() so /admin keeps working on any host.
 */
export const getSiteURL = (): string => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/+$/, '')
  return getServerURL()
}

/**
 * Search engines may index the site only when SITE_INDEXABLE=true (set at launch).
 * Otherwise robots.txt disallows everything, every response carries X-Robots-Tag: noindex, nofollow,
 * every page has <meta name="robots" content="noindex, nofollow"> and the tracking tags do not load.
 */
export const isIndexable = (): boolean => process.env.SITE_INDEXABLE === 'true'
