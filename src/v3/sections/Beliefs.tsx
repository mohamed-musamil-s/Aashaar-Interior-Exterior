import { Fragment } from 'react'
import { belief, values } from '@/content/about'
import { visionMission } from '@/content/home'
import { RiseText } from '../motion/RiseText'
import { RuledGrid } from '../ui/RuledGrid'
import { Reveal } from '../ui/Reveal'

/** What the company stands for, in its own words, then its values in practice. */
export function Beliefs() {
  return (
    <section id="values" aria-labelledby="values-title" className="on-dark bg-ink py-14 text-mist sm:py-18 lg:py-24">
      <div className="wrap">
        <Reveal>
          <blockquote className="max-w-[62rem] text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] text-balance text-white sm:text-[2.5rem] lg:text-[3.25rem] lg:leading-[1.2]">
            {belief.map(([plain, marked], i) => (
              <Fragment key={i}>
                {plain} <span className="text-amber">{marked}</span>{' '}
              </Fragment>
            ))}
          </blockquote>
        </Reveal>
        <h2 id="values-title" className="text-h2 mt-14 mb-10 text-white lg:mt-20">
          <RiseText text="Our values, in practice" />
        </h2>
        <RuledGrid items={values} dark />
      </div>
    </section>
  )
}

export function VisionMission() {
  return (
    <section aria-label="Vision and mission" className="wrap grid gap-6 pb-14 sm:pb-18 md:grid-cols-2 lg:pb-24">
      {visionMission.map(({ title, phrases }, i) => (
        <Reveal key={title} delay={i * 0.1} className="border-t-2 border-amber bg-paper p-7 sm:p-10">
          <h2 className="text-h2 text-ink">{title}</h2>
          <p className="mt-4 text-lg leading-7 text-pretty sm:text-xl sm:leading-8">{phrases.join(' ')}</p>
        </Reveal>
      ))}
    </section>
  )
}
