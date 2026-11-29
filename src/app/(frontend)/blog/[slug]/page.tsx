import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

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
      <Breadcrumbs crumbs={[{ label: settings.blog?.heading || 'Blog', url: '/blog' }, { label: post.title, url: `/blog/${slug}` }]} className="pt-2 md:pt-6 pb-0 md:pb-2" />
      {post.featuredImage ? (
        <section className="w-full mt-8 mb-8 md:mb-16">
          <div className="container-custom">
            <div className="relative w-full h-[350px] md:h-[600px] rounded-lg overflow-hidden">
              <Media resource={post.featuredImage} fill priority sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>
      ) : null}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <article className="max-w-4xl">
            <header className="mb-8 md:mb-12">
              <h1 className="text-[30px] md:text-[50px] leading-[36px] md:leading-[60px] font-serif font-medium text-black uppercase mb-6 md:mb-8 text-center md:text-left">{post.title}</h1>
              <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-4 md:gap-6 pb-6 md:pb-8 border-b border-[#E6E6E6]">
                {post.author ? <span className="text-[14px] md:text-[16px] font-serif font-medium text-black">{post.author}</span> : null}
                {date ? (
                  <time dateTime={post.publishedAt || undefined} className="text-[14px] md:text-[16px] font-serif font-medium text-black">
                    {date}
                  </time>
                ) : null}
              </div>
            </header>
            {post.excerpt ? (
              <div className="mb-8 md:mb-12">
                <p className="text-[18px] md:text-[24px] leading-[26px] md:leading-[34px] font-serif font-medium text-black italic text-center md:text-left">{post.excerpt}</p>
              </div>
            ) : null}
            <RichText data={post.content} className="post-body" />
          </article>
        </div>
      </section>
      {related.length ? (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <h2 className="text-[25px] md:text-[40px] font-serif font-medium text-black text-center mb-12 uppercase">{settings.blog?.relatedHeading || 'Related posts'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {related.map((p) => (
                <PostCard key={p.id} post={p} dark={false} readMore={settings.blog?.readMoreLabel || 'Read more'} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SiteShell>
  )
}
