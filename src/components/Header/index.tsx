import type { Media } from '@/payload-types'
import { getGlobals } from '@/lib/payload'
import { mediaUrl } from '@/lib/utils'

import { HeaderClient, type NavItem } from './HeaderClient'

export async function Header({ transparent }: { transparent: boolean }) {
  const { header, settings } = await getGlobals()
  const logo = settings.logo as Media | null | undefined
  const logoLight = settings.logoLight as Media | null | undefined
  const nav: NavItem[] = (header.navItems || []).map((n) => ({
    label: n.label,
    url: n.url || null,
    style: n.style || 'list',
    children: (n.children || []).map((c) => {
      const img = c.image as Media | null | undefined
      return { label: c.label, url: c.url || null, image: img?.url ? { url: mediaUrl(img.url), alt: img.alt || c.label } : null }
    }),
  }))
  return (
    <HeaderClient
      transparent={transparent}
      logo={logo?.url ? mediaUrl(logo.url) : '/theme/logo-scrolled.svg'}
      logoLight={logoLight?.url ? mediaUrl(logoLight.url) : '/theme/logo.svg'}
      siteName={settings.siteName || 'Burning Desires'}
      topLinks={(header.topLinks || []).map((l) => ({ label: l.label, url: l.url || '#' }))}
      nav={nav}
      cta={header.ctaUrl ? { label: header.ctaLabel || '', url: header.ctaUrl } : null}
      mobilePrimary={header.mobilePrimaryUrl ? { label: header.mobilePrimaryLabel || '', url: header.mobilePrimaryUrl } : null}
      viewAllLabel={header.viewAllLabel || 'View all'}
    />
  )
}
