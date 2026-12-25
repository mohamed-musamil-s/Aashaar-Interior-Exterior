/** Rain over the terrace photo: streaks that fall at different depths, and rings where they land on the floor. */
export function createRain(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const MOST = 420
  const drops = Array.from({ length: MOST }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.25 + Math.random() ** 1.6 * 0.75,
  }))
  const rings: { x: number; y: number; z: number; age: number }[] = []
  let w = 0
  let h = 0
  let owed = 0

  return {
    resize(width: number, height: number) {
      const k = Math.min(devicePixelRatio, 2)
      w = width
      h = height
      canvas.width = Math.round(w * k)
      canvas.height = Math.round(h * k)
      ctx.setTransform(k, 0, 0, k, 0, 0)
    },
    /** `horizon` is where the floor starts, as a share of the height. `gap` is in seconds. */
    draw(rain: number, horizon: number, gap: number) {
      ctx.clearRect(0, 0, w, h)
      if (rain < 0.01) return
      const size = Math.min(1.25, Math.max(0.75, h / 640))
      const slant = -0.09
      ctx.lineCap = 'round'
      for (const [i, drop] of drops.entries()) {
        if (i > MOST * rain) break
        drop.y += gap * (1.5 + drop.z * 1.9)
        if (drop.y > 1.15) {
          drop.y = -0.2 - Math.random() * 0.3
          drop.x = Math.random() * 1.2
        }
        const long = (16 + 46 * drop.z) * size
        const [x, y] = [(drop.x + slant * drop.y) * w, drop.y * h]
        ctx.strokeStyle = `rgba(226,236,248,${(0.12 + 0.34 * drop.z).toFixed(3)})`
        ctx.lineWidth = (0.6 + 1.1 * drop.z) * size
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + slant * long, y + long)
        ctx.stroke()
      }
      // Rings: flat, and larger the nearer they are
      owed += gap * rain * 90
      while (owed > 1) {
        owed--
        const z = Math.random() ** 0.7
        rings.push({ x: Math.random(), y: horizon + 0.02 + (1 - horizon) * z, z, age: 0 })
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i]
        ring.age += gap * 2.1
        if (ring.age > 1) {
          rings.splice(i, 1)
          continue
        }
        const reach = (3 + 24 * ring.z) * ring.age * size
        const fade = (1 - ring.age) * (0.3 + 0.45 * ring.z)
        ctx.strokeStyle = `rgba(235,242,250,${fade.toFixed(3)})`
        ctx.lineWidth = (0.6 + 0.8 * ring.z) * size
        ctx.beginPath()
        ctx.ellipse(ring.x * w, ring.y * h, reach, reach * (0.2 + 0.16 * ring.z), 0, 0, 7)
        ctx.stroke()
        // The splash itself
        if (ring.age < 0.35) {
          const up = Math.sin((ring.age / 0.35) * Math.PI) * 12 * ring.z * size
          ctx.beginPath()
          for (const side of [-1, 0, 1]) {
            ctx.moveTo(ring.x * w + side * 2, ring.y * h)
            ctx.lineTo(ring.x * w + side * up * 0.5, ring.y * h - up)
          }
          ctx.stroke()
        }
      }
    },
  }
}
