'use client'

import { motion } from 'motion/react'
import { yearsOfExperience } from '@/content/site'
import { to } from '@/lib/routes'
import { quote } from '../links'
import { HeroStage } from '../motion/hero/HeroStage'
import { RiseText } from '../motion/RiseText'
import { ButtonLink } from '../ui/Button'
import { Rule } from '../ui/Heading'

const enter = (delay: number, y = 28) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
})

const facts = [
  ['200+', 'Projects'],
  [String(yearsOfExperience), 'Years of experience'],
  ['1-year', 'Service warranty'],
]
const Facts = ({ className }: { className: string }) => (
  <motion.dl
    {...enter(0.75)}
    className={`mt-2 flex max-w-[32rem] items-start gap-5 border-line pt-5 sm:gap-7 lg:border-t ${className}`}
  >
    {facts.map(([value, label]) => (
      <div key={label} className="flex flex-col-reverse border-l border-line pl-5 first:border-l-0 first:pl-0 sm:pl-7">
        <dt className="text-[0.9375rem] leading-5">{label}</dt>
        <dd className="numeral">{value}</dd>
      </div>
    ))}
  </motion.dl>
)

/** Fills the first screen on desktop: words on the left, the room running off the right edge. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid gap-10 pt-8 sm:pt-12 lg:h-[calc(100svh-var(--header-h)-var(--offer-h))] lg:max-h-[62rem] lg:min-h-[38rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-14 lg:pt-5 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
    >
      <div className="wrap flex flex-col justify-center gap-6 lg:mx-0 lg:max-w-none lg:pr-0 lg:pb-6 lg:pl-[max(4rem,calc(50vw-36rem))]">
        <motion.div {...enter(0, 0)} className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Rule />
          <p className="eyebrow">Painting, Interior and Exterior | Coimbatore</p>
        </motion.div>
        <h1
          id="hero-title"
          className="text-h1 text-balance text-ink lg:max-xl:text-[2.75rem] lg:max-xl:leading-[3.25rem] xl:text-[4rem] xl:leading-[4.375rem]"
        >
          <RiseText text="Your Home, Painted with Precision" paint="with Precision" delay={120} onLoad />
        </h1>
        <motion.p {...enter(0.45)} className="text-lead max-w-[27.5rem] text-pretty">
          Top-tier painting and interior services, marked by impeccable quality and a seamless follow-up from first visit to
          finished room.
        </motion.p>
        <motion.div {...enter(0.58)} className="flex flex-wrap gap-3 lg:max-xl:[&>a]:px-5">
          <ButtonLink href={quote()} arrow="↗">
            Start Your Project
          </ButtonLink>
          <ButtonLink href={to('/services')} look="outline">
            Explore Services
          </ButtonLink>
        </motion.div>
        <Facts className="max-xl:hidden xl:[@media(height<46rem)]:hidden" />
      </div>
      <div className="max-lg:px-5 max-lg:sm:px-10 lg:min-h-0">
        <HeroStage />
        <Facts className="pt-6 lg:hidden" />
      </div>
    </section>
  )
}
