'use client'

import { useEffect, useRef, useState } from 'react'
import { visionMission } from '@/content/home'
import { onDwell } from '@/lib/dwell'

/** One wall in two colours. The colour being read takes more of the wall. */
export function Aims() {
  const wall = useRef<HTMLElement>(null)
  const [side, setSide] = useState<number>()

  useEffect(() => onDwell(wall.current!, (time) => setSide(time % 2)), [])

  return (
    <section className="au-aims" ref={wall} data-side={side} onPointerLeave={() => setSide(undefined)}>
      {visionMission.map(({ title, phrases }, i) => (
        <div key={title} onPointerEnter={(e) => e.pointerType === 'mouse' && setSide(i)}>
          <h2>{title}</h2>
          <p data-rise>{phrases.join(' ')}</p>
        </div>
      ))}
    </section>
  )
}
