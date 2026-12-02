'use client'

import Image from 'next/image'
import { useState } from 'react'

import { cn, mediaUrl } from '@/lib/utils'

type Img = { url: string; alt: string; width: number; height: number }

/** Main product image with clickable thumbnails. */
export function ProductGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0)
  const current = images[active]
  if (!current) return <div />
  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-white">
        <Image src={mediaUrl(current.url)} alt={current.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain p-4" />
      </div>
      {images.length > 1 ? (
        <div className="grid grid-cols-5 gap-2 md:gap-4 mt-2">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={cn('relative aspect-square overflow-hidden border-2 bg-white transition-colors', i === active ? 'border-bronze' : 'border-line hover:border-gold')}
              aria-label={`Show image ${i + 1}`}
            >
              <Image src={mediaUrl(img.url)} alt={img.alt} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
