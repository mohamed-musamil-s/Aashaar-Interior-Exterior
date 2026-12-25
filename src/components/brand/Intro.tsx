'use client'

import { animate } from 'motion'
import { useEffect, useRef } from 'react'
import { EASE } from '@/lib/motion'
import { LIFTED } from '@/lib/splash'
import { Logo } from './Logo'
import { playLogo } from './play-logo'

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

/** First visit in a session: the logo is painted large, then settles into the menu bar. Any input skips it.
 * `visit` is the name the session remembers it by, `target` the logo in the menu bar. */
export function Intro({ visit = 'intro', target = '.nav-logo' }: { visit?: string; target?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const logo = useRef<SVGSVGElement>(null)
  const played = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.ready = '' // tells the safety timer in the document head that scripts are running
    if (played.current) return
    played.current = true
    if (!root.classList.contains('intro-on')) return

    const run = async () => {
      const cover = box.current!
      const big = logo.current!
      const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const
      let skip = () => {}
      const skipped = new Promise<void>((done) => (skip = done))
      events.forEach((name) => addEventListener(name, skip, { once: true, passive: true }))
      await Promise.race([playLogo(big).then(() => wait(140)), skipped])
      events.forEach((name) => removeEventListener(name, skip))

      const from = big.getBoundingClientRect()
      const to = document.querySelector(target)!.getBoundingClientRect()
      const x = to.left + to.width / 2 - (from.left + from.width / 2)
      const y = to.top + to.height / 2 - (from.top + from.height / 2)
      root.classList.add('opening') // the page entrance starts underneath
      dispatchEvent(new Event(LIFTED))
      animate(cover, { backgroundColor: ['rgba(245,244,239,1)', 'rgba(245,244,239,0)'] }, { duration: 0.55, ease: 'easeOut' })
      await animate(big, { x: [0, x], y: [0, y], scale: [1, to.height / from.height] }, { duration: 0.8, ease: EASE }).finished
      root.classList.remove('intro-on', 'opening')
      try {
        sessionStorage[visit] = '1'
      } catch {}
    }
    run().catch(() => {
      root.classList.remove('intro-on', 'opening')
      dispatchEvent(new Event(LIFTED))
    })
  }, [visit, target])

  return (
    <div className="intro" ref={box} aria-hidden="true">
      <Logo id="intro" className="intro-logo" ref={logo} />
    </div>
  )
}
