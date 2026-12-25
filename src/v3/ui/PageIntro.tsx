'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { RiseText } from '../motion/RiseText'
import { Rule } from './Heading'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

/** The top of every inside page: label, title, introduction and buttons, with facts in a card beside them. */
export function PageIntro({
  label,
  title,
  paint,
  text,
  facts,
  factsLabel = 'At a glance',
  children,
}: {
  label: string
  title: string
  /** The words of the title that are painted blue */
  paint?: string
  text: string
  facts?: readonly (readonly [label: string, value: string])[]
  factsLabel?: string
  children?: ReactNode
}) {
  return (
    <section
      aria-labelledby="page-title"
      className={`wrap grid gap-10 pt-12 pb-14 lg:items-end lg:gap-16 lg:pt-18 lg:pb-16 ${facts ? 'lg:grid-cols-[1.3fr_1fr]' : ''}`}
    >
      <motion.div {...enter(0)}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Rule />
          <p className="text-sm leading-5 font-medium tracking-[0.06em] uppercase">{label}</p>
        </div>
        <h1
          id="page-title"
          className="mt-6 max-w-[56rem] text-4xl leading-11 font-bold tracking-[-0.025em] text-balance text-ink sm:text-[2.875rem] sm:leading-[3.25rem] lg:text-[3.75rem] lg:leading-[4.125rem]"
        >
          <RiseText text={title} paint={paint} onLoad />
        </h1>
        <p className="mt-6 max-w-[42rem] text-lg leading-[1.8125rem] text-pretty">{text}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">{children}</div>}
      </motion.div>
      {facts && (
        <motion.dl
          {...enter(0.12)}
          aria-label={factsLabel}
          className="divide-y divide-line border-t-2 border-amber bg-(--card,var(--color-paper))"
        >
          {facts.map(([name, value]) => (
            <div key={name} className="px-6 py-[1.125rem]">
              <dt className="text-xs leading-4 font-semibold tracking-[0.08em] uppercase">{name}</dt>
              <dd className="mt-1 text-[1.0625rem] leading-6 font-medium text-ink">{value}</dd>
            </div>
          ))}
        </motion.dl>
      )}
    </section>
  )
}
