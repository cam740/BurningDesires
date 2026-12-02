'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useState } from 'react'

import { SmartLink } from '@/components/CMSLink'
import { ChevronDown, Close, Menu, PhoneSolid } from '@/components/Icons'
import { cn, telHref } from '@/lib/utils'

type SimpleLink = { label: string; url: string }
export type NavItem = {
  label: string
  url: string | null
  style: string
  children: { label: string; url: string | null; image: { url: string; alt: string } | null }[]
}

type Props = {
  logo: string
  siteName: string
  phone: string | null
  topLinks: SimpleLink[]
  nav: NavItem[]
  cta: SimpleLink | null
  mobilePrimary: SimpleLink | null
  viewAllLabel: string
}

/**
 * Sticky white header from the redesign: logo, main menu with dropdowns (plain lists or
 * an image-card mega menu), phone number and the gold call-to-action button.
 * Dropdowns open on hover and on keyboard focus (focus-within), and close with Escape.
 */
export function HeaderClient({ logo, siteName, phone, topLinks, nav, cta, mobilePrimary, viewAllLabel }: Props) {
  const [mobile, setMobile] = useState(false)
  const [mobileSub, setMobileSub] = useState<string | null>(null)
  const [closed, setClosed] = useState(false)
  // The image-card mega menu is only rendered while open (as on the previous header)
  const [cardsOpen, setCardsOpen] = useState<string | null>(null)
  const pathname = usePathname()
  const menuId = useId()

  useEffect(() => {
    setMobile(false)
    setMobileSub(null)
    setCardsOpen(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    if (!mobile) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobile(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobile])

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-[0_1px_0_var(--color-line)]"
      onMouseLeave={() => {
        setClosed(false)
        setCardsOpen(null)
      }}
    >
      {topLinks.length ? (
        <div className="hidden border-b border-line bg-cream lg:block">
          <nav aria-label="Secondary" className="u-wrap flex h-[34px] items-center justify-end gap-6">
            {topLinks.map((l) => (
              <SmartLink key={l.url + l.label} href={l.url} className="text-[13px] font-semibold text-ink-2 transition-colors hover:text-bronze">
                {l.label}
              </SmartLink>
            ))}
          </nav>
        </div>
      ) : null}
      <div className="relative">
        <div className="u-wrap flex h-[72px] items-center gap-6 lg:h-[80px]">
          <Link href="/" className="relative block h-[44px] w-[118px] flex-none lg:h-[52px] lg:w-[140px]" aria-label={siteName}>
            <Image src={logo} alt={`${siteName} logo`} fill priority sizes="140px" className="object-contain object-left" unoptimized />
          </Link>

          <nav aria-label="Main" className="hidden items-center lg:flex" onKeyDown={(e) => {
              if (e.key !== 'Escape') return
              setClosed(true)
              setCardsOpen(null)
            }}
          >
            <ul className="flex items-center gap-1 xl:gap-3">
              {nav.map((item) => {
                const hasKids = item.children.length > 0
                const cards = item.style === 'cards'
                const many = item.children.length > 10
                return (
                  <li
                    key={item.label}
                    className={cn('group', cards ? 'static' : 'relative')}
                    onMouseEnter={() => {
                      setClosed(false)
                      setCardsOpen(cards && hasKids ? item.label : null)
                    }}
                    onFocus={() => setCardsOpen(cards && hasKids ? item.label : null)}
                    onBlur={(e) => {
                      if (cards && !e.currentTarget.contains(e.relatedTarget as Node | null)) setCardsOpen(null)
                    }}
                  >
                    <SmartLink
                      href={item.url || '#'}
                      className="inline-flex h-[80px] items-center gap-1 px-2 text-[15px] font-semibold text-ink-2 transition-colors hover:text-bronze-2 group-focus-within:text-bronze-2"
                    >
                      {item.label}
                      {hasKids ? <ChevronDown className="h-[15px] w-[15px] transition-transform group-hover:rotate-180" /> : null}
                    </SmartLink>
                    {hasKids && !cards ? (
                      <div
                        className={cn(
                          'absolute left-[-14px] top-full z-40 hidden pt-0',
                          !closed && 'group-hover:block group-focus-within:block',
                        )}
                      >
                        <ul
                          className={cn(
                            'grid border border-line bg-white p-2 shadow-[var(--shadow-menu)]',
                            many ? 'w-[620px] grid-cols-3' : 'min-w-[250px]',
                          )}
                        >
                          {item.children.map((c) => (
                            <li key={c.label}>
                              <SmartLink href={c.url || '#'} className="block whitespace-nowrap px-3 py-[9px] text-[15px] font-semibold text-ink-2 hover:bg-cream hover:text-bronze">
                                {c.label}
                              </SmartLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {hasKids && cards && cardsOpen === item.label ? (
                      <div className="absolute inset-x-0 top-full z-40">
                        <div className="border-t border-line bg-white shadow-[var(--shadow-menu)]">
                          <ul
                            className="u-wrap grid gap-5 py-7"
                            style={{ gridTemplateColumns: `repeat(${Math.min(item.children.length, 5)}, minmax(0, 1fr))` }}
                          >
                            {item.children.map((c) => (
                              <li key={c.label}>
                                <SmartLink href={c.url || '#'} className="group/u-card block">
                                  <span className="relative block aspect-[4/3] overflow-hidden bg-cream">
                                    {c.image ? (
                                      <Image
                                        src={c.image.url}
                                        alt={c.image.alt}
                                        fill
                                        sizes="240px"
                                        className="object-cover transition-transform duration-300 group-hover/u-card:scale-105"
                                      />
                                    ) : null}
                                  </span>
                                  <span className="mt-3 block font-display text-[22px] leading-[1.1] text-ink group-hover/u-card:text-bronze">{c.label}</span>
                                  <span className="u-lnk mt-1 text-[15px]">{viewAllLabel}</span>
                                </SmartLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-3 lg:gap-5">
            {phone ? (
              <a href={telHref(phone)} className="hidden items-center gap-1 whitespace-nowrap text-[17px] font-bold text-ink hover:text-bronze xl:inline-flex">
                <PhoneSolid className="h-[17px] w-[17px]" />
                {phone}
              </a>
            ) : null}
            {cta ? (
              <SmartLink href={cta.url} className="u-btn hidden whitespace-nowrap sm:inline-flex">
                {cta.label}
              </SmartLink>
            ) : null}
            <button
              type="button"
              aria-label={mobile ? 'Close menu' : 'Menu'}
              aria-expanded={mobile}
              aria-controls={menuId}
              onClick={() => setMobile((m) => !m)}
              className="flex h-[46px] w-[46px] items-center justify-center rounded-[8px] border border-line bg-white text-ink lg:hidden"
            >
              {mobile ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu: panel under the header bar */}
      <div
        id={menuId}
        hidden={!mobile}
        className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white pb-6 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.label} className="border-b border-[#f0eae1]">
                {item.children.length ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={mobileSub === item.label}
                      onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                      className="flex min-h-[52px] w-full items-center justify-between px-4 text-left font-semibold text-ink-2 hover:bg-cream sm:px-10"
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={cn('h-5 w-5 transition-transform', mobileSub === item.label && 'rotate-180')} />
                    </button>
                    {mobileSub === item.label ? (
                      <ul className="bg-cream py-2">
                        {item.url ? (
                          <li>
                            <SmartLink href={item.url} className="block px-7 py-2 text-[15px] font-semibold text-bronze sm:px-14">
                              {viewAllLabel} {item.label}
                            </SmartLink>
                          </li>
                        ) : null}
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <SmartLink href={c.url || '#'} className="block px-7 py-2 text-[15px] text-ink-2 hover:text-bronze sm:px-14">
                              {c.label}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <SmartLink href={item.url || '#'} className="flex min-h-[52px] items-center px-4 font-semibold text-ink-2 hover:bg-cream hover:text-bronze sm:px-10">
                    {item.label}
                  </SmartLink>
                )}
              </li>
            ))}
            {topLinks.map((l) => (
              <li key={l.label} className="border-b border-[#f0eae1]">
                <SmartLink href={l.url} className="flex min-h-[52px] items-center px-4 font-semibold text-ink-2 hover:bg-cream hover:text-bronze sm:px-10">
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 px-4 pt-5 sm:px-10">
          {phone ? (
            <a href={telHref(phone)} className="u-btn-out">
              <PhoneSolid className="h-4 w-4" />
              {phone}
            </a>
          ) : null}
          {mobilePrimary ? (
            <SmartLink href={mobilePrimary.url} className="u-btn">
              {mobilePrimary.label}
            </SmartLink>
          ) : null}
          {cta ? (
            <SmartLink href={cta.url} className="u-btn-out">
              {cta.label}
            </SmartLink>
          ) : null}
        </div>
      </div>
    </header>
  )
}
