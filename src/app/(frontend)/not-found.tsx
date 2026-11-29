import Link from 'next/link'

import { SiteShell } from '@/components/SiteShell'
import { getGlobals } from '@/lib/payload'

export default async function NotFound() {
  const { settings } = await getGlobals()
  return (
    <SiteShell>
      <section className="flex items-center justify-center bg-[#F9F5F1] py-20 md:py-32">
        <div className="container-custom text-center">
          <p className="mb-4 font-serif text-[80px] md:text-[120px] leading-none text-beige">404</p>
          <h1 className="text-[32px] md:text-[50px] font-serif font-medium uppercase text-black mb-4">{settings.notFound?.heading || 'Page not found'}</h1>
          {settings.notFound?.text ? <p className="font-sans text-[15px] text-[#808080] max-w-xl mx-auto mb-8">{settings.notFound.text}</p> : null}
          <Link href="/" className="inline-block px-8 py-2 bg-black text-white font-serif font-bold uppercase text-sm hover:bg-gray-800">
            {settings.notFound?.buttonLabel || 'Back to home'}
          </Link>
        </div>
      </section>
    </SiteShell>
  )
}
