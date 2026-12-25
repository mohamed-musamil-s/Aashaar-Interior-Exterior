'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { Logo } from '@/components/brand/Logo'
import { LogoLink } from '@/components/brand/LogoLink'
import { Icon } from '@/components/ui/Icons'
import { site } from '@/content/site'
import { isOpen, to } from '@/lib/routes'
import { menu, quote } from '../links'
import { services } from '../services'
import { ButtonLink } from '../ui/Button'
import { Plus } from '../ui/Questions'
import { ServicesMenu } from './ServicesMenu'

/*
 * A bar of frosted glass that floats over the page (app/v4/layout.tsx reserves its space).
 *  - The glass, its moving light and the shrink on scroll are in v4.css under "Header".
 *  - It tucks away while the page scrolls down and returns, slimmer, on the way up. `data-header` on
 *    <html> (top, compact or hidden) drives both the shrink and --nav-offset (`.under-header`), which keeps the sticky
 *    services bar (ui/ServicesNav) directly under it.
 *  - "Services" opens a card with every service (ServicesMenu).
 *  - Below 1024 px the links move into a full-screen navy menu, with the services in an accordion.
 */

function useBarState(pinned: boolean) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (Math.abs(y - last) < 8) return
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const state = hidden && !pinned ? 'hidden' : scrolled ? 'compact' : 'top'
  useEffect(() => {
    document.documentElement.dataset.header = state
  }, [state])
}

const menuRow = 'py-3.5 text-[1.75rem] leading-9 font-semibold tracking-[-0.02em] transition-colors hover:text-amber'
const iconButton = 'grid size-11 cursor-pointer place-items-center transition-colors lg:hidden [&>svg]:size-7'

/** Full-screen menu for phones and tablets. The rest of the page is inert while it is open. */
function MenuOverlay({
  open,
  onClose,
  path,
  opener,
}: {
  open: boolean
  onClose: () => void
  path: string
  opener: RefObject<HTMLButtonElement | null>
}) {
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const button = opener.current
    const others = document.querySelectorAll<HTMLElement>('header[data-site], main, footer')
    others.forEach((el) => (el.inert = true))
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    // Rotating or resizing to the desktop layout closes it.
    const wide = window.matchMedia('(min-width: 64rem)')
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onClose)
    return () => {
      others.forEach((el) => (el.inert = false))
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onClose)
      button?.focus({ preventScroll: true }) // only now that it is no longer inert
    }
  }, [open, onClose, opener])

  return (
    <div
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className={`on-dark fixed inset-0 z-60 overflow-y-auto overscroll-contain bg-ink text-white transition-opacity duration-300 ease-soft lg:hidden ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="wrap flex min-h-full flex-col pb-10">
        <div className="flex h-16 shrink-0 items-center justify-between">
          <Link href={to('/')} onClick={onClose} aria-label={`${site.name}: home`}>
            <Logo id="menu" className="logo-light h-11 w-auto" />
          </Link>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={`${iconButton} -mr-2.5 hover:text-amber`}
          >
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Main" className="mt-8">
          <ul>
            {menu.map((l) => (
              <li key={l.href} className="border-b border-ink-500">
                {l.label === 'Services' ? (
                  <details className="group">
                    <summary
                      className={`${menuRow} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}
                    >
                      {l.label}
                      <span aria-hidden className="mr-1 text-amber">
                        <Plus className="block size-4" />
                      </span>
                    </summary>
                    <ul className="menu-services grid gap-x-8 pb-4 sm:grid-cols-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={s.href}
                            onClick={onClose}
                            className="flex min-h-11 items-center gap-3 py-2 font-medium transition-colors hover:text-amber [&>svg]:size-6 [&>svg]:shrink-0"
                          >
                            <Icon name={s.icon} />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    href={l.href}
                    onClick={onClose}
                    aria-current={isOpen(l.href, path) ? 'page' : undefined}
                    className={`${menuRow} block aria-[current]:text-amber`}
                  >
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink href={quote()} onClick={onClose} look="amber" arrow="→" className="w-full sm:w-auto">
            Get a Quote
          </ButtonLink>
          <a href={`tel:${site.tel}`} className="flex min-h-11 items-center gap-3 font-semibold hover:text-amber [&>svg]:size-6">
            <Icon name="phone" />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-11 items-center gap-3 font-semibold hover:text-amber [&>svg]:size-6"
          >
            <Icon name="mail" />
            {site.email}
          </a>
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [focused, setFocused] = useState(false)
  useBarState(open || servicesOpen || focused)
  const menuButton = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <header
        data-site
        // Only keyboard focus pins the bar open; a clicked link should not.
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        className="site-header fixed inset-x-0 top-0 z-50"
      >
        {/* The glass is its own layer, so the services card can blur the page behind it too. */}
        <div aria-hidden className="header-glass absolute inset-0 overflow-hidden">
          <span className="header-light absolute inset-y-0 left-0 w-2/5" />
        </div>
        <div className="header-row wrap relative flex h-(--header-h) items-center justify-between gap-4">
          <LogoLink id="nav" href={to('/')} className="header-logo shrink-0" logoClassName="h-11 w-auto lg:h-14" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8 text-[0.9375rem] leading-5 font-medium">
              {menu.map((l) =>
                l.label === 'Services' ? (
                  <ServicesMenu key={l.href} open={servicesOpen} setOpen={setServicesOpen} />
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isOpen(l.href, path) ? 'page' : undefined}
                      data-current={isOpen(l.href, path) || undefined}
                      className="nav-link block"
                    >
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ButtonLink href={quote()} className="min-h-10! px-5! py-2! text-sm">
              Get a Quote
            </ButtonLink>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="menu"
              className={`${iconButton} -mr-2.5 text-ink`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 8.5h16M4 15.5h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} path={path} opener={menuButton} />
    </>
  )
}
