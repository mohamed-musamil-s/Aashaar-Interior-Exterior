'use client'

import { isOpen, page } from '@/lib/routes'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { whenIdle } from '@/lib/when-idle'
import { nav, serviceSections, site } from '@/content/site'

/** Tablet and phone menu: a card that unrolls below the bar, with photo shortcuts to each service. */
export function MobileMenu({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [photos, setPhotos] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const close = () => setOpen(false)

  // The menu is closed at first, so its photos wait until everything on the page has loaded
  useEffect(() => whenIdle(() => setPhotos(true)), [])

  useEffect(() => {
    if (!open) return
    // The card starts lower while the offer ribbon is on screen, so its height limit is measured
    card.current!.style.setProperty('--top', `${toggle.current!.getBoundingClientRect().bottom + 16}px`)
    const behind = document.querySelectorAll<HTMLElement>('#main, .foot, .brand, body > aside')
    behind.forEach((el) => (el.inert = true))
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      toggle.current?.focus()
    }
    const desktop = matchMedia('(min-width: 1001px)')
    addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    return () => {
      behind.forEach((el) => (el.inert = false))
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <div className="m-nav" data-open={open || undefined}>
      <a className="m-call" href={`tel:${site.tel}`} aria-label={`Call ${site.phone}`}>
        <Icon name="phone" />
      </a>
      <button ref={toggle} className="m-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="sr">{open ? 'Close menu' : 'Menu'}</span>
        <i aria-hidden="true">
          <b />
          <b />
        </i>
      </button>

      <div className="m-scrim" onClick={close} />
      <div ref={card} id="menu" className="m-card" inert={!open} onClick={(e) => (e.target as Element).closest('a') && close()}>
        <nav aria-label="Mobile">
          {nav.map(({ label, href, icon }) => (
            <Link key={href} href={href} aria-current={isOpen(href, path) ? 'page' : undefined}>
              <Icon name={icon} />
              <span>{label}</span>
              <Icon name="arrow" />
            </Link>
          ))}
        </nav>
        <div className="m-services">
          <h2>Our services</h2>
          <div>
            {serviceSections.map(({ id, label, img }) => (
              <Link key={id} href={page(`/services#${id}`)}>
                {photos || open ? <Photo name={img} alt="" sizes="220px" /> : <i />}
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="m-actions">
          <ButtonLink href={page('/contact#quote')}>Get a Quote</ButtonLink>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" />
            {site.email}
          </a>
        </div>
      </div>
    </div>
  )
}
