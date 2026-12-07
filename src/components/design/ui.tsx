import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { type JSXConvertersFunction, RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { getImageProps } from 'next/image'
import { Fragment, type CSSProperties } from 'react'

import { converters as baseConverters } from '@/components/RichText'
import type { Media } from '@/payload-types'
import { media as asMedia, mediaUrl, telHref } from '@/lib/utils'

export { A, DLink } from './links'

/** Text with editor line breaks rendered as <br> (the design's headings break lines). */
export function Br({ text }: { text?: string | null }) {
  if (!text) return null
  const lines = text.split('\n')
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 ? (
            <>
              {' '}
              <br />
            </>
          ) : null}
          {l}
        </Fragment>
      ))}
    </>
  )
}

/** Payload media as an <img> with a responsive srcset (the design's CSS sizes the element). */
/**
 * Where a media image is loaded from. Local development without Vercel Blob (no
 * BLOB_READ_WRITE_TOKEN) usually has a copy of the database but not the uploaded files, so the
 * design images (Media with sourceUrl "design:<file>", uploaded by the design migrations from
 * public/design/home) are served from that folder instead. Staging and production always use Media.
 */
const designSrc = (m: Media) => {
  if (process.env.NODE_ENV !== 'production' && !process.env.BLOB_READ_WRITE_TOKEN && m.sourceUrl?.startsWith('design:')) {
    const file = m.sourceUrl.slice('design:'.length)
    if (/^[\w.-]+$/.test(file)) return `/design/home/${file}`
  }
  return mediaUrl(m.url)
}

export function DImg({
  resource,
  className,
  style,
  sizes = '(min-width: 1240px) 600px, 100vw',
  alt,
  priority,
}: {
  resource: unknown
  className?: string
  style?: CSSProperties
  sizes?: string
  alt?: string
  priority?: boolean
}) {
  const m = asMedia(resource) as Media | null
  if (!m?.url) return null
  const src = designSrc(m)
  const altText = alt ?? m.alt ?? ''
  if (m.mimeType === 'image/svg+xml' || src.endsWith('.svg')) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={altText} className={className} style={style} loading={priority ? 'eager' : 'lazy'} />
  }
  const { props } = getImageProps({ src, alt: altText, width: m.width || 1600, height: m.height || 1000, sizes, priority })
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={altText} className={className} style={{ ...style }} />
}

/** Optimised URL of a media file for CSS backgrounds. */
export const bgUrl = (resource: unknown, width = 1920) => {
  const m = asMedia(resource) as Media | null
  if (!m?.url) return null
  const src = designSrc(m)
  if (src.endsWith('.svg')) return src
  return getImageProps({ src, alt: '', width: m.width || width, height: m.height || 1080, sizes: '100vw' }).props.src
}

/** Props for a full-bleed hero photo <img> (responsive srcset, high fetch priority, eager). */
export const heroImg = (resource: unknown) => {
  const m = asMedia(resource) as Media | null
  if (!m?.url) return null
  const src = designSrc(m)
  if (src.endsWith('.svg')) return { src, fetchPriority: 'high' as const, loading: 'eager' as const }
  const { props } = getImageProps({
    src,
    alt: '',
    width: m.width || 1920,
    height: m.height || 1080,
    sizes: '100vw',
    fetchPriority: 'high',
    loading: 'eager',
  })
  const { alt: _alt, style: _style, ...rest } = props
  void _alt
  void _style
  return rest
}

const checksConverters: JSXConvertersFunction = (args) => {
  const base = baseConverters(args)
  return {
    ...base,
    list: ({ node, nodesToJSX }) => {
      const kids = nodesToJSX({ nodes: node.children })
      return node.tag === 'ol' ? <ol>{kids}</ol> : <ul className="checks">{kids}</ul>
    },
    listitem: ({ node, nodesToJSX }) => (
      <li>
        <span>{nodesToJSX({ nodes: node.children })}</span>
      </li>
    ),
  }
}

const proseConverters: JSXConvertersFunction = (args) => {
  const base = baseConverters(args)
  return {
    ...base,
    list: ({ node, nodesToJSX }) => {
      const kids = nodesToJSX({ nodes: node.children })
      return node.tag === 'ol' ? <ol>{kids}</ol> : <ul>{kids}</ul>
    },
    listitem: ({ node, nodesToJSX }) => (
      <li>
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span>{nodesToJSX({ nodes: node.children })}</span>
      </li>
    ),
    quote: ({ node, nodesToJSX }) => <p className="quote">{nodesToJSX({ nodes: node.children })}</p>,
  }
}

/** Blog post body in the design's .prose style. */
export function DProse({ data }: { data?: unknown }) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  return <LexicalRichText data={data as SerializedEditorState} converters={proseConverters} disableContainer={false} className="prose" />
}

/** Rich text with plain markup for the design CSS. `checks` draws bullet lists as the design's gold-square "checks". */
export function DRich({ data, className, checks }: { data?: unknown; className?: string; checks?: boolean }) {
  if (!data || typeof data !== 'object' || !('root' in data)) return null
  const root = (data as SerializedEditorState).root
  if (!root?.children?.length) return null
  return (
    <LexicalRichText
      data={data as SerializedEditorState}
      converters={checks ? checksConverters : baseConverters}
      disableContainer={!className}
      className={className}
    />
  )
}

/** Stars as the design draws them (★★★★☆). */
export const starText = (rating?: number | null) => {
  const r = Math.max(0, Math.min(5, Math.round(rating ?? 5)))
  return '★'.repeat(r) + '☆'.repeat(5 - r)
}

/** tel: link for a displayed phone number (see telHref). */
export const telOf = (phone?: string | null) => telHref(phone)
