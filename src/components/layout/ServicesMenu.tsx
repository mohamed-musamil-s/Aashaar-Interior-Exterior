'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { serviceSections } from '@/content/site'
import { page } from '@/lib/routes'
import { whenIdle } from '@/lib/when-idle'
import { RollText } from './RollText'

/** Services in the menu bar: a link to the page, and a row of photos that the bar opens to show. */
export function ServicesMenu({ label, href, current }: { label: string; href: string; current?: 'page' }) {
  const [open, setOpen] = useState(false)
  const [photos, setPhotos] = useState(false)
  const cell = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLUListElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // A short wait, so the panel neither opens while the mouse only passes by nor closes when it cuts a corner
  const soon = (next: boolean) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(next), next ? 90 : 220)
  }
  const now = (next: boolean) => {
    clearTimeout(timer.current)
    setOpen(next)
  }

  // The photos are fetched once the page has loaded, and not at all on phones, where this panel is never shown
  useEffect(() => {
    const cancel = whenIdle(() => setPhotos(matchMedia('(min-width: 1001px)').matches))
    return () => {
      cancel()
      clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    // The white of the bar itself grows by the height of the panel (navbar.css)
    const bar = cell.current!.closest<HTMLElement>('.bar-in')!
    bar.style.setProperty('--panel', `${panel.current!.offsetHeight}px`)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      if (cell.current?.contains(document.activeElement)) toggle.current?.focus()
    }
    const onPress = (e: PointerEvent) => !cell.current?.contains(e.target as Node) && setOpen(false)
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onPress)
    return () => {
      bar.style.removeProperty('--panel')
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onPress)
    }
  }, [open])

  return (
    <div
      ref={cell}
      className="has-sub"
      data-open={open || undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && soon(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && soon(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && now(false)}
      onClick={(e) => (e.target as Element).closest('a') && now(false)}
    >
      <Link href={href} aria-current={current}>
        <RollText>{label}</RollText>
      </Link>
      <button ref={toggle} aria-expanded={open} aria-controls="services-menu" onClick={() => now(!open)}>
        <span className="sr">{open ? 'Close the list of services' : 'Open the list of services'}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.5 9.5 12 15l5.5-5.5" />
        </svg>
      </button>

      <ul ref={panel} id="services-menu" className="sub">
        {serviceSections.map((s) => (
          <li key={s.id}>
            <Link href={page(`/services#${s.id}`)}>
              <i>{(photos || open) && <Photo name={s.img} alt="" sizes="20vw" loading="eager" />}</i>
              <span>{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
