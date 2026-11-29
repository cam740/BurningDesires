import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn, localiseUrl, resolveHref } from '@/lib/utils'

export type LinkData = Parameters<typeof resolveHref>[0] & {
  label?: string | null
  newTab?: boolean | null
  appearance?: string | null
}

/** Button styles used by the original site. */
export const buttonClass = {
  /** Thin black outline, used under most text sections */
  outline:
    'inline-block px-8 py-1.5 border-2 border-black text-black text-center font-serif font-bold text-[14px] md:text-[15px] uppercase tracking-wider hover:bg-black hover:text-white transition-colors',
  /** Solid black */
  dark: 'inline-block px-8 py-1.5 bg-black text-white text-center font-serif font-bold text-[14px] md:text-[15px] uppercase tracking-wider hover:bg-gray-800 transition-colors',
  /** Gold */
  primary:
    'inline-block px-6 py-2 bg-beige text-white font-serif font-bold text-[15px] leading-[20px] uppercase transition-colors hover:bg-beige-300',
  /** White outline on dark/image backgrounds */
  light:
    'inline-block px-8 py-2 border-2 border-white text-white hover:bg-white hover:text-black font-serif font-bold uppercase text-[15px] leading-[20px] transition-all',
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
