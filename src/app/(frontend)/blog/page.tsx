import type { Metadata } from 'next'

import { SiteShell } from '@/components/SiteShell'
import { DInstagram, DQuote, monthYear, TrustFlow, type Ctx } from '@/components/design/blocks'
import { ICal, IUser, IArrow } from '@/components/design/icons'
import { A, DImg } from '@/components/design/ui'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import type { Post } from '@/payload-types'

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

/** Blog hub from the redesign (BlogHub template): lead story, then cards two per row. */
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
      and: [{ _status: { equals: 'published' } }, { featuredImage: { exists: true } }, ...(cat ? [{ categories: { in: [cat.id] } }] : [])],
    },
  })
  const qs = (p: number) => `/blog?${new URLSearchParams({ ...(cat ? { category: cat.slug! } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`
  const [first, ...rest] = posts.docs
  const readMore = settings.blog?.readMoreLabel || 'Read more'
  const ctx: Ctx = { settings, crumbs: [], title: heading }
  return (
    <SiteShell template="bloghub">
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
            {categories.docs.length ? (
              <nav className="chips" aria-label="Categories">
                <A className={!cat ? 'chip on' : 'chip'} href="/blog" aria-current={!cat ? 'page' : undefined}>
                  {settings.blog?.allLabel || 'All'}
                </A>
                {categories.docs.map((c) => (
                  <A key={c.id} className={cat?.id === c.id ? 'chip on' : 'chip'} href={`/blog?category=${c.slug}`} aria-current={cat?.id === c.id ? 'page' : undefined}>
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
                <h3 style={{ fontSize: 40 }}>{first.title}</h3>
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
