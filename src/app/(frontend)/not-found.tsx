import Link from 'next/link'

import { SiteShell } from '@/components/SiteShell'
import { getGlobals } from '@/lib/payload'

export default async function NotFound() {
  const { settings } = await getGlobals()
  return (
    <SiteShell>
      <section className="bg-cream py-20 md:py-32">
        <div className="u-wrap">
          <div className="u-card mx-auto max-w-[760px] px-6 py-12 text-center md:px-14 md:py-16">
            <p className="mb-4 font-display text-[88px] leading-none text-gold md:text-[120px]">404</p>
            <h1 className="u-t-h2 mb-5">{settings.notFound?.heading || 'Page not found'}</h1>
            {settings.notFound?.text ? <p className="mx-auto mb-8 max-w-xl text-[16px] text-body">{settings.notFound.text}</p> : null}
            <Link href="/" className="u-btn">
              {settings.notFound?.buttonLabel || 'Back to home'}
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
