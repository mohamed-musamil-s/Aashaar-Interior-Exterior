'use client'

import { motion } from 'motion/react'
import { Reveal } from './Reveal'

/** Points under an amber rule that draws itself. Four or eight points make rows of four, anything else rows of three. */
export function RuledGrid({
  items,
  dark = false,
}: {
  items: readonly (readonly [title: string, text: string, ...unknown[]])[]
  dark?: boolean
}) {
  const columns = items.length % 4 ? 3 : 4
  return (
    <ul className={`grid gap-x-12 gap-y-10 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4 lg:gap-x-8'}`}>
      {items.map(([title, text], i) => (
        <li key={title} className="relative pt-[1.375rem]">
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 1, delay: (i % columns) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 h-0.5 origin-left bg-amber"
          />
          <Reveal delay={0.15 + (i % columns) * 0.12}>
            <h3 className={`text-xl leading-7 font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{title}</h3>
            <p className={`mt-2 text-[0.9375rem] leading-6 text-pretty ${dark ? 'text-mist' : ''}`}>{text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
