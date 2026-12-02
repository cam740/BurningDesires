import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import type { FaqsBlock } from '@/payload-types'
import { media } from '@/lib/utils'

import { FaqList } from './Faqs'
import { Lines } from './shared'

/** FAQ section: Cormorant heading on the left (with the optional image under it), accordion on the right. */
export function Faqs({ block }: { block: FaqsBlock }) {
  const img = media(block.image)
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div>
            <Lines as="h2" text={block.heading} className="block font-serif text-[38px] font-semibold leading-[0.95] text-ink md:text-[60px]" />
            {hasContent(block.content) ? <RichText data={block.content} className="rt mt-5" /> : null}
            {img ? (
              <div className="relative mt-10 hidden aspect-[534/461] overflow-hidden lg:-ml-10 lg:block">
                <Media resource={block.image} fill sizes="534px" className="object-cover" />
              </div>
            ) : null}
          </div>
          <div>
            <FaqList questions={block.questions || []} />
            {block.link ? (
              <div className="mt-10">
                <CMSLink link={block.link} variant="primary" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
