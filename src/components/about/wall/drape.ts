import { dice, mix } from './plan'

/** A soft-edged box, or an upright cylinder, that cloth can lie on. */
export type Solid = { at: number[]; half: number[]; soft: number; round?: boolean }

export type Sheet = {
  /** Points across and along */
  size: [number, number]
  /** Metres */
  width: number
  length: number
  middle: [x: number, y: number, z: number]
  solids: Solid[]
  /** Where someone holds it while it comes down: a point across and along, from 0 to 1, and where that point ends */
  held: { at: [number, number]; to: [x: number, y: number, z: number] }[]
  /** Which way the sheet is pulled off */
  away: [x: number, y: number, z: number]
  seed: number
}

export const FALL = 2.1
export const PULL = 1.35
export const RATE = 30
const EVERY = 2 // steps for each picture that is kept

/**
 * Works out how a real sheet falls over the furniture and how it comes off again. It is a lot of arithmetic, so it runs
 * in the background (see drape-worker.ts) and the page never waits for it.
 */
export function drape({ size: [nx, ny], width, length, middle, solids, held, away, seed }: Sheet) {
  const count = nx * ny
  const now = new Float32Array(count * 3)
  const old = new Float32Array(count * 3)
  const roll = dice(seed)
  const [px, py] = [roll() * 6, roll() * 6]
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const at = (j * nx + i) * 3
      const [u, v] = [i / (nx - 1) - 0.5, j / (ny - 1) - 0.5]
      now[at] = middle[0] + u * width * 0.94
      now[at + 1] =
        middle[1] + Math.sin(u * 7 + px) * 0.07 + Math.sin(v * 8 + py + u * 3) * 0.08 + (roll() - 0.5) * 0.012 - u * u * 0.5
      now[at + 2] = middle[2] + v * length * 0.94
      old[at] = now[at]
      old[at + 1] = now[at + 1] + 0.018 // already on its way down
      old[at + 2] = now[at + 2]
    }

  const pairs: number[] = []
  const spans: number[] = []
  const give: number[] = []
  const [dx, dy] = [width / (nx - 1), length / (ny - 1)]
  const tie = (i: number, j: number, a: number, b: number, firm: number) => {
    if (i + a < 0 || i + a >= nx || j + b >= ny) return
    pairs.push((j * nx + i) * 3, ((j + b) * nx + i + a) * 3)
    spans.push(Math.hypot(a * dx, b * dy))
    give.push(firm)
  }
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      tie(i, j, 1, 0, 0.5)
      tie(i, j, 0, 1, 0.5)
      tie(i, j, 1, 1, 0.22)
      tie(i, j, -1, 1, 0.22)
      tie(i, j, 2, 0, 0.05)
      tie(i, j, 0, 2, 0.05)
    }

  const thick = 0.02
  const collide = () => {
    for (let at = 0; at < count * 3; at += 3) {
      let touching = false
      for (const { at: c, half, soft, round } of solids) {
        const x = now[at] - c[0]
        const y = now[at + 1] - c[1]
        const z = now[at + 2] - c[2]
        const flat = Math.hypot(x, z)
        const qx = (round ? flat : Math.abs(x)) - half[0] + soft
        const qy = Math.abs(y) - half[1] + soft
        const qz = round ? -9 : Math.abs(z) - half[2] + soft
        if (qx > soft + thick || qy > soft + thick || qz > soft + thick) continue
        let [ox, oy, oz] = [Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)]
        const out = Math.hypot(ox, oy, oz)
        const deep = Math.max(qx, qy, qz)
        const gap = soft + thick - (out || deep)
        if (gap <= 0) continue
        if (out) {
          ox /= out
          oy /= out
          oz /= out
        } else {
          ox = +(deep === qx)
          oy = +(deep === qy && !ox)
          oz = +(!ox && !oy)
        }
        if (round) {
          now[at] += ((ox * x) / (flat || 1)) * gap
          now[at + 2] += ((ox * z) / (flat || 1)) * gap
        } else {
          now[at] += ox * Math.sign(x) * gap
          now[at + 2] += oz * Math.sign(z) * gap
        }
        now[at + 1] += oy * Math.sign(y) * gap
        touching = true
      }
      if (now[at + 1] < thick) {
        now[at + 1] = thick
        touching = true
      }
      if (now[at + 2] < 0.05) now[at + 2] = 0.05 // the wall
      // Cloth grips what it lies on
      if (touching) for (let k = 0; k < 3; k++) old[at + k] = mix(old[at + k], now[at + k], 0.8)
    }
  }

  const frames: Float32Array[] = []
  const dt = 1 / (RATE * EVERY)
  const point = (u: number, v: number) => (Math.round((ny - 1) * v) * nx + Math.round((nx - 1) * u)) * 3
  let grip: { at: number; from: number[]; to?: number[] }[] = held.map(({ at: [u, v], to }) => {
    const at = point(u, v)
    return { at, from: [...now.slice(at, at + 3)], to }
  })
  const run = (seconds: number, pull: boolean) => {
    const steps = Math.round(seconds * RATE * EVERY)
    for (let n = 0; n < steps; n++) {
      for (let at = 0; at < count * 3; at += 3)
        for (let k = 0; k < 3; k++) {
          const v = (now[at + k] - old[at + k]) * (k === 1 ? 0.972 : 0.965) // air slows a sheet down a lot
          old[at + k] = now[at + k]
          now[at + k] += v - (k === 1 ? 9.4 * dt * dt : 0)
        }
      const k = pull ? (n / steps) ** 1.7 : Math.min(1, n / steps / 0.42) ** 1.5
      for (let round = 0; round < 12; round++) {
        for (let i = 0, p = 0; i < spans.length; i++, p += 2) {
          const [a, b] = [pairs[p], pairs[p + 1]]
          const x = now[b] - now[a]
          const y = now[b + 1] - now[a + 1]
          const z = now[b + 2] - now[a + 2]
          const d = Math.sqrt(x * x + y * y + z * z) || 1e-6
          const s = ((d - spans[i]) / d) * give[i]
          now[a] += x * s
          now[a + 1] += y * s
          now[a + 2] += z * s
          now[b] -= x * s
          now[b + 1] -= y * s
          now[b + 2] -= z * s
        }
        if (round % 4 === 3) collide()
        for (const { at, from, to } of grip)
          for (let i = 0; i < 3; i++) now[at + i] = to ? mix(from[i], to[i], k) : from[i] + away[i] * k
      }
      if (n % EVERY === EVERY - 1) frames.push(now.slice())
    }
  }
  frames.push(now.slice())
  run(FALL, false)
  const lying = frames.length - 1
  // Two hands take the sheet at the front and pull
  grip = [0.3, 0.7].map((u) => {
    const at = point(u, 0.52)
    return { at, from: [...now.slice(at, at + 3)] }
  })
  run(PULL, true)
  return { frames, lying }
}
