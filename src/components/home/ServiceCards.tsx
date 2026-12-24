'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { twoDigits } from '@/components/ui/SectionTag'
import { services } from '@/content/home'
import { hasMouse } from '@/lib/motion'

/** One card is painted dark at a time: the hovered or focused one, or on touch the one in mid-screen. */
export function ServiceCards() {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (hasMouse()) return
    const cards = [...list.current!.children]
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(cards.indexOf(e.target))),
      { rootMargin: '-45% 0px -45%' },
    )
    cards.forEach((card) => watcher.observe(card))
    return () => watcher.disconnect()
  }, [])

  return (
    <div className="cards" ref={list}>
      {services.map((service, i) => (
        <Link
          key={service.t}
          data-rise
          className={i === active ? 'scard on' : 'scard'}
          href={service.href}
          data-cursor="Open"
          onFocus={() => setActive(i)}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
        >
          <small>{twoDigits(i + 1)}</small>
          <div>
            <h3>{service.t}</h3>
            <p>{service.d}</p>
            <u>View details</u>
          </div>
          <span className="pic">
            <Photo
              name={service.img}
              alt={service.alt}
              sizes="(max-width: 479px) 100vw, (max-width: 640px) 50vw, (max-width: 1000px) 45vw, 26vw"
            />
          </span>
        </Link>
      ))}
    </div>
  )
}
