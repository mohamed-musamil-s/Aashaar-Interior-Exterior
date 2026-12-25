'use client'

import { page } from '@/lib/routes'
import { inView } from 'motion'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'
import { hasMouse } from '@/lib/motion'
import { whenIdle } from '@/lib/when-idle'
import { loadPlayer, playLogo } from './play-logo'

type Props = {
  id: string
  className: string
  logoClassName: string
  href?: string
  /** Paint the logo each time it scrolls into view */ paintInView?: boolean
}

export function LogoLink({ id, className, logoClassName, paintInView, href = page('/') }: Props) {
  const logo = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!paintInView || !logo.current) return
    return inView(logo.current, () => void playLogo(logo.current!), { amount: 0.5 })
  }, [paintInView])

  // Ready before the first hover
  useEffect(() => (hasMouse() ? whenIdle(() => void loadPlayer()) : undefined), [])

  return (
    <Link
      className={className}
      href={href}
      aria-label="Aashaar, home"
      onPointerEnter={() => logo.current && playLogo(logo.current, 'wave')}
    >
      <Logo id={id} className={logoClassName} ref={logo} />
    </Link>
  )
}
