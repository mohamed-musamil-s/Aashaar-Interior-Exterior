'use client'

import { animate, scroll } from 'motion'
import { useEffect, useRef } from 'react'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { promises } from '@/content/about'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'

/** A tape measure pulled out by scrolling. Each promise appears as the tape reaches its mark. */
export function Promises() {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (prefersStill()) return
    const el = list.current!
    const items = [...el.querySelectorAll<HTMLElement>('li:not(.au-steel)')]
    let running: ReturnType<typeof animate> | undefined
    let progress = 0
    const pull = (value: number) => {
      el.style.setProperty('--out', String(value))
      items.forEach((item, i) => item.toggleAttribute('data-on', value > (i + 0.35) / (items.length + 1)))
    }
    pull(0)
    const stop = scroll(
      (value: number) => {
        running?.stop()
        progress = Math.max(progress, value) // the tape stays out once it has been pulled
        pull(progress)
      },
      { target: el, offset: ['start 82%', 'end 88%'] },
    )
    const leave = onDwell(el, (time) => {
      if (time % 2) return
      running?.stop()
      running = animate(progress, [progress, 0, 1], {
        duration: 2.8,
        times: [0, 0.22, 1],
        ease: ['easeIn', 'easeInOut'],
        onUpdate: pull,
      })
      progress = 1
    })
    return () => {
      stop()
      leave()
      running?.stop()
    }
  }, [])

  return (
    <section className="au-tape paper">
      <div className="wrap">
        <SectionTag n={5}>Our Promise</SectionTag>
        <RiseHeading before="What you can" strong="count on" />
        <div className="au-measure" data-scene>
          <ol ref={list}>
            {promises.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
            <li className="au-steel" aria-hidden="true" role="presentation">
              <i>
                {promises.map(([title], i) => (
                  <span key={title}>{i + 1}</span>
                ))}
              </i>
              <b />
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
