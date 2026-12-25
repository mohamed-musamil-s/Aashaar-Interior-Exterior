'use client'

import { useEffect, useRef } from 'react'
import { useStill } from './use-still'

const COLS = 13
const ROWS = 9
/** A steady pseudo-random number per plot, so the street looks the same on every visit. */
const pick = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

/**
 * A plan of the town. Buildings rise where the mouse passes and all of them rise when the
 * section's button is hovered or focused; on touch screens a slow wave does the same.
 */
export function GrowingPlots({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const still = useStill()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    const section = canvas?.closest('section')
    if (!canvas || !ctx || !section) return
    const plots = Array.from({ length: COLS * ROWS }, (_, i) => {
      const c = i % COLS
      const r = Math.floor(i / COLS)
      const road = c % 5 === 4 || r % 4 === 3
      return { c, r, road, tall: road ? 0 : 0.35 + pick(i) * 1.5, inset: 0.1 + pick(i + 400) * 0.1, lit: pick(i + 900), h: 0 }
    }).sort((a, b) => a.c + a.r - (b.c + b.r))
    let w = 0
    let h = 0
    let unit = 0 // half the width of a plot
    let ox = 0
    let oy = 0
    let raf = 0
    let near = false
    let last = 0
    let wake = 0 // 0…1: the button is hovered or focused
    let wakeTo = 0
    const mouse = { x: 0, y: 0, on: false }

    const point = (c: number, r: number, z: number): [number, number] => [
      ox + (c - r) * unit,
      oy + (c + r) * unit * 0.5 - z * unit,
    ]
    const face = (points: [number, number][], fill: string, line: string) => {
      ctx.beginPath()
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      ctx.strokeStyle = line
      ctx.stroke()
    }
    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      wake += (wakeTo - wake) * (1 - Math.exp(-dt * 4))
      for (const p of plots) {
        const [x, y] = point(p.c + 0.5, p.r + 0.5, 0)
        let to = 0.1
        if (mouse.on) {
          const d = Math.hypot(x - mouse.x, (y - mouse.y) * 1.7) / (unit * 4.6)
          to = Math.max(to, Math.exp(-d * d))
        } else {
          const wave = Math.sin((p.c - p.r * 0.4) * 0.55 - t * 0.7)
          to = Math.max(to, wave * wave * wave * 0.9)
        }
        to = Math.max(to, Math.min(Math.max(wake * 1.9 - (p.c + p.r) * 0.05, 0), 1))
        p.h += ((still ? 0.75 : to) - p.h) * (still ? 1 : 1 - Math.exp(-dt * 5))
        if (p.road) continue
        const a = p.inset
        const [c0, c1, r0, r1] = [p.c + a, p.c + 1 - a, p.r + a, p.r + 1 - a]
        const z = p.tall * p.h * 1.5
        const line = `rgba(245,169,48,${0.22 + p.h * 0.6})`
        // The plot itself
        face(
          [
            point(p.c + 0.03, p.r + 0.03, 0),
            point(p.c + 0.97, p.r + 0.03, 0),
            point(p.c + 0.97, p.r + 0.97, 0),
            point(p.c + 0.03, p.r + 0.97, 0),
          ],
          'rgba(30,58,104,.55)',
          'rgba(245,169,48,.2)',
        )
        if (z < 0.12) continue
        face([point(c0, r1, 0), point(c1, r1, 0), point(c1, r1, z), point(c0, r1, z)], '#234a86', line)
        face([point(c1, r1, 0), point(c1, r0, 0), point(c1, r0, z), point(c1, r1, z)], '#183665', line)
        face([point(c0, r0, z), point(c1, r0, z), point(c1, r1, z), point(c0, r1, z)], '#3a6db5', line)
        // Lit windows, floor by floor
        for (let f = 0; f * 0.42 + 0.36 < z; f++)
          for (let k = 0; k < 2; k++) {
            if (pick(p.lit * 977 + f * 13 + k) < 0.35) continue
            const c = c0 + (c1 - c0) * (0.2 + k * 0.38)
            const e = (c1 - c0) * 0.22
            const b = 0.12 + f * 0.42
            ctx.fillStyle = `rgba(255,214,140,${0.25 + p.h * 0.65})`
            ctx.beginPath()
            ;[point(c, r1, b), point(c + e, r1, b), point(c + e, r1, b + 0.2), point(c, r1, b + 0.2)].forEach(([px, py], i) =>
              i ? ctx.lineTo(px, py) : ctx.moveTo(px, py),
            )
            ctx.fill()
          }
      }
    }
    const frame = (time: number) => {
      raf = near && !still ? requestAnimationFrame(frame) : 0
      const dt = Math.min((time - last) / 1000, 0.05)
      last = time
      draw(time / 1000, dt)
    }
    const size = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      unit = Math.max(w / (COLS + ROWS) / 0.86, h / 11)
      ox = w / 2 - ((COLS - ROWS) / 2) * unit
      oy = h / 2 - ((COLS + ROWS) / 4) * unit + unit * 0.5
      if (still) draw(0, 0)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      // Beside the plan, over the text, the wave carries on.
      mouse.on = mouse.x > 0
    }
    const leave = () => {
      mouse.on = false
    }
    const wakeOn = () => {
      wakeTo = 1
    }
    const wakeOff = () => {
      wakeTo = 0
    }
    const button = section.querySelector('a')
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting
      if (near && !raf && !still) raf = requestAnimationFrame(frame)
    })
    const resize = new ResizeObserver(size)
    size()
    io.observe(canvas)
    resize.observe(canvas)
    section.addEventListener('pointermove', move)
    section.addEventListener('pointerleave', leave)
    for (const n of ['pointerenter', 'focus']) button?.addEventListener(n, wakeOn)
    for (const n of ['pointerleave', 'blur']) button?.addEventListener(n, wakeOff)
    return () => {
      near = false
      cancelAnimationFrame(raf)
      io.disconnect()
      resize.disconnect()
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
      for (const n of ['pointerenter', 'focus']) button?.removeEventListener(n, wakeOn)
      for (const n of ['pointerleave', 'blur']) button?.removeEventListener(n, wakeOff)
    }
  }, [still])

  return <canvas ref={ref} aria-hidden className={className} />
}
