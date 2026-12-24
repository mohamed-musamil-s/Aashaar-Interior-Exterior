'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { testimonials } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'

export function Reviews() {
  const rail = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ index: 0, start: true, end: false })

  const step = () => {
    const [first, second] = rail.current!.children as unknown as HTMLElement[]
    return second.offsetLeft - first.offsetLeft
  }
  const move = useCallback((by: number) => {
    const el = rail.current!
    el.scrollTo({ left: (Math.round(el.scrollLeft / step()) + by) * step(), behavior: prefersStill() ? 'auto' : 'smooth' })
  }, [])

  useEffect(() => {
    const el = rail.current!
    const events = new AbortController()
    const on = { signal: events.signal, passive: true }
    const sync = () => {
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
      setPosition({ index: end ? testimonials.length - 1 : Math.round(el.scrollLeft / step()), start: el.scrollLeft < 4, end })
    }
    el.addEventListener('scroll', sync, on)

    // Drag with the mouse. Touch already scrolls natively.
    let grab: { x: number; left: number } | null = null
    el.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType !== 'mouse') return
        grab = { x: e.clientX, left: el.scrollLeft }
        el.style.scrollSnapType = 'none'
      },
      on,
    )
    addEventListener('pointermove', (e) => grab && (el.scrollLeft = grab.left - (e.clientX - grab.x)), on)
    addEventListener(
      'pointerup',
      () => {
        if (!grab) return
        grab = null
        move(0)
        setTimeout(() => (el.style.scrollSnapType = ''), 450)
      },
      on,
    )
    const leave = onDwell(el, (time) => {
      if (time) return
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
      if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
      else move(1)
    })
    return () => {
      events.abort()
      leave()
    }
  }, [move])

  return (
    <section className="test paper">
      <div className="wrap">
        <SectionTag n={8}>Customers and Clients</SectionTag>
        <div className="test-head">
          <RiseHeading before="Happy customers," strong="in their words" />
          <p className="count" aria-live="polite">
            <b>{twoDigits(position.index + 1)}</b>/{twoDigits(testimonials.length)}
          </p>
          <div className="arrows" data-rise>
            <button aria-label="Previous review" disabled={position.start} onClick={() => move(-1)}>
              <Icon name="left" />
            </button>
            <button aria-label="Next review" className="next" disabled={position.end} onClick={() => move(1)}>
              <Icon name="right" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={rail}
        className="rail"
        data-rise
        tabIndex={0}
        role="region"
        aria-label="Customer reviews"
        data-cursor="Drag"
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          move(e.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {testimonials.map(([quote, name, date]) => (
          <figure key={quote}>
            <blockquote>{quote}</blockquote>
            <figcaption>
              <i aria-hidden="true">{name[0]}</i>
              <span>
                <b>{name}</b>
                {date}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
