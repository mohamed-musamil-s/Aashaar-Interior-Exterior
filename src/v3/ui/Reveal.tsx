'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { ParallaxPhoto } from '../motion/Parallax'

const EASE = [0.22, 1, 0.36, 1] as const
const offsets = { up: { y: 32 }, left: { x: -32 }, right: { x: 32 } }

/** Slides content into place once. Reduced motion: no movement (MotionConfig in layout/Providers.tsx). */
export function Reveal({
  children,
  delay = 0,
  from = 'up',
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  from?: keyof typeof offsets
  className?: string
  as?: 'div' | 'li'
}) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, ...offsets[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

const clip = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1, ease: EASE } },
}
const zoom = { hidden: { scale: 1.12 }, shown: { scale: 1, transition: { duration: 1.4, ease: EASE } } }

/** A photo that is uncovered from the top while it settles from a slight zoom, then drifts as the page scrolls. */
export function PhotoReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    // The outer box is never clipped, so it can always be seen scrolling into view.
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div variants={clip} className="size-full">
        <motion.div variants={zoom} className="size-full">
          <ParallaxPhoto>{children}</ParallaxPhoto>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
