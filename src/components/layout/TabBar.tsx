'use client'

import { isOpen } from '@/lib/routes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Icon, WhatsAppIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { nav, site } from '@/content/site'

// Four fit beside WhatsApp. About is in the menu.
const tabs = nav.filter(({ label }) => label !== 'About')

/** How long the page must rest before the bar comes back */
const REST = 500

/** Phone only: the four pages within thumb reach, with WhatsApp in the middle. It steps aside while the page scrolls. */
export function TabBar() {
  const path = usePathname()
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    let last = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      const now = performance.now()
      // A single jump, such as opening another page, is not scrolling
      if (now - last < 400) {
        bar.current?.setAttribute('data-away', '')
        clearTimeout(timer)
        timer = setTimeout(() => bar.current?.removeAttribute('data-away'), REST)
      }
      last = now
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      clearTimeout(timer)
    }
  }, [])

  const tab = ({ label, href, icon }: (typeof tabs)[number]) => (
    <Link key={href} href={href} aria-current={isOpen(href, path) ? 'page' : undefined}>
      <Icon name={icon} />
      {label}
    </Link>
  )
  return (
    <nav ref={bar} className="dock" aria-label="Quick links">
      {tabs.slice(0, 2).map(tab)}
      <SmartLink className="dock-chat" href={site.whatsapp} aria-label="Chat with Aashaar on WhatsApp">
        <WhatsAppIcon />
      </SmartLink>
      {tabs.slice(2).map(tab)}
    </nav>
  )
}
