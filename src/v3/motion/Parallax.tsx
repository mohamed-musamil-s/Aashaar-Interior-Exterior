'use client'

import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { useStill } from './use-still'

/**
 * Photo that drifts inside its frame while the page scrolls. The photo is made taller than the
 * frame by `depth` (a share of the frame's height) at each end, so no edge ever shows.
 * The parent must be positioned and clip its overflow.
 */
export function ParallaxPhoto({ children, depth = 0.12 }: { children: ReactNode; depth?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const limit = (depth / (1 + 2 * depth)) * 100
  const y = useTransform(scrollYProgress, [0, 1], [`-${limit}%`, `${limit}%`])
  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div
        className="absolute inset-x-0 will-change-transform"
        style={still ? { top: 0, bottom: 0 } : { y, top: `${-depth * 100}%`, bottom: `${-depth * 100}%` }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/** Moves a block by `distance` px across the screen, for layers at different depths. Desktop only. */
export function Drift({ children, distance, className }: { children: ReactNode; distance: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const y = useTransform(smooth, [0, 1], [distance, -distance])
  return (
    <div ref={ref} className={className}>
      <motion.div className="max-lg:transform-none!" style={still ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  )
}
