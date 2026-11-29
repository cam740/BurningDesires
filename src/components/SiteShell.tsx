import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Instagram, LatestPosts } from '@/components/blocks/Strips'
import { getGlobals } from '@/lib/payload'
import { cn } from '@/lib/utils'

type Props = {
  children: ReactNode
  /** Header sits over a full-screen hero (white text until scrolled). */
  transparent?: boolean
  hideHeaderFooter?: boolean
  showLatestPosts?: boolean | null
  latestPostsHeading?: string | null
  showInstagram?: boolean | null
  excludePost?: number
}

/** Header, page content, the optional blog/Instagram strips and the footer. */
export async function SiteShell({ children, transparent = false, hideHeaderFooter, showLatestPosts, latestPostsHeading, showInstagram, excludePost }: Props) {
  if (hideHeaderFooter) return <main className="min-h-screen">{children}</main>
  const { settings } = await getGlobals()
  return (
    <>
      <Header transparent={transparent} />
      <main className={cn('min-h-[50vh] overflow-x-hidden bg-white', !transparent && 'pt-[74px] md:pt-[135px]')}>
        {children}
        {showLatestPosts ? <LatestPosts heading={latestPostsHeading || settings.latestPostsHeading} settings={settings} exclude={excludePost} /> : null}
        {showInstagram ? <Instagram settings={settings} /> : null}
      </main>
      <Footer />
    </>
  )
}
