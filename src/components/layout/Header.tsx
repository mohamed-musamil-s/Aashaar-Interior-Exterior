'use client'

import { isOpen, page } from '@/lib/routes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { LogoLink } from '@/components/brand/LogoLink'
import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icons'
import { nav, serviceSections } from '@/content/site'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const path = usePathname()
  const current = (href: string) => (isOpen(href, path) ? 'page' : undefined)

  useEffect(() => {
    const onScroll = () => document.documentElement.classList.toggle('scrolled', scrollY > 40)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="bar">
      <div className="bar-in">
        <LogoLink id="nav" className="brand" logoClassName="nav-logo" />
        <nav className="main-nav" aria-label="Main">
          {nav.map(({ label, href }) =>
            label === 'Services' ? (
              <div className="has-sub" key={href}>
                <Link href={href} aria-current={current(href)}>
                  {label}
                </Link>
                <div className="sub">
                  <div>
                    {serviceSections.map((s) => (
                      <Link key={s.id} href={page(`/services#${s.id}`)}>
                        <Icon name={s.icon} />
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={href} href={href} aria-current={current(href)}>
                {label}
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
