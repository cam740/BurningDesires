import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { buttonClass, SmartLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { SiteShell } from '@/components/SiteShell'
import { ProductGallery } from '@/components/ProductGallery'
import { Breadcrumbs } from '@/components/blocks/shared'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, productJsonLd } from '@/lib/jsonld'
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
      <JsonLd
        data={[
          productJsonLd(product, settings, `/product/${slug}`),
          breadcrumbJsonLd([
            { label: 'Products', url: '/products' },
            { label: product.title, url: `/product/${slug}` },
          ]),
        ]}
      />
      <section className="bg-cream pt-6 md:pt-8">
        <Breadcrumbs crumbs={[{ label: 'Products', url: '/products' }, { label: product.title, url: `/product/${slug}` }]} />
      </section>
      <section className="u-sec bg-cream !pt-8 md:!pt-12">
        <div className="u-wrap">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-16">
            <ProductGallery images={images.map((m) => ({ url: m.url || '', alt: m.alt || product.title, width: m.width || 1200, height: m.height || 900 }))} />
            <div className="flex flex-col">
              <h1 className="u-t-hero !text-[clamp(42px,5vw,72px)]">{product.title}</h1>
              {product.price != null ? (
                <div className="mt-5 font-display text-[30px] leading-none text-bronze">
                  <span>{formatPrice(product.price)}</span>
                </div>
              ) : null}
              <div className="mb-10 mt-8 flex flex-wrap gap-3">
                <SmartLink href={enquireUrl} className="u-btn min-w-[220px]">
                  {s?.enquireLabel || 'Enquire Now'}
                </SmartLink>
              </div>
              <RichText data={product.description} className="product-rt" />
            </div>
          </div>
        </div>
      </section>

      {others.docs.length ? (
        <section className="u-sec bg-cream !pt-4">
          <div className="u-wrap">
            <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
              <h2 className="u-t-h2">{s?.rangeHeading}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {others.docs.map((o) => (
                <SmartLink key={o.id} href={`/product/${o.slug}`} className="u-card group block overflow-hidden">
                  <span className="relative block aspect-[4/5] bg-white">
                    <Media resource={o.image} fill sizes="(min-width: 768px) 280px, 50vw" className="object-contain p-4 transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="block border-t border-line px-4 pb-5 pt-4">
                    <h3 className="font-display text-[20px] leading-[1.1] text-ink group-hover:text-bronze md:text-[22px]">{o.title}</h3>
                    {o.price != null ? <p className="mt-2 text-[15px] font-semibold text-bronze">{formatPrice(o.price)}</p> : null}
                  </span>
                </SmartLink>
              ))}
            </div>
            {s?.viewAllUrl ? (
              <div className="mt-10">
                <SmartLink href={s.viewAllUrl} className={buttonClass.outline}>
                  {s.viewAllLabel}
                </SmartLink>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {product.supportingHeading || product.benefits?.length ? (
        <section className="u-sec bg-cream !pt-4">
          <div className="u-wrap">
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
              <div className="u-card flex flex-col p-6 md:p-10">
                <h2 className="u-t-h2 !text-[clamp(30px,3.2vw,44px)] mb-6">{product.supportingHeading}</h2>
                <RichText data={product.supportingContent} className="product-rt" />
                {product.supportingButtonLabel ? (
                  <div className="mt-8">
                    <SmartLink href={enquireUrl} className="u-btn">
                      {product.supportingButtonLabel}
                    </SmartLink>
                  </div>
                ) : null}
              </div>
              <div className="u-panel-dark flex flex-col p-6 md:p-10" data-surface="dark">
                {product.benefitsHeading ? <h3 className="mb-6 font-display text-[28px] leading-[1.1] text-white md:text-[36px]">{product.benefitsHeading}</h3> : null}
                <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {(product.benefits || []).map((b) => (
                    <li key={b.id || b.text} className="flex items-start gap-3 text-[15px] leading-[1.5] text-on-dark">
                      <span aria-hidden className="flex-none text-gold">•</span>
                      <span>{b.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {s?.benefits?.length ? (
        <section className="u-bg-why u-sec">
          <div className="u-wrap">
            {s.benefitsHeading ? <h2 className="u-t-h2 mb-10 md:mb-12">{s.benefitsHeading}</h2> : null}
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 [counter-reset:col] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {s.benefits.map((b) => (
                <div key={b.id || b.title} className="border-t border-ink/30 pt-4 [counter-increment:col]">
                  {media(b.icon) ? (
                    <div className="mb-5 flex h-10 items-center">
                      <Media resource={b.icon} className="h-[30px] w-[30px] object-contain" />
                    </div>
                  ) : (
                    <div aria-hidden className="mb-5 text-[13px] font-semibold tracking-[0.04em] text-ink before:content-[counter(col,decimal-leading-zero)]" />
                  )}
                  <h3 className="font-display text-[23px] leading-[1.07] text-ink">{b.title}</h3>
                  {b.text ? <p className="mt-3 text-[14px] leading-[1.55] text-body">{b.text}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SiteShell>
  )
}
