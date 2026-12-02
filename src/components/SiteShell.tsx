import type { ReactNode } from 'react'

import { Instagram, LatestPosts } from '@/components/blocks/Strips'
import { DesignShell, type Template } from '@/components/design/DesignShell'
import { getGlobals } from '@/lib/payload'

type Props = {
  children: ReactNode
  hideHeaderFooter?: boolean
  showLatestPosts?: boolean | null
  latestPostsHeading?: string | null
  showInstagram?: boolean | null
  excludePost?: number
  /** Redesign template: the page body is design markup styled by that template's CSS. */
  template?: Template | null
}

/** Header, page content, the optional blog/Instagram strips and the footer. */
export async function SiteShell({ children, hideHeaderFooter, showLatestPosts, latestPostsHeading, showInstagram, excludePost, template }: Props) {
  if (hideHeaderFooter) return <main className="min-h-screen bg-cream">{children}</main>
  if (template) {
    return (
      <DesignShell template={template} full>
        {children}
      </DesignShell>
    )
  }
  const { settings } = await getGlobals()
  return (
    <DesignShell template="main" full={false}>
      <main className="min-h-[50vh] overflow-x-clip bg-cream">
        {children}
        {showLatestPosts ? <LatestPosts heading={latestPostsHeading || settings.latestPostsHeading} settings={settings} exclude={excludePost} /> : null}
        {showInstagram ? <Instagram settings={settings} /> : null}
      </main>
    </DesignShell>
  )
}
