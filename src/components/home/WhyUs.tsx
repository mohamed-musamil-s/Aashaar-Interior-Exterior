'use client'

import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { why } from '@/content/home'

/** Plain strips either side of the three strengths, so the deck looks like a real one. */
const SPARE = [-2, -1, 3, 4]

/** The three strengths as a painter's fan deck. Drag it, or pick a strip, and the deck turns to it. */
export function WhyUs() {
  const [current, setCurrent] = useState(0)
  const deck = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null)
  const clamp = (i: number) => Math.max(0, Math.min(why.length - 1, i))

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (current + step + why.length) % why.length
    setCurrent(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="why ink">
      <div className="wrap why-in">
        <div className="why-head">
          <SectionTag n={4}>Why Choose Us</SectionTag>
          <RiseHeading before="Three things we" strong="never skip" />
        </div>
        <div
          className="deck"
          ref={deck}
          role="tablist"
          aria-label="Our strengths"
          data-cursor="Drag"
          style={{ '--at': current } as CSSProperties}
          onKeyDown={onKey}
          onPointerDown={(e) => (drag.current = { x: e.clientX, from: current, moved: false })}
          onPointerMove={(e) => {
            const held = drag.current
            if (!held) return
            const turn = (held.x - e.clientX) / 190
            if (Math.abs(turn) > 0.06 && !held.moved) {
              held.moved = true
              deck.current!.setPointerCapture(e.pointerId)
              deck.current!.dataset.held = ''
            }
            const at = Math.max(-0.4, Math.min(why.length - 0.6, held.from + turn))
            if (held.moved) deck.current!.style.setProperty('--at', String(at))
          }}
          onPointerUp={(e) => {
            const held = drag.current
            drag.current = null
            if (!held?.moved) return
            delete deck.current!.dataset.held
            const next = clamp(Math.round(held.from + ((held.x - e.clientX) / 190) * 1.4))
            deck.current!.style.setProperty('--at', String(next))
            setCurrent(next)
          }}
          onPointerCancel={() => {
            drag.current = null
            delete deck.current!.dataset.held
            deck.current!.style.setProperty('--at', String(current))
          }}
        >
          {SPARE.map((i) => (
            <i key={i} className="strip spare" style={{ '--i': i } as CSSProperties} />
          ))}
          {why.map((reason, i) => (
            <button
              key={reason.t}
              ref={(el) => void (tabs.current[i] = el)}
              className="strip"
              id={`why-tab-${i}`}
              role="tab"
              aria-selected={i === current}
              aria-controls={`why-${i}`}
              tabIndex={i === current ? 0 : -1}
              style={{ '--i': i } as CSSProperties}
              onClick={() => setCurrent(i)}
            >
              <span className={`strip-pic ${reason.t.toLowerCase()}`}>
                {reason.before && <Photo name={reason.before} alt="" sizes="560px" draggable={false} />}
                <Photo className="top" name={reason.img} alt={reason.alt} sizes="560px" draggable={false} />
              </span>
              <small>{twoDigits(i + 1)}</small>
              <b>{reason.t}</b>
            </button>
          ))}
        </div>
        <div className="why-text">
          {why.map((reason, i) => (
            <div key={reason.t} id={`why-${i}`} role="tabpanel" aria-labelledby={`why-tab-${i}`} hidden={i !== current}>
              <h3>{reason.t}</h3>
              <p>{reason.lead}</p>
              <div className="why-points">
                {reason.points.map(([title, text], n) => (
                  <details key={title} name={`why-${i}`} open={n === 0}>
                    <summary>
                      <span>{title}</span>
                      <i />
                    </summary>
                    <p>{text}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
