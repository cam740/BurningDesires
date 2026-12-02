'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { IChev, IMenu, IPhone } from './icons'
import { A } from './links'

type L = { label: string; url: string }
export type DNav = { label: string; url: string; children: L[] }

/** The redesign header: logo, menu with dropdowns, phone, "Request a price" and the phone menu. */
export function DesignHeader({
  logo,
  siteName,
  nav,
  phone,
  tel,
  cta,
  mobileNav,
  mobileCta,
}: {
  logo: string
  siteName: string
  nav: DNav[]
  phone: string | null
  tel: string
  cta: L | null
  mobileNav: L[]
  mobileCta: L | null
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  // Close the phone menu after navigation (adjusting state during render, not in an effect)
  const [path, setPath] = useState(pathname)
  if (path !== pathname) {
    setPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    const set = () => setScrolled(window.scrollY > 20)
    set()
    window.addEventListener('scroll', set, { passive: true })
    return () => window.removeEventListener('scroll', set)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <header className={scrolled ? 'hd scrolled' : 'hd'}>
      <div className="wrap hd-in">
        <Link className="hd-logo" href="/" aria-label={`${siteName} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={siteName} style={{ width: 148, height: 52.17 }} />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((n) =>
            n.children.length ? (
              <div className="dd" key={n.label}>
                <A href={n.url}>
                  {n.label}
                  <IChev className="ico chev" />
                </A>
                <div className="ddm">
                  <div className="ddm-in">
                    {n.children.map((c) => (
                      <A key={c.label + c.url} href={c.url}>
                        {c.label}
                      </A>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <A key={n.label} href={n.url}>
                {n.label}
              </A>
            ),
          )}
        </nav>
        <div className="hd-act">
          {phone ? (
            <a className="hd-call" href={tel}>
              <IPhone />
              {phone}
            </a>
          ) : null}
          {cta ? (
            <A className="btn hide-sm" href={cta.url}>
              {cta.label}
            </A>
          ) : null}
          <button className="burger" type="button" aria-label="Menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
            <IMenu />
          </button>
        </div>
      </div>
      {open ? (
        <nav className="mnav" id="mnav" aria-label="Mobile">
          {mobileNav.map((l) => (
            <A key={l.label + l.url} href={l.url}>
              {l.label}
            </A>
          ))}
          {mobileCta ? (
            <div style={{ padding: '16px clamp(16px,4vw,40px) 0' }}>
              <A className="btn" href={mobileCta.url} style={{ width: '100%' }}>
                {mobileCta.label}
              </A>
            </div>
          ) : null}
        </nav>
      ) : null}
    </header>
  )
}
