import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import { localiseUrl, resolveHref } from '@/lib/utils'

import { IArrow } from './icons'

/** Internal paths use next/link; tel:, mailto:, # and other sites use <a>. */
export function A({
  href,
  className,
  style,
  children,
  ...rest
}: {
  href?: string | null
  className?: string
  style?: CSSProperties
  children?: ReactNode
  'aria-label'?: string
  'aria-current'?: 'page'
}) {
  const h = localiseUrl(href || '#')
  const external = /^(https?:)?\/\//.test(h) || /^(tel|mailto):/.test(h) || h.startsWith('#')
  if (external) {
    const blank = /^https?:/.test(h) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={h} className={className} style={style} {...blank} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link href={h} className={className} style={style} {...rest}>
      {children}
    </Link>
  )
}

type LinkField = Parameters<typeof resolveHref>[0] & { label?: string | null; newTab?: boolean | null }

/** A CMS link field as a design button or link. Renders nothing without a URL. */
export function DLink({
  link,
  className,
  style,
  children,
  arrow,
}: {
  link?: LinkField | null
  className?: string
  style?: CSSProperties
  children?: ReactNode
  /** Arrow after the label (the new design's underlined "See all" links). */
  arrow?: boolean
}) {
  const href = resolveHref(link)
  if (!href) return null
  return (
    <A href={href} className={className} style={style}>
      {children ?? link?.label}
      {arrow ? <IArrow /> : null}
    </A>
  )
}

