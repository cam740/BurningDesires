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
      <div className="relative w-full aspect-[4/3] bg-[#f9f9f9] rounded overflow-hidden">
        <Image src={mediaUrl(current.url)} alt={current.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
      </div>
      {images.length > 1 ? (
        <div className="grid grid-cols-5 gap-2 md:gap-4 mt-2">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => setActive(i)}
              className={cn('relative aspect-square rounded border-2 transition-all overflow-hidden bg-[#f9f9f9]', i === active ? 'border-black' : 'border-transparent hover:border-gray-300')}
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
