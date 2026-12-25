'use client'

import { useInView } from 'motion/react'
import { useRef, useState, type CSSProperties } from 'react'
import { Plus } from '../ui/Questions'

/** The paint on each card, light to dark. All are tints of the site's own colours. */
const SHADES = ['blue', 'amber', 'ink', 'sky', 'cream', 'slate', 'sand', 'mist'] as const

/**
 * A painter's deck of shade cards on one rivet, beside the promises printed on them. Picking a promise, or a card, turns
 * the deck until that card stands upright at the front. The list alone says everything, and works without script.
 */
export function FanDeck({ items }: { items: readonly (readonly [title: string, text: string])[] }) {
  const [front, setFront] = useState(0)
  const deck = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const seen = useInView(deck, { once: true, amount: 0.4 })
  const n = items.length

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
      <div ref={deck} aria-hidden data-seen={seen || undefined} className="deck lg:order-last">
        <div className="deck-cards" style={{ '--cards': n } as CSSProperties}>
          {items.map(([title], i) => {
            // Places from the front card, going round the rivet the shorter way
            const place = ((i - front + n + Math.floor((n - 1) / 2)) % n) - Math.floor((n - 1) / 2)
            return (
              <div
                key={title}
                data-shade={SHADES[i % SHADES.length]}
                onClick={() => (list.current!.children[i] as HTMLDetailsElement).setAttribute('open', '')}
                className="deck-card"
                style={{ '--place': place, zIndex: n - Math.abs(place) } as CSSProperties}
              >
                <span className="deck-paint">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="deck-label">
                  <b>{i + 1}</b>
                  {title}
                </span>
              </div>
            )
          })}
          <span className="deck-rivet" style={{ zIndex: n + 1 }} />
        </div>
      </div>

      <div ref={list} className="border-t border-line">
        {items.map(([title, text], i) => (
          <details
            key={title}
            name="promises"
            open={i === 0}
            onToggle={(e) => e.currentTarget.open && setFront(i)}
            className="group soft-open border-b border-line"
          >
            <summary className="flex min-h-15 cursor-pointer list-none items-center gap-4 py-3.5 text-lg leading-7 font-semibold text-ink transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden
                data-shade={SHADES[i % SHADES.length]}
                className="deck-chip h-7 w-5 shrink-0 rounded-[3px] transition-transform duration-500 ease-soft group-open:-rotate-12 motion-reduce:transform-none"
              />
              <span className="flex-1">{title}</span>
              <span aria-hidden className="grid size-6 shrink-0 place-items-center text-blue">
                <Plus />
              </span>
            </summary>
            <p className="max-w-[34rem] pb-5 pl-9 leading-[1.625rem] text-pretty">{text}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
