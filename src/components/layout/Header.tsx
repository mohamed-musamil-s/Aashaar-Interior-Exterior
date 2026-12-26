'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { LogoLink } from '@/components/brand/LogoLink'
import { ButtonLink } from '@/components/ui/Button'
import { nav } from '@/content/site'
import { isOpen, page } from '@/lib/routes'
import { MobileMenu } from './MobileMenu'
import { RollText } from './RollText'
import { ServicesMenu } from './ServicesMenu'

/** The menu bar: a white card over the page. It draws in once the page scrolls, and opens downwards to show the services. */
export function Header() {
  const path = usePathname()
  const bar = useRef<HTMLElement>(null)
  const current = (href: string) => (isOpen(href, path) ? 'page' : undefined)

  useEffect(() => {
    const onScroll = () => bar.current?.toggleAttribute('data-low', scrollY > 40)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header ref={bar} className="bar">
      <div className="bar-in">
        <LogoLink id="nav" className="brand" logoClassName="nav-logo" />
        <nav className="main-nav" aria-label="Main">
          {nav.map(({ label, href }) =>
            label === 'Services' ? (
              <ServicesMenu key={href} label={label} href={href} current={current(href)} />
            ) : (
              <Link key={href} href={href} aria-current={current(href)}>
                <RollText>{label}</RollText>
              </Link>
            ),
          )}
        </nav>
        <ButtonLink href={page('/contact#quote')}>Get a Quote</ButtonLink>
        <MobileMenu path={path} />
      </div>
    </header>
  )
}
