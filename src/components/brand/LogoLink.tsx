'use client'

import { inView } from 'motion'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'
import { playLogo } from './play-logo'

type Props = {
  id: string
  className: string
  logoClassName: string
  /** Paint the logo each time it scrolls into view */ paintInView?: boolean
}

export function LogoLink({ id, className, logoClassName, paintInView }: Props) {
  const logo = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!paintInView || !logo.current) return
    return inView(logo.current, () => void playLogo(logo.current!), { amount: 0.5 })
  }, [paintInView])

  return (
    <Link
      className={className}
      href="/"
      aria-label="Aashaar, home"
      onPointerEnter={() => logo.current && playLogo(logo.current, 'arrow')}
    >
      <Logo id={id} className={logoClassName} ref={logo} />
    </Link>
  )
}
