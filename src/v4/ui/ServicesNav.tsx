'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { services } from '../services'

/** Sticky bar with the six services. The open one is marked, and scrolled into view where the bar scrolls sideways. */
export function ServicesNav({ current, tone }: { current?: string; tone: string }) {
  const list = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const ul = list.current
    const active = ul?.querySelector<HTMLElement>('[aria-current]')
    if (!ul || !active) return
    const [box, link] = [ul.getBoundingClientRect(), active.getBoundingClientRect()]
    ul.scrollLeft += link.left - box.left - (box.width - link.width) / 2
  }, [current])

  return (
    <nav
      aria-label="Services"
      className={`under-header sticky top-(--nav-offset) z-30 border-y border-line transition-[top] duration-300 ease-soft motion-reduce:transition-none ${tone}`}
    >
      <div className="wrap">
        <ul ref={list} className="no-scrollbar relative -mx-3 flex gap-1 overflow-x-auto px-px py-3 lg:gap-2">
          {services.map(({ name, slug, href }) => (
            <li key={slug} className="shrink-0">
              <Link
                href={href}
                aria-current={slug === current ? 'page' : undefined}
                className="flex h-10 items-center rounded-btn px-3 text-sm leading-5 font-semibold whitespace-nowrap text-ink transition-colors duration-200 hover:bg-ink hover:text-white aria-[current]:bg-ink aria-[current]:text-white"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
