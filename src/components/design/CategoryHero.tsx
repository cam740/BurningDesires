import type { DHeroBlock, PageHeaderBlock } from '@/payload-types'

import { DHero, type Ctx } from './blocks'
import { TemplateCss } from './DesignShell'

/**
 * Category, sub-category and brand pages (page header block): the Services template's hero,
 * like /gas-fires. The page's own heading is the small H1; the big display line reads
 * "<name> supplied and installed in Preston", built from that heading.
 */
export function displayLine(heading: string, brand: boolean) {
  const name = heading
    .replace(/\s+(in\s+)?preston\s*$/i, '')
    .trim()
  const nice = brand ? name : name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
  return `${nice} supplied and installed in Preston`
}

export function CategoryHero({ block, ctx, lead }: { block: PageHeaderBlock; ctx: Ctx; lead?: React.ReactNode }) {
  const heading = block.heading || ctx.title
  const brand = ctx.crumbs.some((c) => /^brands$/i.test(c.label || ''))
  const hero: DHeroBlock = {
    blockType: 'dHero',
    style: 'page',
    eyebrow: displayLine(heading, brand),
    heading,
    background: 'image',
    image: block.image,
    showRating: true,
    showHelpMeChoose: true,
    textColor: 'light',
    overlay: true,
    firstStep: 'tiles',
    // The online estimate's first question (fire type) in the hero card
    panel: 'estimate',
  }
  return (
    <>
      <TemplateCss template="services" />
      <div className="bd tpl-services">
        <div className="v3">
          <DHero block={hero} ctx={{ ...ctx, swapHero: true }} lead={lead} />
        </div>
      </div>
    </>
  )
}
