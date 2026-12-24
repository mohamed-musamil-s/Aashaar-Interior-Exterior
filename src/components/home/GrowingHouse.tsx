'use client'

import { inView } from 'motion'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Photo } from '@/components/ui/Photo'
import { projectWall } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'

const SIZES = [
  { label: 'One room', cols: 1, rows: 1 },
  { label: 'A whole home', cols: 2, rows: 2 },
  { label: 'A whole building', cols: 4, rows: 3 },
]

/** One project photo that divides into a home, then a building, as the job gets bigger. */
export function GrowingHouse({ children }: { children: ReactNode }) {
  const [size, setSize] = useState(0)
  const house = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const choose = (value: number) => {
    timers.current.forEach(clearTimeout)
    setSize(value)
  }
  useEffect(() => {
    const waiting = timers.current
    const stop = inView(
      house.current!,
      () => {
        if (prefersStill()) return setSize(2)
        waiting.push(
          setTimeout(() => setSize(1), 900),
          setTimeout(() => setSize(2), 2500),
        )
      },
      { amount: 0.5 },
    )
    const leave = onDwell(house.current!, () => setSize((now) => (now + 1) % SIZES.length))
    return () => {
      stop()
      leave()
      waiting.forEach(clearTimeout)
    }
  }, [])

  const { cols, rows } = SIZES[size]
  return (
    <>
      <div className="bf-side">
        {children}
        <div className="sizes" role="group" aria-label="Size of the job">
          {SIZES.map(({ label }, i) => (
            <button key={label} aria-pressed={i === size} onClick={() => choose(i)}>
              <i style={{ '--n': i + 1 } as CSSProperties} />
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="house" ref={house} data-size={size}>
        {projectWall.map(({ img, alt }, i) => {
          const shown = i < cols * rows
          // Rooms that are not needed yet wait, shrunk, in their place in the full building
          const [c, r] = shown ? [cols, rows] : [4, 3]
          const place = {
            left: `${((i % c) * 100) / c}%`,
            top: `${(Math.floor(i / c) * 100) / r}%`,
            width: `${100 / c}%`,
            height: `${100 / r}%`,
            '--wait': `${(i % 5) * 60}ms`,
          } as CSSProperties
          return (
            <div key={img} style={place} data-shown={shown || undefined}>
              <Photo name={img} alt={alt} sizes={i ? '(max-width: 640px) 50vw, 30vw' : '(max-width: 640px) 100vw, 60vw'} />
            </div>
          )
        })}
      </div>
    </>
  )
}
