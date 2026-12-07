import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'

import { JsonLd } from '@/components/JsonLd'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { TrackingScript } from '@/components/tracking/TrackingScript'
import { businessJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { getGlobals } from '@/lib/payload'
import { getSiteURL, isIndexable } from '@/lib/site'
import type { Media } from '@/payload-types'

import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  const image = settings.defaultMetaImage as Media | null | undefined
  const images = image?.url ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined }] : undefined
  return {
    metadataBase: new URL(getSiteURL()),
    title: {
      default: 'Fireplaces & Stoves Preston | Full Install | Burning Desires',
      template: '%s',
    },
    description: settings.defaultMetaDescription || undefined,
    // Staging / previews: never indexable (pages repeat this so a page's own robots cannot undo it)
    ...(isIndexable() ? {} : { robots: { index: false, follow: false } }),
    openGraph: { siteName: settings.siteName || 'Burning Desires', locale: 'en_GB', type: 'website', images },
    twitter: { card: 'summary_large_image', images: images?.map((i) => i.url) },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled: draft } = await draftMode()
  const { settings } = await getGlobals()

  return (
    <html lang="en-GB">
      <body>
        {/* The design's text and heading fonts (declared in public/design/css/overrides.css); React hoists these into <head> */}
        <link rel="preload" href="/design/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/design/fonts/cormorant-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/design/fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <TrackingScript settings={settings} />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        {draft ? (
          <div className="relative z-[200] bg-black py-2 text-center text-sm text-white">
            Preview mode — showing draft content.{' '}
            <Link href="/next/exit-preview" prefetch={false} className="underline">
              Exit preview
            </Link>
          </div>
        ) : null}
        {draft ? <LivePreviewListener /> : null}
        {children}
        <JsonLd data={[businessJsonLd(settings), websiteJsonLd(settings)]} />
      </body>
    </html>
  )
}
