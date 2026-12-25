'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { serviceSections } from '@/content/site'
import { prefersStill } from '@/lib/motion'

/** Sticky links to the sections of the Services page. The one being read is highlighted. */
export function SectionLinks() {
  const [current, setCurrent] = useState<string | null>(null)
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          setCurrent((now) => (isIntersecting ? target.id : now === target.id ? null : now))
        }),
      { rootMargin: '-35% 0px -60%' },
    )
    serviceSections.forEach(({ id }) => watcher.observe(document.getElementById(id)!))
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    const el = row.current!
    const link = el.querySelector<HTMLElement>('.on')
    const abovePaints = document.getElementById(serviceSections[0].id)!.getBoundingClientRect().top > 0
    if (link || abovePaints)
      el.scrollTo({ left: link ? link.offsetLeft - el.offsetLeft - 40 : 0, behavior: prefersStill() ? 'auto' : 'smooth' })
  }, [current])

  return (
    <nav className="chips" aria-label="Services on this page">
      <div ref={row}>
        {serviceSections.map(({ id, label, icon }) => (
          <a key={id} href={`#${id}`} className={id === current ? 'on' : undefined} aria-current={id === current || undefined}>
            <Icon name={icon} />
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
