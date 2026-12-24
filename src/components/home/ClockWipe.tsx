'use client'

import { animate, inView } from 'motion'
import { useEffect, useRef, type PointerEvent } from 'react'
import { Photo } from '@/components/ui/Photo'
import { onDwell } from '@/lib/dwell'
import { EASE, prefersStill } from '@/lib/motion'

/** A clock face whose hand sweeps the finished terrace over the old one. */
export function ClockWipe() {
  const face = useRef<HTMLDivElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const hint = useRef<ReturnType<typeof animate> | undefined>(undefined)

  const set = (share: number) => {
    face.current?.style.setProperty('--turn', `${share * 360}deg`)
    if (range.current) range.current.value = String(Math.round(share * 100))
  }

  useEffect(() => {
    if (prefersStill()) return set(0.6)
    const sweep = () => {
      hint.current?.stop()
      hint.current = animate(0, 1, { duration: 2.6, ease: EASE, onUpdate: (v: number) => set(v * 0.72) })
    }
    const stop = inView(face.current!, sweep, { amount: 0.6 })
    const leave = onDwell(face.current!, (time) => time || sweep())
    return () => {
      stop()
      leave()
      hint.current?.stop()
    }
  }, [])

  const point = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      hint.current?.stop()
      e.currentTarget.setPointerCapture(e.pointerId)
    } else if (!e.buttons) return
    const box = e.currentTarget.getBoundingClientRect()
    const angle = Math.atan2(e.clientX - box.left - box.width / 2, box.top + box.height / 2 - e.clientY)
    set((((angle / (Math.PI * 2)) % 1) + 1) % 1)
  }

  return (
    <div className="clock" data-rise>
      <div className="clock-face" ref={face} data-cursor="Drag" onPointerDown={point} onPointerMove={point}>
        <div className="clock-photo">
          <Photo name="terrace-before" alt="Terrace with worn red tiles" sizes="(max-width: 640px) 200vw, 80vw" />
          <Photo
            className="swept"
            name="terrace-after"
            alt="The terrace after a pale protective coating"
            sizes="(max-width: 640px) 200vw, 80vw"
          />
        </div>
        <svg viewBox="-100 -100 200 200" aria-hidden="true">
          {Array.from({ length: 60 }, (_, i) => (
            <path key={i} d={i % 5 ? 'M0-97V-94' : 'M0-98V-91'} transform={`rotate(${i * 6})`} strokeWidth={i % 5 ? 0.6 : 1.4} />
          ))}
        </svg>
        <i className="hand" />
      </div>
      <div className="clock-range">
        <span>Start</span>
        <input
          ref={range}
          type="range"
          min="0"
          max="100"
          defaultValue="0"
          aria-label="Time spent on the job, from start to finish"
          onInput={(e) => {
            hint.current?.stop()
            set(Number(e.currentTarget.value) / 100)
          }}
        />
        <span>Finish</span>
      </div>
    </div>
  )
}
