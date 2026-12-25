'use client'

import { useInView } from 'motion/react'
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import Link from 'next/link'
import { ServiceArt } from '../motion/ServiceArt'
import { services, type Service } from '../services'
import { Heading } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { useStill } from '../motion/use-still'

function Blade({
  service: s,
  index,
  open,
  playing,
  still,
  turn,
  onOpen,
}: {
  service: Service
  index: number
  open: boolean
  playing: boolean
  still: boolean
  turn: number
  onOpen: () => void
}) {
  const wait = useRef(0)
  return (
    <li
      data-open={open || undefined}
      className="blade"
      style={{ '--turn': turn, '--i': index } as CSSProperties}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') wait.current = window.setTimeout(onOpen, 160)
      }}
      onPointerLeave={() => clearTimeout(wait.current)}
    >
      <div className="blade-card">
        <div className="absolute inset-0 overflow-hidden rounded-btn bg-ink">
          {/* The photo keeps the size of an open blade, so turning only uncovers more of it. */}
          <div className="blade-photo">
            <Pic name={s.img} alt="" sizes="(min-width: 1024px) 62vw, 100vw" />
          </div>
          <span
            aria-hidden
            className={`absolute inset-0 bg-ink transition-opacity duration-700 ${open ? 'opacity-0' : 'opacity-50'}`}
          />
          <span
            aria-hidden
            className={`absolute inset-0 bg-linear-to-t from-ink via-ink/55 via-40% to-transparent to-75% transition-opacity duration-700 ${open ? '' : 'opacity-0'}`}
          />
          <h3 className="absolute inset-0">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`blade-${s.slug}`}
              onClick={onOpen}
              className={`blade-button size-full text-white outline-offset-[-6px] ${open ? 'cursor-default' : ''}`}
            >
              <span
                aria-hidden
                className={`text-2xl leading-none text-amber transition-opacity duration-300 ${open ? 'opacity-0' : ''}`}
              >
                {index + 1}
              </span>
              <span className={`blade-label transition-opacity duration-300 ${open ? 'opacity-0' : ''}`}>{s.name}</span>
            </button>
          </h3>
          <div
            id={`blade-${s.slug}`}
            inert={!open}
            className={`blade-text transition duration-500 ease-soft ${open ? 'delay-300' : 'translate-y-6 opacity-0'}`}
          >
            <p
              aria-hidden
              className="max-w-[26rem] text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-balance text-white lg:text-[2.75rem] lg:leading-[3.125rem]"
            >
              {s.name}
            </p>
            <p className="mt-3 max-w-[30rem] leading-[1.625rem] text-pretty text-white/90">{s.text}</p>
            <Link
              href={s.href}
              className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-btn bg-amber px-5 text-[0.9375rem] leading-5 font-semibold text-ink transition-colors hover:bg-white"
            >
              See what’s included <span aria-hidden>→</span>
              <span className="sr-only">in {s.name}</span>
            </Link>
          </div>
        </div>
        {/* Floats in front of the blade */}
        <ServiceArt name={s.name} on={open && playing} still={still} />
      </div>
    </li>
  )
}

/**
 * The six services as a wall of louvre blades. One blade stands open, the others are turned
 * towards it; hover, tap or focus swings the next one round. Styles: “Services wall” in v4.css.
 */
export function Services() {
  const wall = useRef<HTMLUListElement>(null)
  const still = useStill()
  const [open, setOpen] = useState(0)
  const seen = useInView(wall, { once: true, amount: 0.25 })
  const playing = useInView(wall, { amount: 0.2 })

  const move = (e: PointerEvent) => {
    if (still || e.pointerType !== 'mouse' || !wall.current) return
    const r = wall.current.getBoundingClientRect()
    wall.current.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    wall.current.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }

  return (
    <section id="services" aria-labelledby="services-title" className="pb-14 sm:pb-18 lg:pb-24">
      <div className="wrap mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-10">
        <Heading
          id="services-title"
          label="Services"
          lead="Painting, polishing, waterproofing and interiors, inside and out. Open a service to see what it includes."
        >
          One team for the whole job
        </Heading>
      </div>
      <div className="@container px-5 sm:px-10 lg:pr-20 lg:pl-6">
        <ul ref={wall} onPointerMove={move} data-seen={seen || still || undefined} className="louvre">
          {services.map((s, i) => (
            <Blade
              key={s.slug}
              service={s}
              index={i}
              open={i === open}
              playing={playing && seen}
              still={still}
              turn={Math.sign(open - i)}
              onOpen={() => setOpen(i)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
