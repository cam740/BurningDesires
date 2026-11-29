import { CMSLink } from '@/components/CMSLink'
import { hasContent, RichText } from '@/components/RichText'
import type { FaqsBlock } from '@/payload-types'

import { FaqList } from './Faqs'
import { Lines } from './shared'

export function Faqs({ block }: { block: FaqsBlock }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <Lines as="h2" text={block.heading} className="block text-[25px] md:text-[40px] font-serif font-medium text-black text-center uppercase mb-12" />
        {hasContent(block.content) ? <RichText data={block.content} className="rt text-center max-w-3xl mx-auto -mt-6 mb-10" /> : null}
        <div className="max-w-5xl mx-auto">
          <FaqList questions={block.questions || []} />
        </div>
        {block.link ? (
          <div className="mt-10 text-center">
            <CMSLink link={block.link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
