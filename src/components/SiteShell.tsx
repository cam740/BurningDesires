import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Instagram, LatestPosts } from '@/components/blocks/Strips'
import { getGlobals } from '@/lib/payload'

type Props = {
  children: ReactNode
  hideHeaderFooter?: boolean
  showLatestPosts?: boolean | null
  latestPostsHeading?: string | null
  showInstagram?: boolean | null
  excludePost?: number
}

/** Header, page content, the optional blog/Instagram strips and the footer. */
export async function SiteShell({ children, hideHeaderFooter, showLatestPosts, latestPostsHeading, showInstagram, excludePost }: Props) {
  if (hideHeaderFooter) return <main className="min-h-screen bg-cream">{children}</main>
  const { settings } = await getGlobals()
  return (
    <>
      <Header />
      <main className="min-h-[50vh] overflow-x-clip bg-cream">
        {children}
        {showLatestPosts ? <LatestPosts heading={latestPostsHeading || settings.latestPostsHeading} settings={settings} exclude={excludePost} /> : null}
        {showInstagram ? <Instagram settings={settings} /> : null}
      </main>
      <Footer />
    </>
  )
}
