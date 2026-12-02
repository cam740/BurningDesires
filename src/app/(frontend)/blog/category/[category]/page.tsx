import type { Metadata } from 'next'

import { BlogHub, blogCategories } from '@/components/design/BlogHub'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals } from '@/lib/payload'

export const revalidate = 3600
export const dynamicParams = true

type Args = { params: Promise<{ category: string }> }

export async function generateStaticParams() {
  try {
    return (await blogCategories()).map((c) => ({ category: c.slug! }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { category } = await params
  const { settings } = await getGlobals()
  const cat = (await blogCategories()).find((c) => c.slug === category)
  const heading = settings.blog?.heading || 'Blog'
  return buildMetadata(
    { title: cat ? `${cat.title} | ${heading} | Burning Desires` : undefined, description: settings.blog?.metaDescription },
    heading,
    `/blog/category/${category}`,
  )
}

export default async function BlogCategoryPage({ params }: Args) {
  const { category } = await params
  return <BlogHub category={category} />
}
