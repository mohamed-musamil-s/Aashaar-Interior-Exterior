'use client'

import { animate, scroll } from 'motion'
import { useEffect, useRef } from 'react'
import { Logo } from '@/components/brand/Logo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { story } from '@/content/about'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'

const part = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)))

/** The company's first name is painted over and the new one takes its place, in step with the story beside it. */
export function SignStory() {
  const board = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = board.current!
    const steps = [...list.current!.children] as HTMLElement[]
    let progress = prefersStill() ? 1 : 0
    let running: ReturnType<typeof animate> | undefined

    const draw = (value: number) => {
      const coat = part(value, 0.2, 0.46)
      el.style.setProperty('--coat', String(coat))
      el.style.setProperty('--logo', String(part(value, 0.46, 0.68)))
      el.toggleAttribute('data-rolling', coat > 0 && coat < 1)
      el.toggleAttribute('data-lit', value > 0.74)
    }
    const mark = () => {
      const middle = innerHeight * 0.62
      const now = steps.findLastIndex((step) => step.getBoundingClientRect().top < middle)
      steps.forEach((step, i) => step.toggleAttribute('data-now', i === Math.max(0, now)))
    }
    draw(progress)
    if (prefersStill()) return
    mark()
    const stop = scroll(
      (value: number) => {
        running?.stop()
        progress = value
        draw(value)
        mark()
      },
      { target: list.current!, offset: ['start 62%', 'end 70%'] },
    )
    // Anyone who stays sees the sign being repainted from the start, up to where they are
    const leave = onDwell(el, (time) => {
      if (time % 2) return
      running?.stop()
      running = animate(0, Math.max(progress, 0.8), { duration: 3.4, ease: 'linear', onUpdate: draw })
      running.then(() => progress < 0.8 && (running = animate(0.8, progress, { duration: 0.8, delay: 0.7, onUpdate: draw })))
    })
    return () => {
      stop()
      leave()
      running?.stop()
    }
  }, [])

  return (
    <section className="au-story" id="story">
      <div className="wrap au-story-in">
        <div className="au-story-head">
          <SectionTag n={3}>Our Story</SectionTag>
          <RiseHeading before="How Quest Home Solutions became" strong="Aashaar" />
        </div>
        <div className="au-sign" ref={board} data-scene aria-hidden="true">
          <b className="au-lamp" />
          <b className="au-lamp" />
          <div className="au-board">
            <p>
              Quest <span>Home Solutions</span>
            </p>
            <div className="au-coat">
              <Logo id="sign" className="au-logo" />
            </div>
            <svg className="au-roller" viewBox="0 0 60 200">
              <path d="M30 8V-4H56V100H78" />
              <rect className="grip" x="74" y="92" width="92" height="16" rx="8" />
              <rect x="16" y="6" width="28" height="188" rx="9" />
            </svg>
          </div>
        </div>
        <ol ref={list}>
          {story.map(({ when, text }) => (
            <li key={when}>
              <h3>{when}</h3>
              {text.map((sentence) => (
                <p key={sentence}>{sentence}</p>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
