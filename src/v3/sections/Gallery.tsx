'use client'

import { animate } from 'motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { Lightbox } from '@/components/works/Lightbox'
import { useHashFilter } from '@/components/works/use-hash-filter'
import { workFilters, works, type Kind, type Work } from '@/content/works'
import { EASE, prefersStill } from '@/lib/motion'
import { Heading } from '../ui/Heading'

const kinds: [Kind | 'any', string][] = [
  ['any', 'Everything'],
  ['ba', 'Before and after'],
  ['video', 'Videos'],
]
const labels = Object.fromEntries(workFilters) as Record<string, string>
const categoryName = (work: Work) => labels[work.c] ?? 'Company'
const pill =
  'flex min-h-11 cursor-pointer items-center gap-2 rounded-btn px-4 text-sm leading-5 font-semibold whitespace-nowrap text-ink transition-colors'

export function Gallery() {
  const [category, setCategory] = useHashFilter()
  const [kind, setKind] = useState<Kind | 'any'>('any')
  const [open, setOpen] = useState<number | null>(null)
  const wall = useRef<HTMLUListElement>(null)
  const before = useRef<Map<string, DOMRect> | null>(null)
  const shown = works.filter((w) => (category === 'all' || w.c === category) && (kind === 'any' || w.k === kind))

  const cards = () => [...wall.current!.children] as HTMLElement[]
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
    <section id="gallery" aria-labelledby="gallery-title" className="bg-paper py-14 sm:py-18 lg:py-24">
      <div className="wrap">
        <Heading id="gallery-title" label="Gallery">
          Find work like yours
        </Heading>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-line py-3">
          <div role="group" aria-label="Project type" className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto p-1 max-lg:w-full">
            {workFilters.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === category}
                onClick={() => refilter(() => setCategory(key))}
                className={`${pill} hover:bg-white aria-pressed:bg-ink aria-pressed:text-white`}
              >
                {label}
                <span className="font-normal">{key === 'all' ? works.length : works.filter((w) => w.c === key).length}</span>
              </button>
            ))}
          </div>
          <div role="group" aria-label="Media type" className="-mx-1 flex flex-wrap gap-1 p-1 lg:ml-auto">
            {kinds.map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === kind}
                onClick={() => refilter(() => setKind(key))}
                className={`${pill} px-3! underline-offset-8 hover:text-blue aria-pressed:underline aria-pressed:decoration-amber aria-pressed:decoration-2`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p role="status" className="py-4 text-sm leading-5">
          {shown.length
            ? `Showing ${shown.length} of ${works.length}`
            : `No ${kind === 'video' ? 'videos' : 'before and after photos'} in ${labels[category]} yet.`}
        </p>
        <ul ref={wall} className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {shown.map((work, i) => (
            <li key={work.f} data-work={work.f} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full cursor-pointer overflow-hidden bg-white text-left"
              >
                <Photo
                  name={work.f}
                  alt=""
                  sizes="(min-width: 1024px) 26rem, 50vw"
                  className="h-auto w-full transition-transform duration-700 ease-soft group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                {work.v && (
                  <span
                    aria-hidden
                    className="absolute top-3 right-3 grid size-11 place-items-center rounded-btn bg-amber text-ink [--paint-on:var(--color-ink)] [&>svg]:size-5"
                  >
                    <Icon name="play" />
                  </span>
                )}
                <span className="relative block border-t-2 border-amber bg-white px-3 py-3 text-xs leading-4 sm:px-5 sm:text-sm sm:leading-5">
                  <span className="block text-sm leading-5 font-semibold text-ink sm:text-base sm:leading-6">{work.t}</span>
                  {categoryName(work)}
                </span>
              </button>
            </li>
          ))}
        </ul>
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
