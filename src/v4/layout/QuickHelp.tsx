'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Icon, WhatsAppIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { isOpen } from '@/lib/routes'
import { QuoteForm } from '../form/QuoteForm'
import { services } from '../services'

const cell =
  'group relative grid size-12 cursor-pointer place-items-center transition-colors duration-200 outline-offset-[-5px] hover:bg-ink-700 sm:size-14 [&>svg]:size-6'
const label =
  'pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 translate-x-2 rounded-btn bg-ink px-3 py-2 text-sm leading-5 font-semibold whitespace-nowrap text-white opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-sm:hidden'

/**
 * Two quick buttons at the edge of the screen: the quote form, in a drawer that swings in like a door, and WhatsApp.
 * They stay away while the hero or the contact section, which have their own controls, is on screen, and at the footer,
 * whose links they would cover.
 */
export function QuickHelp() {
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState(false)
  const [round, setRound] = useState(0) // a fresh form each time the drawer opens
  const service = services.find((s) => isOpen(s.href, path))?.name

  useEffect(() => {
    // Watched by the browser, so nothing has to be measured while the page scrolls
    const over = new Set<Element>()
    let past = false
    const show = () => setShown(past && !over.size)
    const watch = (selector: string, rootMargin: string) => {
      const el = document.querySelector(selector)
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) over[e.isIntersecting ? 'add' : 'delete'](e.target)
          show()
        },
        { rootMargin },
      )
      if (el) io.observe(el)
      return () => io.disconnect()
    }
    const stop = [watch('#contact', '-30% 0px -15% 0px'), watch('footer', '0px 0px -24px 0px')]
    const check = () => {
      if (past === scrollY > innerHeight * 0.9) return
      past = !past
      show()
    }
    check()
    addEventListener('scroll', check, { passive: true })
    addEventListener('resize', check)
    return () => {
      stop.forEach((end) => end())
      removeEventListener('scroll', check)
      removeEventListener('resize', check)
    }
  }, [path])

  return (
    <aside aria-label="Quick contact">
      <div
        inert={!shown}
        className={`on-dark fixed right-0 bottom-6 z-40 divide-y divide-ink-500 rounded-l-panel border border-r-0 border-ink-500 bg-ink text-amber shadow-[0_12px_32px_-12px_rgb(17_40_75/0.6)] transition duration-500 ease-soft motion-reduce:transition-none sm:bottom-10 ${shown ? '' : 'translate-x-full opacity-0'}`}
      >
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className={`${cell} rounded-tl-panel`}
        >
          <Icon name="talk" />
          <span className="sr-only">Get a quote</span>
          <span aria-hidden className={label}>
            Get a quote
          </span>
        </button>
        <SmartLink href={site.whatsapp} className={`${cell} rounded-bl-panel`}>
          <WhatsAppIcon />
          <span className="sr-only">Chat on WhatsApp</span>
          <span aria-hidden className={label}>
            Chat on WhatsApp
          </span>
        </SmartLink>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="drawer-title"
        onClose={() => setRound((r) => r + 1)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="drawer"
      >
        <div className="flex h-full flex-col bg-white text-body">
          <div className="on-dark flex items-start justify-between gap-6 bg-ink px-6 pt-7 pb-6 sm:px-9">
            <div>
              <h2 id="drawer-title" className="text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-white">
                Get a <span className="text-amber">quote</span>
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-6 text-pretty text-mist">
                Tell us what you need. Your message opens in your own WhatsApp or email, ready to send.
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="-mt-1 -mr-3 min-h-11 shrink-0 cursor-pointer rounded-btn px-3 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Close
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-7 sm:px-9">
            <QuoteForm key={`${round}${service}`} service={service} />
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line bg-paper px-6 py-4 sm:px-9">
            <span className="text-sm leading-5">Prefer to talk?</span>
            <a href={`tel:${site.tel}`} className="text-lg font-semibold text-ink underline-offset-4 hover:underline">
              {site.phone}
            </a>
          </div>
        </div>
      </dialog>
    </aside>
  )
}
