'use client'

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { Icon } from '@/components/ui/Icons'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { faqs } from '@/content/contact'
import { onDwell } from '@/lib/dwell'
import { EASE_CSS, prefersStill } from '@/lib/motion'

/** Paint colour of each shade card, as an index into the tones in inner.css. */
const TONES = [1, 0, 2, 3, 4, 0, 2, 1, 3]
const TONE_COUNT = 5

/** A coat of paint with one answer on it, spreading from the point that was pressed. */
type Coat = { id: number; index: number; tone: number; x: number; y: number }

/** The questions as a wall of shade cards. Picking one spreads its colour over the wall, with the answer on it. */
export function Faqs() {
  const [coats, setCoats] = useState<Coat[]>([])
  const [shift, setShift] = useState(0)
  const board = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const spread = useRef<HTMLDivElement>(null)
  const current = coats.at(-1)
  const toneOf = (index: number) => (TONES[index] + shift) % TONE_COUNT

  /** Centre of `from` inside the board. */
  const pointOf = (from: Element) => {
    const [box, at] = [board.current!.getBoundingClientRect(), from.getBoundingClientRect()]
    return { x: at.left - box.left + at.width / 2, y: at.top - box.top + at.height / 2 }
  }
  const show = (index: number, from: Element) => {
    const next = (index + faqs.length) % faqs.length
    // The coat below stays until the new one has covered it
    setCoats((now) => [...now.slice(-1), { id: (now.at(-1)?.id ?? 0) + 1, index: next, tone: toneOf(next), ...pointOf(from) }])
  }
  const circle = (size: string, { x, y }: { x: number; y: number }) => `circle(${size} at ${x}px ${y}px)`

  const close = () => {
    const card = cards.current[current!.index]!
    const done = () => {
      flushSync(() => setCoats([])) // the cards can take the focus again only once this is on the page
      card.focus({ preventScroll: true })
    }
    if (prefersStill()) return done()
    const at = pointOf(card)
    setCoats((now) => now.slice(-1))
    const frames = [{ clipPath: circle('150%', at) }, { clipPath: circle('0%', at) }]
    spread.current!.animate(frames, { duration: 650, easing: 'cubic-bezier(0.6, 0, 0.3, 1)', fill: 'forwards' }).onfinish = done
  }

  const id = current?.id
  useLayoutEffect(() => {
    if (!id) return
    const el = spread.current!
    el.querySelector('h3')!.focus({ preventScroll: true })
    el.firstElementChild!.scrollIntoView({ block: 'nearest' })
    if (prefersStill()) return
    const at = { x: Number(el.dataset.x), y: Number(el.dataset.y) }
    const frames = [{ clipPath: circle('0%', at) }, { clipPath: circle('150%', at) }]
    el.animate(frames, { duration: 1100, easing: 'cubic-bezier(0.5, 0, 0.2, 1)' }).onfinish = () =>
      setCoats((now) => (now.at(-1)?.id === id ? now.slice(-1) : now))
    const lines = el.querySelectorAll('[data-line]')
    lines.forEach((line, i) =>
      line.animate([{ opacity: 0, transform: 'translateY(28px)' }, {}], {
        duration: 800,
        delay: 260 + i * 90,
        easing: EASE_CSS,
        fill: 'backwards',
      }),
    )
  }, [id])

  // Staying on the wall turns the cards over, one after another, to their next colour
  const opened = !!current
  useEffect(() => {
    if (opened) return
    return onDwell(board.current!, () => {
      setShift((now) => now + 1)
      for (const card of cards.current) {
        const delay = parseFloat(getComputedStyle(card!).getPropertyValue('--wait'))
        const turn = ['0deg', '90deg', '0deg'].map((angle) => ({ transform: `perspective(900px) rotateX(${angle})` }))
        card!.animate(turn, { duration: 700, delay, easing: 'ease-in-out' })
      }
    })
  }, [opened])

  return (
    <section className="faq paper" id="faqs">
      <div className="wrap">
        <SectionTag n={2}>FAQs</SectionTag>
        <RiseHeading before="Your questions," strong="answered" />
        <div
          className="shades"
          ref={board}
          data-scene
          onKeyDown={(e) => {
            if (!current) return
            if (e.key === 'Escape') close()
            if (e.key === 'ArrowRight') show(current.index + 1, e.target as Element)
            if (e.key === 'ArrowLeft') show(current.index - 1, e.target as Element)
          }}
        >
          <ul inert={opened}>
            {faqs.map(([question, answer], i) => (
              <li key={question} data-rise>
                <button
                  ref={(el) => void (cards.current[i] = el)}
                  data-tone={toneOf(i)}
                  style={{ '--wait': `${((i % 3) + Math.floor(i / 3)) * 90}ms` } as CSSProperties}
                  aria-expanded={current?.index === i}
                  onClick={(e) => show(i, e.currentTarget)}
                >
                  <i aria-hidden="true" />
                  <span>{question}</span>
                </button>
                <p hidden>{answer}</p>
              </li>
            ))}
          </ul>
          {coats.map((coat) => {
            const [question, answer] = faqs[coat.index]
            const top = coat === current
            return (
              <div
                key={coat.id}
                className="coat"
                ref={top ? spread : undefined}
                data-tone={coat.tone}
                data-x={coat.x}
                data-y={coat.y}
                inert={!top}
              >
                <div className="coat-in">
                  <h3 tabIndex={-1} data-line>
                    {question}
                  </h3>
                  <p data-line data-long={answer.length > 200 || undefined}>
                    {answer}
                  </p>
                  <div className="coat-nav" data-line>
                    <button className="all" onClick={close}>
                      All questions
                    </button>
                    <button aria-label="Previous question" onClick={(e) => show(coat.index - 1, e.currentTarget)}>
                      <Icon name="left" />
                    </button>
                    <button aria-label="Next question" onClick={(e) => show(coat.index + 1, e.currentTarget)}>
                      <Icon name="right" />
                    </button>
                    <span>
                      {coat.index + 1} of {faqs.length}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
