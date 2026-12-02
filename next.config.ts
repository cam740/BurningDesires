import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

import { getServerURL } from './src/lib/serverURL'

const indexable = process.env.SITE_INDEXABLE === 'true'

if (process.env.VERCEL_ENV === 'production' && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    [
      '',
      '██ WARNING: NEXT_PUBLIC_SITE_URL is not set for this production build.',
      '██ Canonical URLs, og:url, the sitemap, robots.txt and structured data will use the',
      `██ deployment URL (${getServerURL()}) instead of the public domain.`,
      '██ Set NEXT_PUBLIC_SITE_URL=https://burningdesires.co.uk in the Vercel project (Production).',
      '',
    ].join('\n'),
  )
}

/** Report-only CSP: logs (does not block) anything outside the tags and services the site uses. */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://vercel.live",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://img.youtube.com https://i.ytimg.com https://www.googletagmanager.com https://*.google-analytics.com https://*.googletagmanager.com https://*.google.com https://*.google.co.uk https://*.googleapis.com https://*.gstatic.com https://*.ggpht.com https://www.facebook.com https://vercel.live https://vercel.com",
  "font-src 'self' data: https://fonts.gstatic.com https://vercel.live",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://www.facebook.com https://connect.facebook.net https://*.public.blob.vercel-storage.com https://vercel.com https://*.vercel-storage.com https://vercel.live wss://ws-us3.pusher.com",
  "frame-src 'self' https://www.google.com https://maps.google.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://vercel.live",
  "media-src 'self' blob: https://*.public.blob.vercel-storage.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Payload's live preview frames the site from /admin on the same origin
  "frame-ancestors 'self'",
].join('; ')

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
]

const nextConfig: NextConfig = {
  // Inline the resolved site URL so client components (live preview) see the same origin as the server
  env: { NEXT_PUBLIC_SERVER_URL: getServerURL() },
  poweredByHeader: false,
  // Trailing slashes and upper-case paths are redirected by src/proxy.ts in one hop, straight to the final URL
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.public.blob.vercel-storage.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/**' }],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Design stylesheets are versioned (?v=CSS_VERSION in DesignShell): cache for a year
      {
        source: '/design/css/:file*',
        has: [{ type: 'query', key: 'v' }],
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Design images and video: a month, then revalidate in the background
      {
        source: '/design/:path((?!css/).*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=604800' }],
      },
      // Until launch (SITE_INDEXABLE=true) nothing may be indexed: pages, sitemap, images, files
      ...(indexable
        ? [{ source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
        : [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]),
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
