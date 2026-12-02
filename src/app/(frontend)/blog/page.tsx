import type { Metadata } from 'next'
import Link from 'next/link'

import { SiteShell } from '@/components/SiteShell'
import { PostCard } from '@/components/blocks/Strips'
import { Breadcrumbs } from '@/components/blocks/shared'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import { cn } from '@/lib/utils'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  return {
    title: settings.blog?.metaTitle || `${settings.blog?.heading || 'Blog'} | Burning Desires`,
    description: settings.blog?.metaDescription || undefined,
    alternates: { canonical: '/blog' },
  }
}

const PER_PAGE = 12

export default async function BlogIndex({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const sp = await searchParams
  const { settings } = await getGlobals()
  const heading = settings.blog?.heading || 'Blog'
  const page = Math.max(1, Number(sp.page) || 1)
  const payload = await getPayloadClient()
  const categories = await payload.find({ collection: 'categories', limit: 50, depth: 0, sort: 'title' })
  const cat = categories.docs.find((c) => c.slug === sp.category)
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: PER_PAGE,
    page,
    sort: '-publishedAt',
    where: {
      and: [
        { _status: { equals: 'published' } },
        { featuredImage: { exists: true } },
        ...(cat ? [{ categories: { in: [cat.id] } }] : []),
      ],
    },
  })
  const qs = (p: number) =>
    `/blog?${new URLSearchParams({ ...(cat ? { category: cat.slug! } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`
  const filterCls = (active: boolean) =>
    cn(
      'inline-flex min-h-[40px] items-center rounded-full border px-4 text-[14px] font-semibold transition-colors',
      active ? 'border-ink bg-ink text-white' : 'border-bronze-2 bg-white text-bronze-3 hover:bg-cream-2 hover:text-ink',
    )
  const [first, ...rest] = posts.docs
  const readMore = settings.blog?.readMoreLabel || 'Read more'
  return (
    <SiteShell>
      <section className="bg-cream pb-4 pt-6 md:pt-8">
        <Breadcrumbs crumbs={[{ label: heading, url: '/blog' }]} className="mb-8 md:mb-12" />
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="t-hero">{heading}</h1>
          {categories.docs.length ? (
            <nav aria-label="Categories" className="flex flex-wrap gap-2">
              <Link href="/blog" className={filterCls(!cat)} aria-current={!cat ? 'page' : undefined}>
                {settings.blog?.allLabel || 'All blog posts'}
              </Link>
              {categories.docs.map((c) => (
                <Link key={c.id} href={`/blog?category=${c.slug}`} className={filterCls(cat?.id === c.id)} aria-current={cat?.id === c.id ? 'page' : undefined}>
                  {c.title}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
      <section className="sec bg-cream !pt-8 md:!pt-12">
        <div className="wrap">
          {first ? <PostCard post={first} readMore={readMore} featured /> : null}
          {rest.length ? (
            <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.id} post={p} readMore={readMore} />
              ))}
            </div>
          ) : null}
          {posts.totalPages > 1 ? (
            <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: posts.totalPages }).map((_, i) => (
                <Link
                  key={i}
                  href={qs(i + 1)}
                  aria-current={i + 1 === page ? 'page' : undefined}
                  className={cn(
                    'grid h-11 w-11 place-items-center rounded-full border text-[15px] font-semibold',
                    i + 1 === page ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-bronze',
                  )}
                >
                  {i + 1}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
    </SiteShell>
  )
}
