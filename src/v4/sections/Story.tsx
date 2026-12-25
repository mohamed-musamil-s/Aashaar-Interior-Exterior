'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { story } from '@/content/about'
import { aboutStory } from '@/content/home'
import { Heading } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { PhotoReveal, Reveal } from '../ui/Reveal'

/** The company's story in three chapters, along an amber line that is drawn by scrolling. */
export function Story() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 70%'] })
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <section aria-labelledby="story-title" className="wrap py-14 sm:py-18 lg:py-24">
      <Heading id="story-title" label="Our story">
        From house painting to complete interiors
      </Heading>
      <ol ref={list} className="relative mt-10 grid gap-12 pl-7 sm:pl-12 lg:mt-14 lg:gap-20">
        <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-line">
          <motion.span className="block size-full origin-top bg-amber" style={{ scaleY: drawn }} />
        </span>
        {story.map(({ when, text }, i) => (
          <li key={when} className="grid items-center gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <h3 className="numeral">{when}</h3>
              {text.map((p) => (
                <p key={p} className="mt-3 max-w-[34rem] text-[1.0625rem] leading-7 text-pretty">
                  {p}
                </p>
              ))}
            </Reveal>
            <PhotoReveal className={`aspect-[16/9] bg-paper ${i % 2 ? 'lg:order-first' : ''}`}>
              <Pic name={aboutStory[i].img} alt={aboutStory[i].alt} sizes="(min-width: 1024px) 60vw, 125vw" />
            </PhotoReveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
