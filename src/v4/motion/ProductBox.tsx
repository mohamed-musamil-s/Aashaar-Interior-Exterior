'use client'

import { useInView } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'
import { Photo } from '@/components/ui/Photo'
import type { ImageName } from '@/lib/images'
import { Unfold } from './Unfold'

const COLOURS = ['blue', 'ink', 'amber', 'sky'] as const

/**
 * A product in an open box with real depth. The box turns to follow the mouse while the product steps forward into the
 * light. By touch the same happens as the box passes the middle of the screen, and from the keyboard when a link inside
 * has the focus. Styles: `.crate` in v4.css.
 */
export function ProductBox({ name, alt, index, children }: { name: ImageName; alt: string; index: number; children: ReactNode }) {
  const root = useRef<HTMLLIElement>(null)
  const middle = useInView(root, { margin: '-40% 0px -40% 0px' })

  const turn = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const { style } = e.currentTarget
    style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 46}deg`)
    style.setProperty('--rx', `${-7 + (0.5 - (e.clientY - box.top) / box.height) * 24}deg`)
  }
  const rest = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty('--ry')
    e.currentTarget.style.removeProperty('--rx')
  }

  return (
    <li ref={root} className="crate-item flex flex-col" data-middle={middle || undefined}>
      <Unfold className="crate" amount={0.4}>
        <div className="crate-stage" data-colour={COLOURS[index % COLOURS.length]} onPointerMove={turn} onPointerLeave={rest}>
          <div className="crate-box">
            <i aria-hidden className="crate-back" />
            <i aria-hidden className="crate-left" />
            <i aria-hidden className="crate-right" />
            <i aria-hidden className="crate-top" />
            <i aria-hidden className="crate-floor" />
            <Photo name={name} alt={alt} sizes="20rem" className="crate-product" style={{ background: 'none' }} />
            <i aria-hidden className="crate-rim" />
          </div>
        </div>
      </Unfold>
      {children}
    </li>
  )
}
