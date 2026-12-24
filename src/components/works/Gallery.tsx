'use client'

import { animate } from 'motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { workFilters, works, type Kind, type Work } from '@/content/works'
import { EASE, prefersStill } from '@/lib/motion'
import { Lightbox } from './Lightbox'
import { useHashFilter } from './use-hash-filter'

const kinds: [Kind | 'any', string][] = [
  ['any', 'Everything'],
  ['ba', 'Before and after'],
  ['video', 'Videos'],
]
const labels = Object.fromEntries(workFilters) as Record<string, string>
const categoryName = (work: Work) => labels[work.c] ?? 'Company'

export function Gallery() {
  const [category, setCategory] = useHashFilter()
  const [kind, setKind] = useState<Kind | 'any'>('any')
  const [open, setOpen] = useState<number | null>(null)
  const wall = useRef<HTMLDivElement>(null)
  const before = useRef<Map<string, DOMRect> | null>(null)
  const shown = works.filter((w) => (category === 'all' || w.c === category) && (kind === 'any' || w.k === kind))

  const cards = () => [...wall.current!.querySelectorAll<HTMLElement>('.work')]
  /** Remember where every photo is, then change the filter. The effect below slides them to their new places. */
  const refilter = (change: () => void) => {
    before.current = new Map(cards().map((card) => [card.dataset.work!, card.getBoundingClientRect()]))
    change()
  }

  useLayoutEffect(() => {
    const from = before.current
    before.current = null
    if (!from || prefersStill()) return
    cards().forEach((card, i) => {
      const old = from.get(card.dataset.work!)
      const now = card.getBoundingClientRect()
      if (old) animate(card, { x: [old.left - now.left, 0], y: [old.top - now.top, 0] }, { duration: 0.7, ease: EASE })
      else animate(card, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.6, ease: EASE, delay: Math.min(i, 8) * 0.03 })
    })
  }, [category, kind])

  return (
    <section className="gal paper" id="gallery">
      <div className="wrap gal-in">
        <div className="stick">
          <SectionTag n={2}>Gallery</SectionTag>
          <RiseHeading before="Find work" strong="like yours" />
          <div className="filters" role="group" aria-label="Project type">
            {workFilters.map(([key, label]) => (
              <button key={key} aria-pressed={key === category} onClick={() => refilter(() => setCategory(key))}>
                {label}
                <small>{key === 'all' ? works.length : works.filter((w) => w.c === key).length}</small>
              </button>
            ))}
          </div>
          <div className="kinds" role="group" aria-label="Media type">
            {kinds.map(([key, label]) => (
              <button key={key} aria-pressed={key === kind} onClick={() => refilter(() => setKind(key))}>
                {label}
              </button>
            ))}
          </div>
          <p className="found" role="status">
            {shown.length
              ? `Showing ${shown.length} of ${works.length}`
              : `No ${kind === 'video' ? 'videos' : 'before and after photos'} in ${labels[category]} yet.`}
          </p>
        </div>
        <div className="wall" ref={wall}>
          {shown.map((work, i) => (
            <button
              key={work.f}
              className="work"
              data-work={work.f}
              data-cursor={work.v ? 'Play' : 'View'}
              onClick={() => setOpen(i)}
            >
              <Photo name={work.f} alt="" sizes="(max-width: 1000px) 50vw, 33vw" />
              {work.v && (
                <i className="play">
                  <Icon name="play" />
                </i>
              )}
              <span>
                <b>{work.t}</b>
                {categoryName(work)}
              </span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <Lightbox
          list={shown}
          index={open}
          category={categoryName(shown[open])}
          onMove={(by) => setOpen((open + by + shown.length) % shown.length)}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  )
}
