'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { IChev, IMenu, IPhone } from './icons'
import { A } from './links'

type L = { label: string; url: string }
export type DNav = { label: string; url: string; right?: boolean; children: L[] }

/** A menu item: a plain link, or a link with a dropdown list. */
function Item({ n, className }: { n: DNav; className?: string }) {
  if (!n.children.length)
    return (
      <A className={className} href={n.url}>
        {n.label}
      </A>
    )
  return (
    <div className={className ? `dd ${className}` : 'dd'}>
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
  )
}

/**
 * The redesign header: logo and main menu on the left; on the right the items marked "right"
 * (the Showroom dropdown), the Contact link and the phone number; the phone menu button.
 */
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
          {nav
            .filter((n) => !n.right)
            .map((n) => (
              <Item key={n.label} n={n} />
            ))}
        </nav>
        <div className="hd-act">
          {phone ? (
            <a className="hd-call" href={tel} aria-label={`Call ${phone}`}>
              <IPhone />
              <span className="hd-num">{phone}</span>
            </a>
          ) : null}
          {nav
            .filter((n) => n.right)
            .map((n) => (
              <Item key={n.label} n={n} className="hd-showroom hide-sm" />
            ))}
          {cta ? (
            <A className="hd-contact hide-sm" href={cta.url}>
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
