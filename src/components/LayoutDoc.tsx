import type { Location, Page, Project } from '@/payload-types'
import { getGlobals } from '@/lib/payload'

import { RenderBlocks } from './blocks/RenderBlocks'
import type { Crumb } from './blocks/shared'
import { SiteShell } from './SiteShell'

/** Renders a page, project or area page: its layout blocks inside the site shell. */
export async function LayoutDoc({ doc, crumbs }: { doc: Page | Project | Location; crumbs: Crumb[] }) {
  const { settings } = await getGlobals()
  const first = doc.layout?.[0]
  const transparent = first?.blockType === 'hero' && first.style === 'slider'
  return (
    <SiteShell
      transparent={transparent}
      hideHeaderFooter={'hideHeaderFooter' in doc ? Boolean(doc.hideHeaderFooter) : false}
      showLatestPosts={doc.showLatestPosts}
      showInstagram={doc.showInstagram}
    >
      <RenderBlocks blocks={doc.layout} crumbs={crumbs} settings={settings} />
    </SiteShell>
  )
}
