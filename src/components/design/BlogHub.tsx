import { notFound } from 'next/navigation'
import { cache } from 'react'

import { SiteShell } from '@/components/SiteShell'
import { DInstagram, DQuote, monthYear, TrustFlow, type Ctx } from '@/components/design/blocks'
import { ICal, IUser, IArrow } from '@/components/design/icons'
import { A, DImg } from '@/components/design/ui'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/jsonld'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import type { Post } from '@/payload-types'

const PER_PAGE = 12

const catOf = (p: Post) => {
  const c = (p.categories || []).find((x) => typeof x === 'object')
  return c && typeof c === 'object' ? c.title : null
}

function Meta({ post, style }: { post: Post; style?: React.CSSProperties }) {
  return (
    <span className="meta" style={style}>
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
    </span>
  )
}

export const blogCategories = cache(async () => {
  const payload = await getPayloadClient()
  return (await payload.find({ collection: 'categories', limit: 50, depth: 0, sort: 'title', pagination: false })).docs
})

/** Published posts with a featured image (the stubs without one, and noindex posts, are left out). */
export const blogPosts = cache(async (page: number, categoryId?: number) => {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'posts',
    depth: 1,
    limit: PER_PAGE,
    page,
    sort: '-publishedAt',
    where: {
      and: [
        { _status: { equals: 'published' } },
        { featuredImage: { exists: true } },
        { 'meta.noIndex': { not_equals: true } },
        ...(categoryId ? [{ categories: { in: [categoryId] } }] : []),
      ],
    },
  })
})

/**
 * Blog hub from the redesign (BlogHub template): lead story, then cards two per row.
 * Static pages: /blog, /blog/page/<n> and /blog/category/<slug> (old ?category= links are
 * redirected by src/proxy.ts).
 */
export async function BlogHub({ page = 1, category }: { page?: number; category?: string }) {
  const { settings } = await getGlobals()
  const heading = settings.blog?.heading || 'Blog'
  const categories = await blogCategories()
  const cat = categories.find((c) => c.slug === category)
  if (category && !cat) notFound()
  const posts = await blogPosts(page, cat?.id)
  if (page > 1 && !posts.docs.length) notFound()
  const base = cat ? `/blog/category/${cat.slug}` : '/blog'
  const qs = (p: number) => (p > 1 ? `${base}/page/${p}` : base)
  const [first, ...rest] = posts.docs
  const readMore = settings.blog?.readMoreLabel || 'Read more'
  const ctx: Ctx = { settings, crumbs: [], title: heading }
  return (
    <SiteShell template="bloghub">
      <JsonLd data={breadcrumbJsonLd([{ label: heading, url: '/blog' }, ...(cat ? [{ label: cat.title, url: base }] : [])])} />
      <section className="phead alt">
        <div className="wrap">
          <ol className="crumb">
            <li>
              <A href="/">Home</A>
            </li>
            <li aria-current="page">{heading}</li>
          </ol>
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <div>
              {settings.blogEyebrow ? <p className="eyebrow">{settings.blogEyebrow}</p> : null}
              <h1 className="h1">{settings.blogPageTitle || heading}</h1>
            </div>
            {categories.length ? (
              <nav className="chips" aria-label="Categories">
                <A className={!cat ? 'chip on' : 'chip'} href="/blog" aria-current={!cat ? 'page' : undefined}>
                  {settings.blog?.allLabel || 'All'}
                </A>
                {categories.map((c) => (
                  <A key={c.id} className={cat?.id === c.id ? 'chip on' : 'chip'} href={`/blog/category/${c.slug}`} aria-current={cat?.id === c.id ? 'page' : undefined}>
                    {c.title}
                  </A>
                ))}
              </nav>
            ) : null}
          </div>
        </div>
      </section>
      <section className="projs" style={{ padding: '56px 0 96px' }}>
        <div className="wrap">
          {first ? (
            <A className="diy" href={`/blog/${first.slug}`} style={{ minHeight: 480 }}>
              <span style={{ width: 580 }}>
                <DImg resource={first.featuredImage} priority sizes="(min-width: 1240px) 580px, 100vw" style={{ maxWidth: '100%', height: 480, display: 'block', objectFit: 'cover', width: '100%' }} />
              </span>
              <span style={{ width: 581 }}>
                {catOf(first) ? <span className="bnews">{catOf(first)}</span> : null}
                <h2 className="diy-h" style={{ fontSize: 40 }}>
                  {first.title}
                </h2>
                <Meta post={first} style={{ marginBottom: 16 }} />
                {first.excerpt ? (
                  <span style={{ color: '#D9D1C6', fontSize: 16, lineHeight: 1.6, marginBottom: 20, maxWidth: 440, width: 488 }}>{first.excerpt}</span>
                ) : null}
                <span className="lnk">
                  {readMore} <IArrow />
                </span>
              </span>
            </A>
          ) : null}
          {rest.length ? (
            <div className="g2" style={{ marginTop: 24 }}>
              {rest.map((p) => (
                <A key={p.id} className="bcard" href={`/blog/${p.slug}`}>
                  <DImg resource={p.featuredImage} sizes="(min-width: 1240px) 570px, 100vw" style={{ height: 280 }} />
                  <span>
                    {catOf(p) ? <span className="bnews">{catOf(p)}</span> : null}
                    <h3>{p.title}</h3>
                    <Meta post={p} />
                    {p.excerpt ? <span className="ex">{p.excerpt}</span> : null}
                    <span className="lnk">
                      {readMore} <IArrow />
                    </span>
                  </span>
                </A>
              ))}
            </div>
          ) : null}
          {posts.totalPages > 1 ? (
            <nav className="chips" aria-label="Pagination" style={{ marginTop: 40, justifyContent: 'center' }}>
              {Array.from({ length: posts.totalPages }).map((_, i) => (
                <A key={i} href={qs(i + 1)} className={i + 1 === page ? 'chip on' : 'chip'} aria-current={i + 1 === page ? 'page' : undefined}>
                  {String(i + 1)}
                </A>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
      <TrustFlow settings={settings} />
      <DQuote block={{ blockType: 'dQuote' }} ctx={ctx} />
      <DInstagram block={{ blockType: 'dInstagram' }} ctx={ctx} />
    </SiteShell>
  )
}
