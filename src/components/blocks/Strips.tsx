import Image from 'next/image'
import Link from 'next/link'

import { ArrowSmall } from '@/components/Icons'
import { Media } from '@/components/Media'
import type { Media as MediaDoc, Post, Setting } from '@/payload-types'
import { getLatestPosts } from '@/lib/payload'
import { cn, instagramReady, isInstagramPost, mediaUrl } from '@/lib/utils'

export const monthYear = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }).toUpperCase() : ''

/** Shown in sentence case ("January 2026") without changing the stored text. */
const sentenceCase = 'inline-block lowercase first-letter:uppercase'

/**
 * Blog card from the redesign: image, serif title, date and "Read more".
 * The DOM keeps the old order (date, author, title, button); grid placement lays them out.
 */
export function PostCard({
  post,
  readMore = 'Read more',
  className,
  featured,
}: {
  post: Post
  dark?: boolean
  readMore?: string
  className?: string
  /** Blog hub lead story: image beside a dark panel. */
  featured?: boolean
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        'group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-card)]',
        featured ? 'u-panel-dark md:grid md:grid-cols-2' : 'u-card',
        className,
      )}
      data-surface={featured ? 'dark' : undefined}
    >
      <div className={cn('relative w-full overflow-hidden bg-panel', featured ? 'h-[240px] md:h-auto md:min-h-[420px]' : 'h-[220px]')}>
        <Media resource={post.featuredImage} fill sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className={cn('grid flex-1 grid-cols-[1fr_auto] grid-rows-[1fr_auto] gap-x-4', featured ? 'content-center px-6 py-8 md:px-10' : 'px-5 pb-6 pt-5')}>
        <div className={cn('col-start-1 row-start-2 flex items-center gap-3 pt-6 text-[14px]', featured ? 'text-on-dark' : 'text-muted')}>
          <span className={sentenceCase}>{monthYear(post.publishedAt)}</span>
          {post.author ? <span>{post.author}</span> : null}
        </div>
        <h3
          className={cn(
            'col-span-2 row-start-1 font-display leading-[1.05] transition-colors',
            featured ? 'text-[32px] text-white group-hover:text-sand md:text-[40px]' : 'text-[26px] text-ink group-hover:text-bronze',
          )}
        >
          {post.title}
        </h3>
        <div className="col-start-2 row-start-2 self-end">
          <span className="u-lnk text-[16px]">
            {readMore}
            <ArrowSmall className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export async function LatestPosts({ heading, settings, exclude }: { heading?: string | null; settings: Setting; exclude?: number }) {
  const posts = await getLatestPosts(3, exclude)
  if (!posts.length) return null
  return (
    <section className="u-sec bg-cream">
      <div className="u-wrap">
        {heading ? <h2 className="u-t-h2 mb-10 text-center md:mb-14">{heading}</h2> : null}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} readMore={settings.blog?.readMoreLabel || 'Read more'} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Instagram({ settings }: { settings: Setting }) {
  const ig = settings.instagram
  const images = (ig?.images || []).filter((i) => i.image && typeof i.image === 'object')
  // Placeholder post links (instagram.com/p/example1…) go to the profile instead
  if (!instagramReady(ig?.images)) return null
  return (
    <section className="bg-cream pb-16 pt-4 md:pb-[72px]">
      <div className="u-wrap">
        <h2 className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <span className="font-display text-[32px] leading-none text-ink md:text-[45px]">{ig?.heading}</span>{' '}
          {ig?.handle ? (
            <a href={ig.url || '#'} target="_blank" rel="noopener noreferrer" className="text-[17px] font-bold text-ink underline underline-offset-[3px] hover:text-bronze">
              {ig.handle}
            </a>
          ) : null}
        </h2>
        <div className="grid grid-cols-3 gap-[10px] sm:grid-cols-4 lg:grid-cols-7">
          {images.map((img, i) => {
            const m = img.image as MediaDoc
            return (
              <a key={img.id || i} href={(isInstagramPost(img.url) ? img.url : ig?.url) || '#'} target="_blank" rel="noopener noreferrer" className="group relative aspect-square overflow-hidden bg-panel">
                <Image src={mediaUrl(m.url)} alt={m.alt || ''} fill sizes="(min-width: 1024px) 160px, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
