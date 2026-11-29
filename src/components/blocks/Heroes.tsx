import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import type { HeroBlock, PageHeaderBlock, Setting } from '@/payload-types'
import { cn } from '@/lib/utils'

import { FadeSlider } from './FadeSlider'
import { Breadcrumbs, type Crumb, Lines, TrustBar } from './shared'

export function Hero({ block, crumbs, settings }: { block: HeroBlock; crumbs: Crumb[]; settings: Setting }) {
  if (block.style === 'slider') {
    const slides = block.slides || []
    return (
      <div>
        <FadeSlider className="h-[700px] md:h-[900px] w-full" autoplayMs={7000}>
          {slides.map((s, i) => (
            <section key={s.id || i} className="relative h-full w-full overflow-hidden">
              <div className="absolute inset-0">
                <Media resource={s.image} fill priority={i === 0} sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-black/60 to-transparent" />
              </div>
              <div className="relative z-10 h-full flex items-center justify-center pt-24 md:pt-32">
                <div className="w-full px-6 md:px-20 text-center text-white">
                  {s.eyebrow ? (
                    <h1 className="font-josefin font-semibold uppercase text-beige text-[12px] md:text-[14px] leading-[18px] tracking-[2px] md:tracking-[3px] mb-3 md:mb-6">{s.eyebrow}</h1>
                  ) : null}
                  <Lines
                    as="h2"
                    text={s.heading}
                    className="block uppercase text-[34px] md:text-[70px] leading-[38px] md:leading-[74px] font-sans font-medium md:font-josefin mb-4 md:mb-6 tracking-[1.7px] md:tracking-[3.5px]"
                  />
                  {s.subheading ? (
                    <p className="max-w-[960px] mx-auto text-[20px] md:text-[27px] leading-[26px] md:leading-[34px] font-serif italic">{s.subheading}</p>
                  ) : null}
                  {s.links?.length ? (
                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-8 md:mt-10 w-full">
                      {s.links.map((l, j) => (
                        <span key={l.id || j} className="inline-block border border-beige p-[5px] w-3/4 md:w-auto font-bold">
                          <CMSLink
                            link={{ ...l.link, appearance: null }}
                            variant="none"
                            className="inline-block text-center uppercase transition-all duration-300 cursor-pointer px-6 md:px-8 pt-[14px] pb-[10px] md:pt-[20px] md:pb-[14px] font-josefin font-bold text-[16px] md:text-[21px] leading-[20px] bg-beige text-white hover:bg-beige-300 w-full md:min-w-[381px]"
                          />
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          ))}
        </FadeSlider>
        {block.showTrustBar ? (
          <div className="bg-white border-b border-black/5 py-5 md:py-6">
            <TrustBar settings={settings} className="container-custom" />
          </div>
        ) : null}
      </div>
    )
  }
  return (
    <div className={block.removeBottomMargin ? 'mb-0' : 'mb-0'}>
      {block.showBreadcrumbs ? <Breadcrumbs crumbs={crumbs} className="pt-4 md:pt-10 pb-0 md:pb-2" /> : null}
      <section className="pt-10 pb-0 md:pb-8 bg-white">
        <div className="container-custom text-center">
          {block.heading ? (
            <Lines as="h1" text={block.heading} className="block text-[40px] md:text-[69px] leading-[46.8px] md:leading-[1.1] font-serif font-medium text-black mb-0 md:mb-4 uppercase" />
          ) : null}
          <RichText data={block.subheading} className="text-[24px] md:text-[50px] leading-[28px] md:leading-[54px] font-serif font-light italic text-black [&_p]:m-0" />
        </div>
      </section>
      {block.showTrustBar ? (
        <div className="bg-white border-b border-black/5 py-5 md:py-6">
          <TrustBar settings={settings} className="container-custom" />
        </div>
      ) : null}
    </div>
  )
}

/** The default page template's header: breadcrumbs, title, buttons, banner and overlapping category cards. */
export function PageHeader({ block, crumbs }: { block: PageHeaderBlock; crumbs: Crumb[] }) {
  const cards = block.cards || []
  const first = cards.slice(0, 3)
  const rest = cards.slice(3)
  const Card = ({ c }: { c: (typeof cards)[number] }) => (
    <CMSLink link={c.link} variant="none" className="block bg-[#f7f2ed] border border-[#ded9d5] p-4 hover:shadow-lg transition-shadow !no-underline !font-normal">
      <div className="relative mb-4 h-[193px]">
        <div className="relative h-full w-full bg-[#f7f2ed] p-4">
          <div className="relative h-full w-full bg-white">
            <Media resource={c.image} fill sizes="300px" className="object-cover" alt={`${c.title} category image`} />
          </div>
        </div>
      </div>
      {block.cardEyebrow ? <p className="mb-2 text-center font-sans text-[13px] text-[#808080]">{block.cardEyebrow}</p> : null}
      <h3 className="mb-4 line-clamp-2 text-center font-serif text-[15px] font-medium uppercase leading-[16px] text-black">{c.title}</h3>
      <div className="flex h-[38px] items-center justify-center overflow-hidden border border-[#ded9d5]">
        <span className="font-sans text-[12px] uppercase text-black">{c.link?.label || 'View Category'}</span>
      </div>
    </CMSLink>
  )
  return (
    <>
      {block.showBreadcrumbs !== false ? <Breadcrumbs crumbs={crumbs} className="pt-2 md:pt-6 pb-0 md:pb-2" /> : null}
      <section className="pt-1 md:pt-2 pb-0 md:pb-8 bg-white">
        <div className="container-custom text-center">
          <h1 className="text-[40px] md:text-[69px] leading-[46.8px] md:leading-[1.1] font-serif font-medium text-black mb-0 md:mb-4 uppercase">{block.heading}</h1>
          {block.subheading ? (
            <p className="text-[24px] md:text-[50px] leading-[28px] md:leading-[54px] font-serif font-light italic text-black mb-6">{block.subheading}</p>
          ) : null}
          {block.links?.length ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 md:mt-8">
              {block.links.map((l, i) => (
                <CMSLink
                  key={l.id || i}
                  link={{ ...l.link, appearance: null }}
                  variant="none"
                  className={cn(
                    'inline-block px-6 py-2 font-serif font-bold text-[15px] leading-[20px] uppercase transition-colors',
                    (l.link?.appearance || (i === 0 ? 'primary' : 'outline')) === 'primary'
                      ? 'bg-beige text-white hover:bg-beige-300'
                      : 'border-2 border-black text-black hover:bg-black hover:text-white',
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
      </section>
      {block.image || cards.length ? (
        <>
          <section className="relative overflow-visible container-custom bg-transparent mt-8 md:mt-0">
            {block.image ? (
              <div className="relative h-[260px] overflow-hidden md:h-[460px]">
                <Media resource={block.image} fill priority sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover" />
              </div>
            ) : null}
            {first.length ? (
              <div className={cn('relative z-10 px-4 md:px-0', block.image ? 'max-md:-mt-24 max-md:pt-7 md:-mt-24' : 'pt-8')}>
                <div className="mx-auto max-w-4xl md:px-4">
                  <div className={cn('relative grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3', !rest.length && 'mb-0 md:-mb-24')}>
                    {first.map((c, i) => (
                      <Card key={c.id || i} c={c} />
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
            {rest.length ? (
              <div className="relative z-10 bg-white">
                <div className="mx-auto max-w-4xl px-4 pt-6">
                  <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 mb-0 md:-mb-24">
                    {rest.map((c, i) => (
                      <Card key={c.id || i} c={c} />
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </section>
          {cards.length ? <div className="h-24 bg-white" /> : <div className="h-8 md:h-12" />}
        </>
      ) : null}
    </>
  )
}
