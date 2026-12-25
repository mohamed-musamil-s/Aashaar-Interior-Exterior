'use client'

import { animate, inView } from 'motion'
import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { onDwell } from '@/lib/dwell'
import { photoUrl } from '@/lib/images'
import { prefersStill } from '@/lib/motion'

const COLS = 12
const ROWS = 18

type Polisher = { finish: () => void; reset: () => void }

/** Raw wood that the visitor rubs until the polished door shows. Rubbing works by mouse or finger. */
export function PolishDoor() {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const tool = useRef<Polisher | null>(null)
  const [done, setDone] = useState(0)

  useEffect(() => {
    const el = canvas.current!
    const area = box.current!
    const ctx = el.getContext('2d')!
    let raw: ImageBitmap | undefined // unpacked away from the main thread, so scrolling never waits for it
    const events = new AbortController()
    let rubbed = new Set<number>()
    let last: { x: number; y: number } | null = null
    let running: ReturnType<typeof animate> | undefined

    const cover = () => {
      const ratio = Math.min(Math.max(devicePixelRatio, 2), 3)
      const { clientWidth: w, clientHeight: h } = area
      if (!w || !raw) return
      el.width = w * ratio
      el.height = h * ratio
      ctx.scale(ratio, ratio)
      const zoom = Math.max(w / raw.width, h / raw.height)
      const [iw, ih] = [raw.width * zoom, raw.height * zoom]
      ctx.drawImage(raw, (w - iw) / 2, (h - ih) / 2, iw, ih)
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineCap = ctx.lineJoin = 'round'
      rubbed = new Set()
      last = null
      setDone(0)
    }

    const rub = (x: number, y: number) => {
      const { clientWidth: w, clientHeight: h } = area
      const from = last ?? { x, y }
      const size = w * 0.24
      // A soft edge first, then the clean middle
      for (const [width, alpha] of [
        [size * 1.25, 0.25],
        [size, 1],
      ]) {
        ctx.globalAlpha = alpha
        ctx.lineWidth = width
        ctx.beginPath()
        ctx.moveTo(from.x, from.y)
        ctx.lineTo(x, y)
        ctx.stroke()
      }
      last = { x, y }
      const reach = size / 2
      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          if (Math.hypot(((c + 0.5) * w) / COLS - x, ((r + 0.5) * h) / ROWS - y) < reach) rubbed.add(r * COLS + c)
        }
      }
      setDone(Math.round((rubbed.size / (COLS * ROWS)) * 100))
    }

    /** Rubs along a zigzag from `top` to `bottom`, both shares of the height. */
    const zigzag = (top: number, bottom: number, turns: number, duration: number) => {
      running?.stop()
      last = null
      running = animate(0, 1, {
        duration,
        ease: 'linear',
        onUpdate: (t: number) => {
          const wave = Math.abs(((t * turns) % 2) - 1)
          rub(area.clientWidth * (0.02 + wave * 0.96), area.clientHeight * (top + (bottom - top) * t))
        },
        onComplete: () => (last = null),
      })
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && !e.buttons) return
      running?.stop()
      const at = area.getBoundingClientRect()
      rub(e.clientX - at.left, e.clientY - at.top)
    }
    const on = { signal: events.signal }
    area.addEventListener('pointermove', move, on)
    area.addEventListener('pointerdown', move, on)
    for (const type of ['pointerleave', 'pointerup', 'pointercancel']) area.addEventListener(type, () => (last = null), on)

    let stop = () => {}
    let width = 0
    const resize = new ResizeObserver(() => {
      if (area.clientWidth === width) return
      width = area.clientWidth
      cover()
    })
    const prepare = async () => {
      const file = await fetch(photoUrl('door-before', 800)).then((answer) => answer.blob())
      raw = await createImageBitmap(file)
      if (events.signal.aborted) return
      resize.observe(area)
      // A first rub, to show what the door does
      if (!prefersStill()) stop = inView(area, () => zigzag(0.3, 0.55, 3, 1.3), { amount: 0.5 })
    }
    // Without the raw photo, the polished door simply shows
    const near = inView(area, () => void prepare().catch(() => {}), { margin: '600px' })
    tool.current = {
      finish: () => (prefersStill() ? (ctx.clearRect(0, 0, el.width, el.height), setDone(100)) : zigzag(0, 1, 13, 2)),
      reset: () => {
        running?.stop()
        cover()
      },
    }
    // Staying here finishes the door
    const leave = onDwell(area, (time) => time || !raw || zigzag(0, 1, 13, 2.4))
    return () => {
      running?.stop()
      leave()
      near()
      stop()
      resize.disconnect()
      events.abort()
    }
  }, [])

  const finished = done >= 88
  return (
    <div className="polish" data-rise>
      <div className="polish-door" ref={box} data-cursor="Polish" data-done={finished || undefined}>
        <Photo
          name="door-after"
          alt="Panelled front door after polishing, a deep teak colour"
          sizes="(max-width: 640px) 100vw, 45vw"
        />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="polish-bar">
        <span>
          <b>{finished ? 100 : done}%</b> polished
        </span>
        <button onClick={() => (finished ? tool.current?.reset() : tool.current?.finish())}>
          {finished ? 'Start again' : 'Finish the door'}
        </button>
      </div>
    </div>
  )
}
