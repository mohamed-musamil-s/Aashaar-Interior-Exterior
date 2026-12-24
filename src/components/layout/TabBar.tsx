'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon, WhatsAppIcon, type IconName } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'

const tabs: { label: string; href: string; icon: IconName }[] = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'Works', href: '/works', icon: 'works' },
  { label: 'Services', href: '/services', icon: 'roller' },
  { label: 'Contact', href: '/contact', icon: 'mail' },
]

/** Phone only: the four pages within thumb reach, with WhatsApp in the middle. */
export function TabBar() {
  const path = usePathname()
  const tab = ({ label, href, icon }: (typeof tabs)[number]) => (
    <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}>
      <Icon name={icon} />
      {label}
    </Link>
  )
  return (
    <nav className="dock" aria-label="Quick links">
      {tabs.slice(0, 2).map(tab)}
      <SmartLink className="dock-chat" href={site.whatsapp} aria-label="Chat with Aashaar on WhatsApp">
        <WhatsAppIcon />
      </SmartLink>
      {tabs.slice(2).map(tab)}
    </nav>
  )
}
