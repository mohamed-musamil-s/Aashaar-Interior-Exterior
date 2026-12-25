'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { aboutStory } from '@/content/home'
import { promises } from '@/content/about'
import { to } from '@/lib/routes'
import { RiseText } from '../motion/RiseText'
import { service } from '../services'
import { Pic } from '../ui/Pic'
import { PhotoReveal, Reveal } from '../ui/Reveal'

const [start, , today] = aboutStory
const [warranty] = promises
const listed = (['Painting Service', 'Wood Polishing', 'Water Proofing', 'Wallpaper'] as const).map(service)

/** Who the company is, in its own words, with a way into its four trades. */
export function Approach() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="wrap grid items-center gap-10 pb-14 sm:pb-18 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pb-24 xl:grid-cols-[1fr_1fr_0.6fr]"
    >
      <div className="relative">
        <motion.span
          aria-hidden
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '0px 0px -25% 0px' }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[12%] -left-4 z-10 hidden h-[60%] w-2 origin-top bg-amber lg:block"
        />
        <PhotoReveal className="h-80 bg-paper sm:h-[30rem]">
          <Pic name="green-room" alt="Hall painted green and cream by Aashaar" sizes="(min-width: 1024px) 60vw, 130vw" />
        </PhotoReveal>
      </div>

      <Reveal className="flex flex-col items-start gap-6">
        <p className="eyebrow">About Aashaar</p>
        <h2 id="about-title" className="text-h2 text-balance text-ink">
          <RiseText text="Painters first, now complete interiors" />
        </h2>
        {[...start.text, ...today.text].map((text) => (
          <p key={text} className="leading-[1.625rem] text-pretty">
            {text}
          </p>
        ))}
        <p className="flex w-full items-center gap-5 border-t-2 border-amber pt-6">
          <span className="numeral shrink-0 text-[2.75rem]! leading-none!">1</span>
          <span>
            <span className="block text-xl leading-7 font-semibold text-ink">year of service warranty</span>
            <span className="mt-0.5 block text-[0.9375rem] leading-6">{warranty[1]}</span>
          </span>
        </p>
        <Link
          href={to('/about')}
          className="py-1 font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:text-blue"
        >
          More about us
        </Link>
      </Reveal>

      <nav aria-label="Main services" className="lg:col-span-2 xl:col-span-1 xl:border-l xl:border-line xl:pl-8">
        <ul className="grid sm:grid-cols-2 sm:gap-x-10 xl:grid-cols-1">
          {listed.map((s, i) => (
            <Reveal as="li" from="right" key={s.slug} delay={i * 0.08} className="border-b border-line">
              <Link
                href={s.href}
                className="group flex items-center justify-between gap-4 py-5 text-lg leading-7 font-medium text-ink transition-colors hover:text-blue"
              >
                {s.name}
                <span
                  aria-hidden
                  className="text-blue transition-transform duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </nav>
    </section>
  )
}
