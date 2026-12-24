'use client'

import { animate, inView, scroll } from 'motion'
import { Fragment, useEffect, useRef } from 'react'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { belief, values } from '@/content/about'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'

/** What the company believes, lit up word by word, then its values as four tins that fill with paint. */
export function Values() {
  const quote = useRef<HTMLQuoteElement>(null)
  const tins = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (prefersStill()) return
    const el = quote.current!
    const words = [...el.querySelectorAll<HTMLElement>('span, mark')]
    let running: ReturnType<typeof animate> | undefined
    let progress = 0
    const light = (value: number) =>
      words.forEach((word, i) => word.toggleAttribute('data-lit', value > (i + 0.5) / (words.length + 1)))
    light(0)
    const stop = scroll(
      (value: number) => {
        running?.stop()
        progress = Math.max(progress, value)
        light(progress)
      },
      { target: el, offset: ['start 85%', 'end 62%'] },
    )
    const leave = onDwell(el, (time) => {
      if (time % 2) return
      progress = 1
      running?.stop()
      running = animate(0, 1, { duration: 2.6, ease: 'linear', onUpdate: light })
    })

    const list = tins.current!
    const items = [...list.children] as HTMLElement[]
    const fill = (item?: HTMLElement) => items.forEach((other) => other.toggleAttribute('data-full', other === item))
    const seen = inView(list, () => void (list.dataset.on = ''), { amount: 0.3 })
    const leaveTins = onDwell(list, (time) => fill(items[time % items.length]))
    return () => {
      stop()
      leave()
      running?.stop()
      seen()
      leaveTins()
    }
  }, [])

  return (
    <section className="au-values ink" id="values">
      <div className="wrap">
        <SectionTag n={2}>What We Stand For</SectionTag>
        <blockquote ref={quote} data-scene>
          {belief.map(([plain, marked], i) => (
            <Fragment key={i}>
              {plain.split(' ').map(
                (word, k) =>
                  word && (
                    <Fragment key={k}>
                      <span>{word}</span>{' '}
                    </Fragment>
                  ),
              )}
              {marked && <mark>{marked}</mark>}{' '}
            </Fragment>
          ))}
        </blockquote>
        <RiseHeading before="Our values," strong="in practice" />
        <ul ref={tins} data-scene>
          {values.map(([title, text, icon]) => (
            <li key={title}>
              <i aria-hidden="true" />
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon} />
              </svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
