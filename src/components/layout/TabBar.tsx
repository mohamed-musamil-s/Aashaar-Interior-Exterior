'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Icon, WhatsAppIcon, type IconName } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'

const tabs: { label: string; href: string; icon: IconName }[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Works', href: '/works', icon: 'works' },
  { label: 'Services', href: '/services', icon: 'roller' },
  { label: 'Contact', href: '/contact', icon: 'mail' },
]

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
      if (now - last < 150) {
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
    <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}>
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
