import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn, localiseUrl, resolveHref } from '@/lib/utils'

export type LinkData = Parameters<typeof resolveHref>[0] & {
  label?: string | null
  newTab?: boolean | null
  appearance?: string | null
}

/** Button styles from the redesign (see globals.css). Keys match the link "appearance" options. */
export const buttonClass = {
  /** Outline (bronze border on white) */
  outline: 'u-btn-out',
  /** Solid ink */
  dark: 'u-btn-ink',
  /** Gold, the main call to action */
  primary: 'u-btn',
  /** Sand outline on dark panels and images */
  light: 'u-btn-out-dark',
}

export const hrefOf = (link?: LinkData | null) => {
  const raw = resolveHref(link)
  return raw ? localiseUrl(raw) : null
}

type Props = {
  link?: LinkData | null
  className?: string
  children?: ReactNode
  /** Fallback style when the link has no appearance set */
  variant?: keyof typeof buttonClass | 'none'
}

export function CMSLink({ link, className, children, variant = 'outline' }: Props) {
  const href = hrefOf(link)
  if (!href) return null
  const label = children ?? link?.label
  const style = (link?.appearance as keyof typeof buttonClass | undefined) || variant
  const cls = cn(style !== 'none' && buttonClass[style as keyof typeof buttonClass], className)
  return (
    <SmartLink href={href} className={cls} newTab={Boolean(link?.newTab)}>
      {label}
    </SmartLink>
  )
}

/** Anchor that uses next/link for internal URLs. */
export function SmartLink({
  href,
  className,
  children,
  newTab,
}: {
  href: string
  className?: string
  children: ReactNode
  newTab?: boolean
}) {
  const h = localiseUrl(href)
  const external = /^(https?:)?\/\//.test(h) || h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('#')
  const target = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  if (external)
    return (
      <a href={h} className={className} {...target}>
        {children}
      </a>
    )
  return (
    <Link href={h} className={className} {...target}>
      {children}
    </Link>
  )
}
