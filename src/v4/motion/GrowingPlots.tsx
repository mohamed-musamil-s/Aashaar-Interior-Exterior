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

/** Coats of paint: the wall in the light, the wall in the shade, the roof. */
const COATS = [
  ['#f5f4ef', '#bcc7d6', '#ffffff'],
  ['#f5a930', '#b97a1b', '#ffcf86'],
  ['#8fb0da', '#5b80b4', '#bfd3ee'],
  ['#fae0b4', '#cba96f', '#fff2d9'],
]
const BARE = ['#234a86', '#183665', '#3a6db5']

/**
 * A plan of a bare town that a paint roller travels over. Houses rise under it and take a coat of paint, which runs down
 * from the roof; the next visit brings another colour. The roller follows the mouse, or finds its own way without one, and
 * hovering or focusing the section's button paints the whole town.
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
      return {
        c,
        r,
        road,
        tall: road ? 0 : 0.35 + pick(i) * 1.5,
        inset: 0.1 + pick(i + 400) * 0.1,
        lit: pick(i + 900),
        h: 0,
        coat: 1,
        now: -1,
        old: -1,
        away: 9,
        busy: false,
      }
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
    const roller = { x: 0, y: 0, turn: 0, colour: 0, hue: 0 }

    const point = (c: number, r: number, z: number): [number, number] => [
      ox + (c - r) * unit,
      oy + (c + r) * unit * 0.5 - z * unit,
    ]
    const face = (points: [number, number][], fill: string, line?: string) => {
      ctx.beginPath()
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      if (!line) return
      ctx.strokeStyle = line
      ctx.stroke()
    }
    const paint = (p: (typeof plots)[number]) => {
      p.old = p.now
      p.now = (Math.floor(p.lit * 4) + p.now + 2) % COATS.length
      p.coat = 0
    }
    const drawRoller = () => {
      const size = unit * 0.95
      const [light, shade] = COATS[roller.colour]
      ctx.save()
      ctx.translate(roller.x, roller.y - unit * 1.1)
      ctx.rotate(-0.46)
      ctx.lineCap = ctx.lineJoin = 'round'
      ctx.shadowColor = 'rgba(6,16,34,.55)'
      ctx.shadowBlur = unit * 0.35
      ctx.shadowOffsetY = unit * 0.5
      // The steel arm, from the end of the sleeve round to the grip
      ctx.beginPath()
      ctx.moveTo(size * 0.9, 0)
      ctx.lineTo(size * 1.2, 0)
      ctx.lineTo(size * 1.2, size * 0.62)
      ctx.lineTo(size * 0.12, size * 0.84)
      ctx.lineTo(size * 0.12, size * 1.25)
      ctx.lineWidth = size * 0.085
      ctx.strokeStyle = '#d3dbe6'
      ctx.stroke()
      // The grip
      const grip = ctx.createLinearGradient(0, 0, size * 0.25, 0)
      grip.addColorStop(0, '#ffc566')
      grip.addColorStop(0.5, '#f5a930')
      grip.addColorStop(1, '#b06f0d')
      ctx.fillStyle = grip
      ctx.beginPath()
      ctx.roundRect(0, size * 1.18, size * 0.25, size * 1.05, size * 0.12)
      ctx.fill()
      // The wet sleeve
      const half = size * 0.3
      const sleeve = ctx.createLinearGradient(0, -half, 0, half)
      sleeve.addColorStop(0, shade)
      sleeve.addColorStop(0.32, '#ffffff')
      sleeve.addColorStop(0.5, light)
      sleeve.addColorStop(1, shade)
      ctx.fillStyle = sleeve
      ctx.beginPath()
      ctx.roundRect(-size * 0.92, -half, size * 1.84, half * 2, half * 0.45)
      ctx.fill()
      ctx.shadowColor = 'transparent'
      // Its nap, which moves as it turns
      ctx.clip()
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(17,40,75,.13)'
      for (let i = 0; i < 9; i++) {
        const a = ((i / 9 + roller.turn) % 1) * Math.PI
        ctx.beginPath()
        ctx.moveTo(-size, -Math.cos(a) * half)
        ctx.lineTo(size, -Math.cos(a) * half)
        ctx.stroke()
      }
      ctx.restore()
    }
    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      wake += (wakeTo - wake) * (1 - Math.exp(-dt * 3))
      // Without a mouse the roller wanders over the part of the plan that is not behind the text
      const tall = h > w
      const toX = mouse.on ? mouse.x : w * ((tall ? 0.5 : 0.6) + 0.32 * Math.sin(t * 0.52))
      const toY = mouse.on ? mouse.y : h * (tall ? 0.82 + 0.1 * Math.sin(t * 0.9) : 0.52 + 0.3 * Math.sin(t * 0.83 + 1))
      const pull = 1 - Math.exp(-dt * (mouse.on ? 9 : 2.2))
      const [dx, dy] = [(toX - roller.x) * pull, (toY - roller.y) * pull]
      roller.x += dx
      roller.y += dy
      roller.turn = (roller.turn + Math.hypot(dx, dy) / (unit * 3) + 1) % 1
      roller.hue += dt
      if (roller.hue > 5) {
        roller.hue = 0
        roller.colour = (roller.colour + 1) % COATS.length
      }
      for (const p of plots) {
        if (p.road) continue
        const [x, y] = point(p.c + 0.5, p.r + 0.5, 0)
        const d = still ? 9 : Math.hypot(x - roller.x, (y - roller.y) * 1.7) / unit
        const swept = wake * 1.9 - (p.c + p.r) * 0.05 > 0.6
        const under = d < 2.1 || swept
        p.away = under ? 0 : p.away + dt
        // The first time, or back after a while: another coat, in the colour that is on the roller
        if (still && p.now < 0) {
          paint(p)
          p.coat = 1
        } else if (under && !p.busy && p.coat >= 1) {
          paint(p)
          if (!swept) p.now = roller.colour
          p.busy = true
        } else if (p.away > 4) p.busy = false
        p.coat = Math.min(p.coat + dt * 1.1, 1)

        const near = Math.exp(-((d / 4.6) ** 2))
        const to = Math.max(p.now < 0 ? 0.1 : 0.62, near, swept ? 1 : 0)
        p.h += ((still ? 0.75 : to) - p.h) * (still ? 1 : 1 - Math.exp(-dt * 5))
        const a = p.inset
        const [c0, c1, r0, r1] = [p.c + a, p.c + 1 - a, p.r + a, p.r + 1 - a]
        const z = p.tall * p.h * 1.5
        const line = `rgba(245,169,48,${p.now < 0 ? 0.22 + p.h * 0.6 : 0.2})`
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
        // The walls down to `low`, then the roof
        const block = ([light, shade, roof]: string[], low: number, edge?: string) => {
          face([point(c0, r1, low), point(c1, r1, low), point(c1, r1, z), point(c0, r1, z)], light, edge)
          face([point(c1, r1, low), point(c1, r0, low), point(c1, r0, z), point(c1, r1, z)], shade, edge)
          face([point(c0, r0, z), point(c1, r0, z), point(c1, r1, z), point(c0, r1, z)], roof, edge)
        }
        block(COATS[p.old] ?? BARE, 0, line)
        if (p.now >= 0) block(COATS[p.now], z * (1 - p.coat))
        // Windows, floor by floor, some with the light on
        for (let f = 0; f * 0.42 + 0.36 < z; f++)
          for (let k = 0; k < 2; k++) {
            const on = pick(p.lit * 977 + f * 13 + k) > 0.6
            if (p.now < 0 && !on) continue
            const c = c0 + (c1 - c0) * (0.2 + k * 0.38)
            const e = (c1 - c0) * 0.22
            const b = 0.12 + f * 0.42
            face(
              [point(c, r1, b), point(c + e, r1, b), point(c + e, r1, b + 0.2), point(c, r1, b + 0.2)],
              on ? `rgba(255,214,140,${0.25 + p.h * 0.65})` : '#1a3661',
            )
          }
      }
      if (!still) drawRoller()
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
      if (!roller.x) Object.assign(roller, { x: w * 0.6, y: h * 0.5 })
      if (still) draw(0, 0)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      // Beside the plan, over the text, the roller finds its own way.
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
