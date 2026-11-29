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
    cn('font-serif text-[14px] uppercase transition-colors', active ? 'text-black underline underline-offset-4' : 'text-[#808080] hover:text-black')
  return (
    <SiteShell>
      <Breadcrumbs crumbs={[{ label: heading, url: '/blog' }]} className="pt-2 md:pt-6 pb-0 md:pb-2" />
      <section className="pt-1 md:pt-2 pb-0 md:pb-8 bg-white">
        <div className="container-custom text-center">
          <h1 className="text-[40px] md:text-[69px] leading-[46.8px] md:leading-[1.1] font-serif font-medium text-black mb-0 md:mb-4 uppercase">{heading}</h1>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-custom">
          {categories.docs.length ? (
            <div className="flex flex-wrap gap-6 mb-8">
              <Link href="/blog" className={filterCls(!cat)}>
                {settings.blog?.allLabel || 'All blog posts'}
              </Link>
              {categories.docs.map((c) => (
                <Link key={c.id} href={`/blog?category=${c.slug}`} className={filterCls(cat?.id === c.id)}>
                  {c.title}
                </Link>
              ))}
            </div>
          ) : null}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {posts.docs.map((p) => (
              <PostCard key={p.id} post={p} dark={false} readMore={settings.blog?.readMoreLabel || 'Read more'} />
            ))}
          </div>
          {posts.totalPages > 1 ? (
            <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
              {Array.from({ length: posts.totalPages }).map((_, i) => (
                <Link
                  key={i}
                  href={qs(i + 1)}
                  aria-current={i + 1 === page ? 'page' : undefined}
                  className={cn('grid h-10 w-10 place-items-center border font-serif', i + 1 === page ? 'border-black bg-black text-white' : 'border-[#ded9d5] text-black hover:border-black')}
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
