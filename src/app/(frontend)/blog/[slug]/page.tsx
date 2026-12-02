import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SiteShell } from '@/components/SiteShell'
import { DBlog, DQuote, DReviews, Hmc, monthYear, type Ctx } from '@/components/design/blocks'
import { ICal, IUser } from '@/components/design/icons'
import { A, DImg, DProse } from '@/components/design/ui'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, postJsonLd } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/metadata'
import { redirectIfListed } from '@/lib/redirects'
import { getGlobals, getPayloadClient, getPostBySlug } from '@/lib/payload'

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
  return buildMetadata(post.meta, post.title, `/blog/${slug}`, post.featuredImage, { description: post.excerpt, type: 'article' })
}

/** Blog post from the redesign (BlogPost template). */
export default async function PostPage({ params }: Args) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    await redirectIfListed(`/blog/${slug}`)
    notFound()
  }
  const { settings } = await getGlobals()
  const blogLabel = settings.blog?.heading || 'Blog'
  const cat = (post.categories || []).find((c) => typeof c === 'object')
  const card = post.sidebarCard
  const ctx: Ctx = { settings, crumbs: [], title: post.title }
  return (
    <SiteShell template="blogpost">
      <JsonLd
        data={[
          postJsonLd(post, settings, `/blog/${slug}`),
          breadcrumbJsonLd([
            { label: blogLabel, url: '/blog' },
            { label: post.title, url: `/blog/${slug}` },
          ]),
        ]}
      />
      <article>
        <header className="phead alt">
          <div className="wrap">
            <ol className="crumb">
              <li>
                <A href="/">Home</A>
              </li>
              <li>
                <A href="/blog">{blogLabel}</A>
              </li>
              <li aria-current="page">{post.title}</li>
            </ol>
            {cat && typeof cat === 'object' ? (
              <A className="pill" href={`/blog?category=${cat.slug}`} style={{ textDecoration: 'none' }}>
                {cat.title}
              </A>
            ) : null}
            <h1 className="h1" style={{ margin: '16px 0 18px', maxWidth: '20ch' }}>
              {post.title}
            </h1>
            <p className="meta">
              <span>
                <ICal />
                <time dateTime={post.publishedAt?.slice(0, 10)}>{monthYear(post.publishedAt)}</time>
              </span>
              {post.author ? (
                <span>
                  <IUser />
                  {post.author}
                </span>
              ) : null}
            </p>
          </div>
        </header>
        {post.featuredImage ? (
          <div className="wrap" style={{ marginTop: 48 }}>
            <DImg resource={post.featuredImage} priority sizes="(min-width: 1240px) 1160px, 100vw" style={{ maxWidth: '100%', height: 590, display: 'block', objectFit: 'cover', width: '100%' }} />
          </div>
        ) : null}
        <div className="wrap art" style={{ padding: '56px clamp(16px,3.2vw,40px) 96px' }}>
          <DProse data={post.content} />
          <aside aria-label="Book a consultation" style={{ position: 'sticky', top: 104, display: 'grid', gap: 16 }}>
            <div>
              <Hmc settings={settings} className="qf3 hm side-hm" />
            </div>
            {card?.title ? (
              <A className="mini-card" href={card.url}>
                <DImg resource={card.image} alt="" sizes="360px" />
                <span>
                  <h3>{card.title}</h3>
                  {card.text ? <p>{card.text}</p> : null}
                </span>
              </A>
            ) : null}
          </aside>
        </div>
      </article>
      <DReviews block={{ blockType: 'dReviews', heading: settings.reviewsHeading, showAllLink: true, showTrust: true }} ctx={ctx} />
      <DQuote block={{ blockType: 'dQuote' }} ctx={ctx} />
      <DBlog block={{ blockType: 'dBlog', heading: settings.latestPostsHeading }} ctx={ctx} />
    </SiteShell>
  )
}
