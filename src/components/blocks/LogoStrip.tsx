import { CMSLink, SmartLink } from '@/components/CMSLink'
import type { LogoStripBlock } from '@/payload-types'
import { media as asMedia, mediaUrl } from '@/lib/utils'

import { Lines } from './shared'

/** The redesign's "Explore our brands" row: heading, logos and a button. Optional; not placed on any page by default. */
export function LogoStrip({ block }: { block: LogoStripBlock }) {
  const logos = (block.logos || []).map((l) => ({ ...l, m: asMedia(l.image) })).filter((l) => l.m?.url)
  if (!block.heading && !logos.length) return null
  return (
    <section className="u-sec-tight bg-cream">
      <div className="u-wrap">
        <div className="flex flex-col gap-8 border-t border-line pt-10 lg:flex-row lg:items-center lg:gap-14">
          <Lines as="h2" text={block.heading} className="block u-t-h2 lg:max-w-[260px]" />
          <ul className="flex flex-1 flex-wrap items-center gap-x-12 gap-y-6">
            {logos.map((l, i) => {
              const img = (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaUrl(l.m!.url)} alt={l.m!.alt || ''} className="h-auto max-h-[52px] w-auto max-w-[150px] object-contain" loading="lazy" />
              )
              return (
                <li key={l.id || i}>
                  {l.url ? (
                    <SmartLink href={l.url} className="block transition-opacity hover:opacity-75">
                      {img}
                    </SmartLink>
                  ) : (
                    img
                  )}
                </li>
              )
            })}
          </ul>
          {block.link ? <CMSLink link={block.link} variant="none" className="u-btn-out self-start lg:self-auto" /> : null}
        </div>
      </div>
    </section>
  )
}
