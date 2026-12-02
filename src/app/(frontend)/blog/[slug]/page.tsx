import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Calendar, UserIcon } from '@/components/Icons'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { SiteShell } from '@/components/SiteShell'
import { PostCard } from '@/components/blocks/Strips'
import { Breadcrumbs } from '@/components/blocks/shared'
import { buildMetadata } from '@/lib/metadata'
import { redirectIfListed } from '@/lib/redirects'
import { getGlobals, getLatestPosts, getPayloadClient, getPostBySlug } from '@/lib/payload'

export const revalidate = 3600

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'posts', limit: 1000, depth: 0, select: { slug: true }, where: { _status: { equals: 'published' } } })
    return docs.map((d) => ({ slug: d.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return buildMetadata(post.meta, post.title, `/blog/${slug}`, post.featuredImage)
}

export default async function PostPage({ params }: Args) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    await redirectIfListed(`/blog/${slug}`)
    notFound()
  }
  const { settings } = await getGlobals()
  const related = await getLatestPosts(3, post.id)
  const date = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : null
  return (
    <SiteShell>
      <section className="bg-cream pb-6 pt-6 md:pt-8">
        <Breadcrumbs crumbs={[{ label: settings.blog?.heading || 'Blog', url: '/blog' }, { label: post.title, url: `/blog/${slug}` }]} />
      </section>
      <div className="flex flex-col">
        {post.featuredImage ? (
          <section className="order-2 bg-cream">
            <div className="wrap">
              <div className="relative h-[260px] w-full overflow-hidden bg-panel md:h-[560px]">
                <Media resource={post.featuredImage} fill priority sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
              </div>
            </div>
          </section>
        ) : null}
        <section className="order-1 bg-cream pb-10 md:pb-14">
          <div className="wrap">
            <header className="max-w-[860px]">
              <h1 className="t-hero !text-[clamp(40px,5.4vw,76px)] !leading-[0.95]">{post.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-muted">
                {post.author ? (
                  <span className="order-2 inline-flex items-center gap-[6px]">
                    <UserIcon className="h-[14px] w-[14px] text-bronze" />
                    {post.author}
                  </span>
                ) : null}
                {date ? (
                  <time dateTime={post.publishedAt || undefined} className="order-1 inline-flex items-center gap-[6px]">
                    <Calendar className="h-[14px] w-[14px] text-bronze" />
                    {date}
                  </time>
                ) : null}
              </div>
            </header>
          </div>
        </section>
      </div>
      <section className="sec bg-cream">
        <div className="wrap">
          <article className="max-w-[760px]">
            {post.excerpt ? <p className="mb-8 text-[20px] font-medium leading-[1.55] text-ink md:text-[22px]">{post.excerpt}</p> : null}
            <RichText data={post.content} className="post-body" />
          </article>
        </div>
      </section>
      {related.length ? (
        <section className="sec bg-cream !pt-0">
          <div className="wrap">
            <h2 className="t-h2 mb-10 text-center md:mb-14">{settings.blog?.relatedHeading || 'Related posts'}</h2>
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} readMore={settings.blog?.readMoreLabel || 'Read more'} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SiteShell>
  )
}
