import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { LayoutDoc } from '@/components/LayoutDoc'
import { faqJsonLd, faqsFromLayout } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/metadata'
import { getPageByPath } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageByPath('/')
  return buildMetadata(page?.meta, page?.title || 'Home', '/')
}

export default async function HomePage() {
  const page = await getPageByPath('/')
  if (!page) notFound()
  return (
    <>
      <LayoutDoc doc={page} crumbs={[]} />
      <JsonLd data={faqJsonLd(faqsFromLayout(page.layout))} />
    </>
  )
}
