import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlogHub } from '@/components/design/BlogHub'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals } from '@/lib/payload'

export const revalidate = 3600
export const dynamicParams = true

type Args = { params: Promise<{ n: string }> }

export function generateStaticParams() {
  return []
}

const pageOf = (n: string) => (/^\d+$/.test(n) ? Number(n) : 0)

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { n } = await params
  const { settings } = await getGlobals()
  const heading = settings.blog?.heading || 'Blog'
  return buildMetadata(
    { title: `${heading} – page ${pageOf(n)} | Burning Desires`, description: settings.blog?.metaDescription },
    heading,
    `/blog/page/${pageOf(n)}`,
  )
}

export default async function BlogPage({ params }: Args) {
  const { n } = await params
  const page = pageOf(n)
  if (page < 2) notFound()
  return <BlogHub page={page} />
}
