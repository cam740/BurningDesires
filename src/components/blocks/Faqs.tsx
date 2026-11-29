'use client'

import { useState } from 'react'

import { Minus, Plus } from '@/components/Icons'
import { RichText } from '@/components/RichText'
import type { FaqsBlock } from '@/payload-types'

export function FaqList({ questions }: { questions: NonNullable<FaqsBlock['questions']> }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="space-y-2 md:space-y-4">
      {questions.map((q, i) => (
        <div key={q.id || i} className="pb-2 md:pb-4">
          <button type="button" onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between text-left py-3 md:py-4" aria-expanded={open === i}>
            <span className="text-[15px] md:text-[25px] font-medium font-sans text-black pr-8">{q.question}</span>
            <span className="flex-shrink-0 text-black">{open === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}</span>
          </button>
          {open === i ? (
            <div className="px-4 pt-2">
              <RichText data={q.answer} className="rt !text-[15px] !leading-relaxed" />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
