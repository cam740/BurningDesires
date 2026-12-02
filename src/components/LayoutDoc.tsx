import type { Location, Page, Project } from '@/payload-types'
import { getGlobals } from '@/lib/payload'

import { RenderBlocks } from './blocks/RenderBlocks'
import type { Crumb } from './blocks/shared'
import { AreaPage } from './design/AreaPage'
import { SiteShell } from './SiteShell'

/** Renders a page, project or area page: its layout blocks inside the site shell. */
export async function LayoutDoc({ doc, crumbs, area }: { doc: Page | Project | Location; crumbs: Crumb[]; area?: boolean }) {
  const { settings } = await getGlobals()
  const tpl = 'template' in doc && doc.template && doc.template !== 'none' ? doc.template : null
  if (area && !tpl) {
    return (
      <SiteShell chrome="location">
        <AreaPage doc={doc as Location} crumbs={crumbs} settings={settings} />
      </SiteShell>
    )
  }
  return (
    <SiteShell
      template={tpl}
      hideHeaderFooter={'hideHeaderFooter' in doc ? Boolean(doc.hideHeaderFooter) : false}
      showLatestPosts={!tpl && doc.showLatestPosts}
      showInstagram={!tpl && doc.showInstagram}
    >
      <RenderBlocks blocks={doc.layout} crumbs={crumbs} settings={settings} title={doc.title} design={Boolean(tpl)} swapHero={Boolean(area) || tpl === 'services'} />
    </SiteShell>
  )
}
