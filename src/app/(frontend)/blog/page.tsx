import type { Metadata } from 'next'

import { BlogHub } from '@/components/design/BlogHub'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  return buildMetadata(
    { title: settings.blog?.metaTitle, description: settings.blog?.metaDescription },
    settings.blog?.heading || 'Blog',
    '/blog',
  )
}

export default function BlogIndex() {
  return <BlogHub />
}
