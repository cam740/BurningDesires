import type { Location, Page, Project } from '@/payload-types'
import { getGlobals } from '@/lib/payload'

import { RenderBlocks } from './blocks/RenderBlocks'
import type { Crumb } from './blocks/shared'
import { SiteShell } from './SiteShell'

/** Renders a page, project or area page: its layout blocks inside the site shell. */
export async function LayoutDoc({ doc, crumbs }: { doc: Page | Project | Location; crumbs: Crumb[] }) {
  const { settings } = await getGlobals()
  const tpl = 'template' in doc && doc.template && doc.template !== 'none' ? doc.template : null
  return (
    <SiteShell
      template={tpl}
      hideHeaderFooter={'hideHeaderFooter' in doc ? Boolean(doc.hideHeaderFooter) : false}
      showLatestPosts={!tpl && doc.showLatestPosts}
      showInstagram={!tpl && doc.showInstagram}
    >
      <RenderBlocks blocks={doc.layout} crumbs={crumbs} settings={settings} title={doc.title} design={Boolean(tpl)} />
    </SiteShell>
  )
}
