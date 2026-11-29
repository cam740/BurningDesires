import Image from 'next/image'
import Link from 'next/link'

import { Media } from '@/components/Media'
import type { Media as MediaDoc, Post, Setting } from '@/payload-types'
import { getLatestPosts } from '@/lib/payload'
import { cn, mediaUrl } from '@/lib/utils'

export const monthYear = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }).toUpperCase() : ''

export function PostCard({ post, dark = true, readMore = 'Read more' }: { post: Post; dark?: boolean; readMore?: string }) {
  return (
    <div className="group flex flex-col h-full">
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        <div className="overflow-hidden flex flex-col h-full">
          <div className="relative w-full h-[258px] md:h-[310px] bg-gray-100 mb-6 overflow-hidden">
            <Media resource={post.featuredImage} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <div className="text-center flex flex-col flex-grow">
            <div className={cn('flex items-center justify-center gap-2 text-sm mb-4 font-serif', dark ? 'text-white' : 'text-black')}>
              <span>{monthYear(post.publishedAt)}</span>
              {post.author ? <span className="uppercase">{post.author}</span> : null}
            </div>
            <h3 className={cn('text-xl font-serif font-medium mb-6 line-clamp-3 uppercase flex-grow', dark ? 'text-white' : 'text-black')}>{post.title}</h3>
            <div className="mt-auto">
              <span
                className={cn(
                  'inline-block text-center uppercase transition-all duration-300 cursor-pointer px-8 py-1.5 font-serif font-bold text-[14px] md:text-[15px] leading-[20px] border',
                  dark ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white',
                )}
              >
                {readMore}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export async function LatestPosts({ heading, settings, exclude }: { heading?: string | null; settings: Setting; exclude?: number }) {
  const posts = await getLatestPosts(3, exclude)
  if (!posts.length) return null
  return (
    <section className="section-padding bg-black">
      <div className="container-custom">
        {heading ? <h2 className="text-[25px] md:text-[40px] font-serif font-medium text-white text-center mb-12 uppercase">{heading}</h2> : null}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} readMore={settings.blog?.readMoreLabel || 'Read more'} />
          ))}
        </div>
        <div className="h-px mt-12 mb-0 bg-white/20" />
      </div>
    </section>
  )
}

export function Instagram({ settings }: { settings: Setting }) {
  const ig = settings.instagram
  const images = (ig?.images || []).filter((i) => i.image && typeof i.image === 'object')
  if (!ig?.heading && !images.length) return null
  return (
    <section className="section-padding bg-black">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-[25px] md:text-[40px] font-serif font-medium text-white uppercase">
            {ig?.heading}{' '}
            {ig?.handle ? (
              <a href={ig.url || '#'} target="_blank" rel="noopener noreferrer" className="text-white font-serif italic underline normal-case">
                {ig.handle}
              </a>
            ) : null}
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {images.map((img, i) => {
            const m = img.image as MediaDoc
            return (
              <a key={img.id || i} href={img.url || ig?.url || '#'} target="_blank" rel="noopener noreferrer" className="relative group aspect-square overflow-hidden">
                <Image src={mediaUrl(m.url)} alt={m.alt || 'Instagram'} fill sizes="(min-width: 1024px) 14vw, 50vw" className="object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/70 transition-colors" />
              </a>
            )
          })}
        </div>
        <div className="h-px mt-12 bg-white/20" />
      </div>
    </section>
  )
}
