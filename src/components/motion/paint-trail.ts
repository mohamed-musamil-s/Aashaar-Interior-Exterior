/** Sampled from the logo file: arrow, second A, first A. Side by side they make the rainbow. */
export const LOGO_COLOURS = ['#f74644', '#f0a82c', '#309161', '#45bacd', '#1c9dd6', '#3061ad']

const BRISTLES = LOGO_COLOURS.length
const WIDE = 34
const THIN = 7
const MAX_DABS = 240

/** One touch of the brush. x and y are page positions, so paint stays put while the page scrolls. */
type Dab = { x: number; y: number; nx: number; ny: number; size: number; life: number; born: number; run: number }

/** A droplet thrown up by a click. */
type Drop = { x: number; y: number; vx: number; vy: number; r: number; colour: string; born: number }
const DROP_LIFE = 620

/**
 * Paint left behind by the cursor: one stripe per logo colour, laid side by side across the brush.
 * As a stroke dries, its stripes thin out and part like dry bristles. Nothing runs once the paint is gone.
 */
export function createPaintTrail(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  let strokes: Dab[][] = []
  let drops: Drop[] = []
  let size = THIN
  let frame = 0

  const fit = () => {
    const ratio = Math.min(devicePixelRatio, 2)
    canvas.width = innerWidth * ratio
    canvas.height = innerHeight * ratio
    ctx.scale(ratio, ratio)
    ctx.lineCap = 'round'
  }
  fit()
  canvas.hidden = true
  addEventListener('resize', fit)

  const drawStroke = (dabs: Dab[], now: number) => {
    for (let b = 0; b < BRISTLES; b++) {
      const across = (b - (BRISTLES - 1) / 2) / BRISTLES
      const thirst = 1 + 0.3 * Math.abs(Math.sin(b * 2.4 + 1)) // some bristles run dry sooner
      const at = (d: Dab) => {
        const offset = d.size * (across + 0.02 * Math.sin(d.run * 0.035 + b * 2.1))
        return [d.x + d.nx * offset - scrollX, d.y + d.ny * offset - scrollY]
      }
      ctx.strokeStyle = LOGO_COLOURS[b]
      for (let i = 1; i < dabs.length; i++) {
        const d = dabs[i]
        const wet = 1 - Math.min(1, ((now - d.born) / d.life) * thirst) ** 1.7
        if (wet <= 0.02) continue
        const [x0, y0] = at(dabs[Math.max(0, i - 2)])
        const [x1, y1] = at(dabs[i - 1])
        const [x2, y2] = at(d)
        // Curving through the midpoints keeps fast strokes smooth
        ctx.lineWidth = ((d.size * 1.3) / BRISTLES) * wet
        ctx.beginPath()
        ctx.moveTo((x0 + x1) / 2, (y0 + y1) / 2)
        ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2)
        if (i === dabs.length - 1) ctx.lineTo(x2, y2)
        ctx.stroke()
      }
    }
  }

  const drawDrop = (d: Drop, now: number) => {
    const t = (now - d.born) / DROP_LIFE
    const eased = 1 - (1 - t) ** 3
    ctx.fillStyle = d.colour
    ctx.beginPath()
    ctx.arc(d.x + d.vx * eased - scrollX, d.y + d.vy * eased + 26 * t * t - scrollY, d.r * (1 - t * t), 0, 7)
    ctx.fill()
  }

  const wake = () => {
    if (frame) return
    canvas.hidden = false
    frame = requestAnimationFrame(draw)
  }

  const draw = (now: number) => {
    ctx.clearRect(0, 0, innerWidth, innerHeight)
    strokes = strokes
      .map((dabs) => {
        const firstWet = dabs.findIndex((d) => now - d.born < d.life)
        return firstWet < 0 ? [] : dabs.slice(Math.max(0, firstWet - 2))
      })
      .filter((dabs) => dabs.length)
    strokes.forEach((dabs) => drawStroke(dabs, now))
    drops = drops.filter((d) => now - d.born < DROP_LIFE)
    drops.forEach((d) => drawDrop(d, now))
    frame = strokes.length || drops.length ? requestAnimationFrame(draw) : 0
    canvas.hidden = !frame // an empty full-window layer still costs slower computers time
  }

  return {
    /** Adds paint at a viewport position. `wide` presses the brush down. */
    paint(clientX: number, clientY: number, wide: boolean) {
      const x = clientX + scrollX
      const y = clientY + scrollY
      const now = performance.now()
      let stroke = strokes.at(-1)
      let last = stroke?.at(-1)
      // A pause lifts the brush, so the next movement starts a new stroke. A pressed brush stays down longer.
      if (!stroke || !last || now - last.born > (wide ? 700 : 140)) {
        size = wide ? size : THIN * 0.4
        stroke = []
        strokes.push(stroke)
        last = undefined
      }
      const dx = last ? x - last.x : 1
      const dy = last ? y - last.y : 0
      const step = Math.hypot(dx, dy)
      if (last && step < 3) return
      let nx = -dy / step
      let ny = dx / step
      if (last && stroke.length > 1) {
        // Turn gradually. The bristles never swap sides, even when the hand reverses.
        const side = nx * last.nx + ny * last.ny < 0 ? -1 : 1
        nx = last.nx * 0.7 + nx * side * 0.3
        ny = last.ny * 0.7 + ny * side * 0.3
        const length = Math.hypot(nx, ny) || 1
        nx /= length
        ny /= length
      }
      size += ((wide ? WIDE : THIN) - size) * 0.16
      stroke.push({ x, y, nx, ny, size, life: wide ? 1700 : 480, born: now, run: (last?.run ?? 0) + step })
      if (stroke.length > MAX_DABS) stroke.shift()
      wake()
    },
    /** A click flicks a few drops of paint off the brush. */
    splash(clientX: number, clientY: number) {
      const now = performance.now()
      LOGO_COLOURS.forEach((colour, i) => {
        const angle = (i / BRISTLES) * Math.PI * 2 + Math.random() * 0.7
        const reach = 16 + Math.random() * 20
        const vx = Math.cos(angle) * reach
        const vy = Math.sin(angle) * reach
        drops.push({ x: clientX + scrollX, y: clientY + scrollY, vx, vy, r: 2.5 + Math.random() * 2.5, colour, born: now })
      })
      wake()
    },
    destroy() {
      cancelAnimationFrame(frame)
      removeEventListener('resize', fit)
    },
  }
}
