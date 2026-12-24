'use client'

import { inView } from 'motion'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { materials } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { beats, follow, prefersStill } from '@/lib/motion'

const STEP = 360 / materials.length

/** Tools and materials on a ring that turns by itself and can be spun by hand. */
export function MaterialRing() {
  const ring = useRef<HTMLDivElement>(null)
  const nudge = useRef<(steps: number) => void>(() => {})

  useEffect(() => {
    const el = ring.current!
    const area = el.parentElement!
    const items = [...el.children] as HTMLElement[]
    const drift = prefersStill() ? 0 : -0.09
    const events = new AbortController()
    const on = { signal: events.signal }
    let angle = 0
    let speed = drift
    let goal: number | null = null
    let held: { x: number; angle: number } | null = null
    let frame = 0

    const draw = () => {
      el.style.setProperty('--angle', `${angle}deg`)
      items.forEach((item, i) => {
        const facing = Math.cos(((angle + i * STEP) * Math.PI) / 180)
        item.style.setProperty('--dim', String(Math.max(0, 0.5 - facing * 0.55)))
      })
    }
    let last = 0
    const tick = (now: number) => {
      const gap = now - last
      last = now
      if (goal !== null) {
        angle += (goal - angle) * follow(0.1, gap)
        if (Math.abs(goal - angle) < 0.05) goal = null
      } else if (!held) {
        speed += (drift - speed) * follow(0.04, gap)
        angle += speed * beats(gap)
      }
      draw()
      frame = requestAnimationFrame(tick)
    }
    nudge.current = (steps) => {
      goal = Math.round((goal ?? angle) / STEP + steps) * STEP
      speed = drift
    }
    area.addEventListener(
      'pointerdown',
      (e) => {
        if ((e.target as Element).closest('button')) return
        held = { x: e.clientX, angle }
        goal = null
        area.setPointerCapture(e.pointerId)
      },
      on,
    )
    area.addEventListener(
      'pointermove',
      (e) => {
        if (!held) return
        const next = held.angle + (e.clientX - held.x) * 0.28
        speed = Math.max(-6, Math.min(6, next - angle))
        angle = next
      },
      on,
    )
    for (const type of ['pointerup', 'pointercancel']) area.addEventListener(type, () => (held = null), on)
    draw()
    const stop = inView(area, () => {
      last = performance.now()
      frame = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(frame)
    })
    const leave = onDwell(area, () => held || nudge.current(-2))
    return () => {
      stop()
      leave()
      cancelAnimationFrame(frame)
      events.abort()
    }
  }, [])

  return (
    <div className="ring-area" data-cursor="Spin">
      <div className="ring-turn" ref={ring}>
        {materials.map(({ img, alt }, i) => (
          <div key={img} style={{ '--at': `${i * STEP}deg` } as CSSProperties}>
            <Photo name={img} alt={alt} sizes="(max-width: 1000px) 260px, 18vw" draggable={false} />
          </div>
        ))}
      </div>
      <div className="ring-nav">
        <button aria-label="Turn the ring left" onClick={() => nudge.current(1)}>
          <Icon name="left" />
        </button>
        <button aria-label="Turn the ring right" onClick={() => nudge.current(-1)}>
          <Icon name="right" />
        </button>
      </div>
    </div>
  )
}
