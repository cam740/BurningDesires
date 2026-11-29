'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { SmartLink } from '@/components/CMSLink'
import { Chevron, Close, Menu } from '@/components/Icons'
import { cn } from '@/lib/utils'

type SimpleLink = { label: string; url: string }
export type NavItem = {
  label: string
  url: string | null
  style: string
  children: { label: string; url: string | null; image: { url: string; alt: string } | null }[]
}

type Props = {
  transparent: boolean
  logo: string
  logoLight: string
  siteName: string
  topLinks: SimpleLink[]
  nav: NavItem[]
  cta: SimpleLink | null
  mobilePrimary: SimpleLink | null
  viewAllLabel: string
}

export function HeaderClient({ transparent, logo, logoLight, siteName, topLinks, nav, cta, mobilePrimary, viewAllLabel }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSub, setMobileSub] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(null)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
  }, [mobile])

  const light = transparent && !scrolled && !open
  const cardsMenu = nav.find((n) => n.style === 'cards' && n.label === open)

  return (
    <header
      className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', !light && 'bg-white')}
      onMouseLeave={() => setOpen(null)}
    >
      <div className={cn('hidden md:flex h-[40px] items-center transition-colors duration-300', light ? 'text-white' : 'bg-beige text-black')}>
        <div className="container-custom flex w-full items-center gap-6">
          <div className="flex min-w-0 flex-1 items-center gap-2" />
          <nav className="hidden md:flex shrink-0 items-center gap-6">
            {topLinks.map((l) => (
              <SmartLink
                key={l.url + l.label}
                href={l.url}
                className={cn('font-serif text-[12px] leading-[22px] font-medium uppercase transition-colors', light ? 'text-white hover:text-beige' : 'text-black hover:text-white')}
              >
                {l.label}
              </SmartLink>
            ))}
          </nav>
        </div>
      </div>
      <div className={cn('hidden md:block h-px transition-colors duration-300', light ? 'bg-white/15' : 'bg-black/15')} />
      <div className={cn('relative', !light && 'border-b border-[#E6E6E6]')}>
        <div className="relative px-4 md:px-6 md:container-custom md:mx-auto flex items-center justify-between py-4 md:py-3">
          <Link href="/" className="relative z-[80] flex items-center h-full flex-shrink-0" aria-label={siteName}>
            <span className="relative block h-[42px] w-[112px] md:h-[70px] md:w-[186px] transition-all duration-300">
              <Image src={light ? logoLight : logo} alt={`${siteName} logo`} fill priority sizes="186px" className="object-contain object-left" unoptimized />
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-[30px] xl:gap-[40px]">
            {nav.map((item) => (
              <div key={item.label} className="relative z-[60]" onMouseEnter={() => setOpen(item.children.length ? item.label : null)}>
                <SmartLink
                  href={item.url || '#'}
                  className={cn(
                    'relative z-[70] flex items-center font-serif text-[16px] leading-[24px] font-medium uppercase transition-colors cursor-pointer',
                    light ? 'text-white hover:text-beige' : 'text-black hover:text-beige',
                  )}
                >
                  {item.label}
                  {item.children.length ? <Chevron className="w-[8px] h-[9px] ml-[7px]" /> : null}
                </SmartLink>
                {item.style !== 'cards' && item.children.length ? (
                  <div
                    className={cn(
                      'absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white border border-gray-200 py-6 px-8 w-[400px] rounded shadow-xl z-50 transition-opacity duration-200',
                      open === item.label ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none',
                    )}
                  >
                    <div className="absolute top-0 left-0 right-0 h-8 -translate-y-full" />
                    <div className="grid grid-cols-2 gap-8">
                      {[0, 1].map((col) => {
                        const half = Math.ceil(item.children.length / 2)
                        const list = item.children.slice(col * half, (col + 1) * half)
                        return (
                          <ul key={col} className="space-y-3">
                            {list.map((c) => (
                              <li key={c.label}>
                                <SmartLink href={c.url || '#'} className="text-black hover:text-beige transition-colors uppercase text-[14px] font-serif font-semibold">
                                  {c.label}
                                </SmartLink>
                              </li>
                            ))}
                          </ul>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <div
            className={cn(
              'absolute top-full left-0 right-0 z-50 pt-2 transition-opacity duration-200',
              cardsMenu ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none',
            )}
          >
            <div className="px-6 md:container-custom md:mx-auto">
              <div className="bg-white shadow-xl rounded py-6 px-6 md:px-10">
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${Math.min(cardsMenu?.children.length || 4, 5)}, minmax(0, 1fr))` }}>
                  {cardsMenu?.children.map((c) => (
                    <SmartLink key={c.label} href={c.url || '#'} className="group relative block w-full h-[300px] overflow-hidden rounded">
                      {c.image ? (
                        <Image src={c.image.url} alt={c.image.alt} fill sizes="300px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                      ) : null}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                      <div className="absolute inset-0 flex flex-col justify-end items-center p-6 text-center pb-8">
                        <h4 className="text-white font-serif font-medium uppercase text-xl mb-4">{c.label}</h4>
                        <span className="inline-block px-6 py-2 border-2 border-white text-white font-serif font-bold uppercase text-xs group-hover:bg-white group-hover:text-black transition-all">
                          {viewAllLabel}
                        </span>
                      </div>
                    </SmartLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-[80] flex items-center gap-4 flex-shrink-0">
            {cta ? (
              <SmartLink
                href={cta.url}
                className={cn(
                  'inline-block px-3 py-2 md:px-6 md:py-2.5 border-2 font-serif font-bold text-[11px] md:text-[14px] leading-[18px] md:leading-[20px] uppercase transition-colors whitespace-nowrap',
                  light ? 'border-white text-white hover:bg-white hover:text-black' : 'border-black text-black hover:bg-black hover:text-white',
                )}
              >
                {cta.label}
              </SmartLink>
            ) : null}
            <button type="button" aria-label="Menu" onClick={() => setMobile(true)} className={cn('lg:hidden transition-colors p-2', light ? 'text-white' : 'text-black')}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn('lg:hidden fixed top-0 right-0 h-full w-full z-[100] transition-transform duration-300', mobile ? 'translate-x-0' : 'translate-x-full')}>
        <div className="absolute top-0 right-0 h-full w-full bg-white shadow-xl overflow-y-auto">
          <div className="flex flex-col min-h-full">
            <div className="flex justify-end p-6">
              <button type="button" aria-label="Close menu" onClick={() => setMobile(false)} className="text-black hover:text-beige transition-colors">
                <Close className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex-1 px-6">
              {nav.map((item) => (
                <div key={item.label}>
                  {item.children.length ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                        className="w-full flex items-center justify-between py-4 font-serif text-base uppercase text-black hover:text-beige transition-colors border-b border-gray-200 font-semibold"
                      >
                        <span>{item.label}</span>
                        <Chevron className={cn('w-4 h-4 transition-transform', mobileSub === item.label && 'rotate-180')} />
                      </button>
                      {mobileSub === item.label ? (
                        <ul className="py-2 pl-4 border-b border-gray-200">
                          {item.url ? (
                            <li>
                              <SmartLink href={item.url} className="block py-2 font-serif uppercase text-sm text-black">
                                {viewAllLabel} {item.label}
                              </SmartLink>
                            </li>
                          ) : null}
                          {item.children.map((c) => (
                            <li key={c.label}>
                              <SmartLink href={c.url || '#'} className="block py-2 font-serif uppercase text-sm text-black hover:text-beige">
                                {c.label}
                              </SmartLink>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </>
                  ) : (
                    <SmartLink
                      href={item.url || '#'}
                      className="flex items-center justify-between py-4 font-serif text-base uppercase text-black hover:text-beige transition-colors border-b border-gray-200 font-semibold"
                    >
                      <span>{item.label}</span>
                    </SmartLink>
                  )}
                </div>
              ))}
              {topLinks.map((l) => (
                <SmartLink
                  key={l.label}
                  href={l.url}
                  className="flex items-center justify-between py-4 font-serif text-base uppercase text-black hover:text-beige transition-colors border-b border-gray-200 font-semibold"
                >
                  <span>{l.label}</span>
                </SmartLink>
              ))}
            </nav>
            {mobilePrimary ? (
              <div className="p-6 border-t border-gray-200">
                <SmartLink href={mobilePrimary.url} className="block w-full px-6 py-3 bg-beige text-white text-center font-serif font-bold text-sm uppercase transition-colors hover:bg-beige-300">
                  {mobilePrimary.label}
                </SmartLink>
              </div>
            ) : null}
            {cta ? (
              <div className="px-6 pb-6">
                <SmartLink href={cta.url} className="block w-full px-6 py-3 border-2 border-black text-black text-center font-serif font-bold text-sm uppercase transition-colors hover:bg-black hover:text-white">
                  {cta.label}
                </SmartLink>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}
