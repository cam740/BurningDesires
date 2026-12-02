'use client'

import { useId, useState } from 'react'

import { ChevronDown } from '@/components/Icons'
import { RichText } from '@/components/RichText'
import type { FaqsBlock } from '@/payload-types'
import { cn } from '@/lib/utils'

/** Accordion from the redesign: bold question rows with a chevron, one open at a time. */
export function FaqList({ questions }: { questions: NonNullable<FaqsBlock['questions']> }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  return (
    <div className="divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
      {questions.map((q, i) => {
        const isOpen = open === i
        return (
          <div key={q.id || i}>
            <button
              type="button"
              id={`${id}-q${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-5 px-1 py-4 text-left text-[16px] font-bold leading-[1.5] text-ink transition-colors hover:text-bronze md:px-5 md:text-[17px]"
              aria-expanded={isOpen}
              aria-controls={`${id}-a${i}`}
            >
              <span>{q.question}</span>
              <ChevronDown className={cn('h-5 w-5 flex-none transition-transform duration-200', isOpen && 'rotate-180')} />
            </button>
            {isOpen ? (
              <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} className="px-1 pb-5 md:px-5">
                <RichText data={q.answer} className="rt" />
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
