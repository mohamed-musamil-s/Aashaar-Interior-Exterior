'use client'

import { useEffect, useRef, useState } from 'react'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { highlights } from '@/content/about'
import { testimonials } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { FeedbackForm } from './FeedbackForm'

/** Customers' words, one at a time and in full, with the key part marked in paint. Below, a place to leave your own. */
export function Feedback() {
  const quotes = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)

  useEffect(
    () =>
      onDwell(quotes.current!, () => {
        if (!quotes.current!.querySelector('button:focus-visible')) setNow((i) => (i + 1) % testimonials.length)
      }),
    [],
  )

  return (
    <section className="au-said" id="feedback">
      <div className="wrap">
        <SectionTag n={7}>Feedback</SectionTag>
        <RiseHeading before="What our" strong="customers say" />
        <div className="au-quotes" ref={quotes} data-scene>
          <div className="au-stack" aria-live="polite">
            {testimonials.map(([quote, name, date], i) => {
              const [before, after] = quote.split(highlights[i])
              return (
                <figure key={quote} data-now={i === now || undefined}>
                  <blockquote>
                    {before}
                    <mark>{highlights[i]}</mark>
                    {after}
                  </blockquote>
                  <figcaption>
                    <b>{name}</b> {date}
                  </figcaption>
                </figure>
              )
            })}
          </div>
          <div className="au-names" role="group" aria-label="Choose a customer">
            {testimonials.map(([quote, name, date], i) => (
              <button
                key={quote}
                aria-pressed={i === now}
                aria-label={`Review ${i + 1}, ${name}, ${date}`}
                onClick={() => setNow(i)}
              >
                <i aria-hidden="true">{name[0]}</i>
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
        <FeedbackForm />
      </div>
    </section>
  )
}
