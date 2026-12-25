'use client'

import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Fragment, useRef } from 'react'
import { services } from '../services'
import { useStill } from './use-still'

/** The service names in large type, pulled sideways by the scroll. Decorative: the Services section lists them. */
export function ServiceBand() {
  const ref = useRef<HTMLDivElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 })
  const x = useTransform(smooth, [0, 1], ['0%', '-38%'])
  return (
    <div ref={ref} aria-hidden className="overflow-hidden bg-white py-9 sm:py-12 lg:py-14">
      <motion.p
        style={still ? undefined : { x }}
        className="flex w-max items-center gap-6 pl-5 text-[2.25rem] leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-ink sm:gap-10 sm:text-[3.5rem] lg:gap-12 lg:text-[5rem]"
      >
        {services.map(({ name }) => (
          <Fragment key={name}>
            <span>{name}</span>
            <span className="h-[0.9em] w-0.5 rotate-[20deg] bg-amber" />
          </Fragment>
        ))}
      </motion.p>
    </div>
  )
}
