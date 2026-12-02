import { type NextRequest, NextResponse } from 'next/server'

import { localiseUrl, resolveHref } from '@/lib/utils'

/**
 * One-hop redirects for non-canonical page URLs (next.config.ts sets skipTrailingSlashRedirect):
 *
 * - "/Gas-Fires/" → "/gas-fires": trailing slash removed and the path lower-cased together.
 * - If the normalised path is listed in Redirects (e.g. "/contact/" → "/contact" → "/contact-us"),
 *   go straight to the final URL instead of chaining two redirects.
 * - "/blog?category=news" → "/blog/category/news" (the blog hub is static; filters are paths).
 *
 * Canonical paths (lower case, no trailing slash) are not touched: the catch-all route looks
 * them up in Redirects itself, so nothing extra runs on normal page views.
 */
export async function proxy(request: NextRequest) {
  const url = request.nextUrl
  const { pathname } = url

  if (pathname.replace(/\/+$/, '').toLowerCase() === '/blog' && url.searchParams.has('category')) {
    const cat = url.searchParams.get('category')?.toLowerCase().replace(/[^a-z0-9-]/g, '')
    const dest = url.clone()
    dest.searchParams.delete('category')
    dest.searchParams.delete('page')
    dest.pathname = cat ? `/blog/category/${cat}` : '/blog'
    return NextResponse.redirect(dest, 308)
  }

  const trailing = pathname.length > 1 && pathname.endsWith('/')
  const upper = /[A-Z]/.test(pathname)
  if (!trailing && !upper) return NextResponse.next()

  const normal = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  // A new URL (not nextUrl.clone(), which keeps the request's trailing slash)
  const dest = new URL(`${normal}${url.search}`, url.origin)

  const listed = await lookupRedirect(request, normal)
  if (listed) {
    const target = new URL(listed, url.origin)
    // Keep the visitor's query string unless the redirect sets its own
    if (!target.search) target.search = url.search
    return NextResponse.redirect(target, 308)
  }
  return NextResponse.redirect(dest, 308)
}

/** Final destination of a path from the Redirects collection, or null (never throws). */
async function lookupRedirect(request: NextRequest, path: string): Promise<string | null> {
  try {
    const qs = new URLSearchParams({
      'where[or][0][from][equals]': path,
      'where[or][1][from][equals]': `${path}/`,
      depth: '1',
      limit: '1',
    })
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 2500)
    const res = await fetch(`${request.nextUrl.origin}/api/redirects?${qs}`, {
      headers: { cookie: request.headers.get('cookie') || '', accept: 'application/json' },
      signal: ctrl.signal,
      cache: 'no-store',
    })
    clearTimeout(timer)
    if (!res.ok) return null
    const data = (await res.json()) as { docs?: { to?: Parameters<typeof resolveHref>[0] }[] }
    const href = resolveHref(data.docs?.[0]?.to)
    return href ? localiseUrl(href) : null
  } catch (err) {
    console.error('[proxy] redirect lookup failed', (err as Error).message)
    return null
  }
}

export const config = {
  // Pages only: not Payload (admin, api), Next internals, preview routes or files with an extension
  matcher: ['/((?!api|admin|_next|next/|.*\\.[A-Za-z0-9]+$).*)'],
}
