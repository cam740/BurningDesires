import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { buttonClass, SmartLink } from '@/components/CMSLink'
import { Heart, TagIcon } from '@/components/Icons'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { SiteShell } from '@/components/SiteShell'
import { ProductGallery } from '@/components/ProductGallery'
import { Breadcrumbs } from '@/components/blocks/shared'
import { buildMetadata } from '@/lib/metadata'
import { redirectIfListed } from '@/lib/redirects'
import { getBySlug, getGlobals, getPayloadClient } from '@/lib/payload'
import { formatPrice, media } from '@/lib/utils'
import type { Product } from '@/payload-types'

export const revalidate = 3600

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'products', limit: 500, depth: 0, select: { slug: true }, where: { _status: { equals: 'published' } } })
    return docs.map((d) => ({ slug: d.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const product = (await getBySlug('products', slug)) as Product | null
  if (!product) return {}
  return buildMetadata(product.meta, product.title, `/product/${slug}`, product.image)
}

export default async function ProductPage({ params }: Args) {
  const { slug } = await params
  const product = (await getBySlug('products', slug)) as Product | null
  if (!product) {
    await redirectIfListed(`/product/${slug}`)
    notFound()
  }
  const { settings } = await getGlobals()
  const s = settings.product
  const payload = await getPayloadClient()
  const others = await payload.find({
    collection: 'products',
    depth: 1,
    limit: 4,
    sort: 'sortOrder',
    where: { and: [{ _status: { equals: 'published' } }, { id: { not_equals: product.id } }] },
  })
  const images = [product.image, ...(product.gallery || []).map((g) => g.image)].map((i) => media(i)).filter((m): m is NonNullable<ReturnType<typeof media>> => Boolean(m))
  const enquireUrl = s?.enquireUrl || '/contact-us'
  return (
    <SiteShell showInstagram showLatestPosts latestPostsHeading={s?.postsHeading}>
      <Breadcrumbs crumbs={[{ label: 'Products', url: '/products' }, { label: product.title, url: `/product/${slug}` }]} className="pt-2 md:pt-6 pb-0" />
      <section className="section-padding pt-4 pb-8 md:pt-6 md:pb-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
            <ProductGallery images={images.map((m) => ({ url: m.url || '', alt: m.alt || product.title, width: m.width || 1200, height: m.height || 900 }))} />
            <div className="flex flex-col">
              <h1 className="text-[32px] md:text-[50px] font-serif font-medium uppercase leading-tight mb-2">{product.title}</h1>
              {product.price != null ? (
                <div className="text-[20px] md:text-[24px] font-sans font-medium mb-8">
                  <span className="text-black">{formatPrice(product.price)}</span>
                </div>
              ) : null}
              <div className="flex flex-wrap gap-4 mb-10">
                <SmartLink href={enquireUrl} className="inline-block px-8 py-1.5 bg-[#c29b7d] text-white uppercase font-serif font-bold text-sm hover:bg-[#b08a6c] transition-colors">
                  {s?.enquireLabel || 'Enquire Now'}
                </SmartLink>
              </div>
              <RichText data={product.description} className="product-rt" />
            </div>
          </div>
        </div>
      </section>

      {others.docs.length ? (
        <div className="mt-24">
          <section className="container-custom">
            <h2 className="text-[25px] md:text-[40px] font-serif font-medium uppercase text-black mb-6">{s?.rangeHeading}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
              {others.docs.map((o) => (
                <SmartLink key={o.id} href={`/product/${o.slug}`} className="group block text-center">
                  <div className="relative aspect-[4/5] border border-transparent group-hover:border-[#ded9d5] mb-4 bg-white">
                    <Media resource={o.image} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-contain" />
                    <Heart className="absolute right-4 top-4 w-4 h-4 text-black" />
                  </div>
                  <h3 className="font-serif text-[16px] md:text-[18px] text-black">{o.title}</h3>
                  {o.price != null ? <p className="font-sans text-[14px] text-black mt-1">{formatPrice(o.price)}</p> : null}
                </SmartLink>
              ))}
            </div>
            {s?.viewAllUrl ? (
              <div className="mt-8 text-center">
                <SmartLink href={s.viewAllUrl} className={buttonClass.outline}>
                  {s.viewAllLabel}
                </SmartLink>
              </div>
            ) : null}
          </section>
        </div>
      ) : null}

      {product.supportingHeading || product.benefits?.length ? (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start border-t pt-16 md:pt-24 mt-16 md:mt-24">
              <div className="flex flex-col">
                <h2 className="text-[24px] md:text-[41px] font-serif font-medium uppercase leading-tight mb-8 max-w-lg">{product.supportingHeading}</h2>
                <RichText data={product.supportingContent} className="product-rt font-light" />
                {product.supportingButtonLabel ? (
                  <div className="mt-8">
                    <SmartLink href={enquireUrl} className="inline-block px-8 py-1.5 bg-black text-white uppercase text-sm font-serif font-bold hover:bg-gray-800 transition-colors">
                      {product.supportingButtonLabel}
                    </SmartLink>
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col">
                {product.benefitsHeading ? <h3 className="text-[20px] md:text-[41px] font-serif font-medium uppercase mb-8">{product.benefitsHeading}</h3> : null}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {(product.benefits || []).map((b) => (
                    <div key={b.id || b.text} className="flex items-start gap-2 text-[#4a4a4a] font-sans font-light">
                      <span className="text-gray-400 mt-1">•</span>
                      <span>{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {s?.benefits?.length ? (
        <div className="mt-16">
          <section className="section-padding pb-16 md:pb-20 bg-white">
            <div className="container-custom">
              {s.benefitsHeading ? <h2 className="text-[25px] md:text-[30px] font-serif font-medium text-black text-center mb-8 md:mb-12 uppercase">{s.benefitsHeading}</h2> : null}
              <div className="max-w-md md:max-w-none mx-auto flex flex-wrap justify-center -mx-3 md:-mx-4">
                {s.benefits.map((b) => (
                  <div key={b.id || b.title} className="w-1/2 md:w-1/3 lg:w-1/5 px-3 md:px-4 mb-6 md:mb-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-1 lg:mb-4 flex items-center justify-center">
                      {media(b.icon) ? <Media resource={b.icon} className="w-[30px] h-[30px] object-contain" /> : <TagIcon />}
                    </div>
                    <h3 className="text-[16px] md:text-[20px] font-medium font-serif mb-2 uppercase text-black">{b.title}</h3>
                    {b.text ? <p className="text-[13px] font-sans">{b.text}</p> : null}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </SiteShell>
  )
}
