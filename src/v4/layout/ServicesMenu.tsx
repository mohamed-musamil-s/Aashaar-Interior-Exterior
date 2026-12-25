'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef } from 'react'
import { Icon } from '@/components/ui/Icons'
import { isOpen, to } from '@/lib/routes'
import { services } from '../services'

/**
 * "Services" in the desktop header, with a glass card listing every service.
 * Mouse: opens on hover. Touch: tap to toggle. Keyboard: Enter, Space or the down arrow; Escape closes.
 */
export function ServicesMenu({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const id = useId()
  const pathname = usePathname()
  const root = useRef<HTMLLIElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>(undefined)
  const openedAt = useRef(0)

  const show = () => {
    window.clearTimeout(timer.current)
    if (!open) openedAt.current = performance.now()
    setOpen(true)
  }
  const hide = () => {
    window.clearTimeout(timer.current)
    setOpen(false)
  }
  // A click right after hover opened the card keeps it open instead of shutting it again.
  const toggle = () => (open && performance.now() - openedAt.current > 400 ? hide() : show())

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (root.current?.contains(document.activeElement)) button.current?.focus()
      setOpen(false)
    }
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, setOpen])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <li
      ref={root}
      className="relative"
      // Only a mouse hovers: a tap must reach the button's click as a plain toggle.
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(hide, 160)
      }}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && hide()}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown') return
          e.preventDefault()
          show()
          // The card is inert until it has opened.
          requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('ul a')?.focus())
        }}
        data-current={pathname.startsWith(to('/services')) || undefined}
        className="nav-link flex cursor-pointer items-center gap-1.5"
      >
        Services
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
          className={`size-4 transition-transform duration-250 ease-in-out motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        >
          <path d="m4 6.2 4 4 4-4" />
        </svg>
      </button>

      {/* The top padding bridges the gap to the bar, so the pointer can cross it. */}
      <div
        id={id}
        inert={!open}
        data-open={open || undefined}
        className="services-card absolute top-full left-1/2 w-[38rem] pt-6"
      >
        <div className="relative max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-panel p-3">
          <ul className="grid grid-cols-2 gap-1">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  onClick={hide}
                  aria-current={isOpen(s.href, pathname) ? 'page' : undefined}
                  className="group flex items-center gap-3 rounded-btn p-2.5 text-[0.9375rem] leading-5 font-semibold text-ink transition-colors duration-200 hover:bg-ink/8 focus-visible:bg-ink/8 aria-[current]:bg-ink/8"
                >
                  <span className="grid size-10 shrink-0 place-items-center [&>svg]:size-6 rounded-btn bg-ink/6 text-blue transition duration-200 ease-in-out group-hover:scale-108 group-hover:bg-ink group-hover:text-amber group-focus-visible:bg-ink group-focus-visible:text-amber motion-reduce:transform-none">
                    <Icon name={s.icon} />
                  </span>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={to('/services')}
            onClick={hide}
            className="mt-2 flex items-center justify-between rounded-btn border-t border-ink/12 px-2.5 py-3 text-sm leading-5 font-medium text-body transition-colors duration-200 hover:text-ink"
          >
            See all services
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </li>
  )
}
