/** The wall and the job, in metres. The wall stands at z = 0 and faces the viewer. x = 0 is its middle, y = 0 the floor. */
export type Point = [x: number, y: number]

export const WIDTH = 5.8
export const HEIGHT = 3.6
export const SKIRTING = 0.13
export const WINDOW = { x: 1.35, y: 1.74, w: 1.02, h: 1.18 }
export const SWITCH = { x: 0.36, y: 1.2, w: 0.13, h: 0.17 }

/** Seconds each step takes, in the order of `wallSteps`. */
export const LENGTHS = [4.4, 3.6, 4, 3.6, 2.6, 5.6, 9.2]
export const STARTS = LENGTHS.map((_, i) => LENGTHS.slice(0, i).reduce((sum, length) => sum + length, 0))
export const END = STARTS[6] + LENGTHS[6]

export const clamp = (v: number, low = 0, high = 1) => Math.max(low, Math.min(high, v))
export const smooth = (t: number) => t * t * (3 - 2 * t)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** How far `v` has come between `from` and `to`, from 0 to 1. */
export const part = (v: number, from: number, to: number) => clamp((v - from) / (to - from))

/** The same "random" numbers every time, so the damage and the work always match. */
export function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Breaks a few points into the uneven line of a real crack. */
function crack(points: Point[], seed: number, rough = 0.2): Point[] {
  const roll = dice(seed)
  let line = points
  for (let round = 0; round < 4; round++) {
    line = line.flatMap(([x, y], i): Point[] => {
      if (!i) return [[x, y]]
      const [px, py] = line[i - 1]
      const off = (roll() - 0.5) * rough * 2
      return [
        [(x + px) / 2 - (y - py) * off, (y + py) / 2 + (x - px) * off],
        [x, y],
      ]
    })
  }
  return line
}

/** Cracks run off the corners of the window, as they do in real walls, and one long one comes down from the ceiling. */
const long = crack([[-1.62, 3.2], [-1.3, 2.45], [-1.42, 2.02], [-0.92, 1.45], [-1.02, 0.95]], 4) // prettier-ignore
export const CRACKS: { line: Point[]; width: number }[] = [
  { line: long, width: 1 },
  { line: crack([long[26], [-0.86, 2.02], [-0.42, 2.18], [-0.12, 1.92]], 9), width: 0.72 },
  { line: crack([long[40], [-1.42, 1.5], [-1.72, 1.22]], 21), width: 0.6 },
  { line: crack([[0.84, 2.32], [0.52, 2.5], [0.3, 2.86]], 31), width: 0.85 }, // prettier-ignore
  { line: crack([[0.84, 1.15], [0.62, 0.82], [0.24, 0.5]], 14), width: 0.85 }, // prettier-ignore
  { line: crack([[1.86, 1.15], [2.02, 0.86], [2.42, 0.6]], 18), width: 0.8 }, // prettier-ignore
]
/** Places where the plaster has come off */
export const CHIPS: [x: number, y: number, radius: number][] = [
  [-1.95, 1.86, 0.12],
  [-0.34, 1.42, 0.1],
  [0.2, 2.16, 0.075],
]
/** Old nail holes and dents, found once the wall has been sanded */
export const DENTS: [x: number, y: number, radius: number][] = [
  [-2.12, 2.42, 0.024],
  [-0.62, 2.62, 0.028],
  [-0.38, 1.02, 0.022],
  [0.02, 1.56, 0.026],
  [0.56, 1.78, 0.022],
  [2.2, 1.7, 0.026],
]

/** One stretch during which a tool touches the wall. Times are in seconds from the start of the step. */
export type Pass = { points: Point[]; from: number; to: number; reach: number[] }
export type Spot = { x: number; y: number; lift: number; pass: number; along: number }

/** Plans the work of one tool: it touches the wall along every line and is lifted off in between. */
export function route(lines: Point[][], from: number, to: number, away = 0.22) {
  const lengths = lines.map((points) => {
    const reach = [0]
    for (let i = 1; i < points.length; i++)
      reach.push(reach[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]))
    return reach
  })
  // Long lines take longer, but not in full proportion
  const cost = lengths.map((reach) => reach.at(-1)! ** 0.8 + 0.12)
  const total = cost.reduce((a, b) => a + b, 0)
  const gap = lines.length > 1 ? ((to - from) * away) / (lines.length - 1) : 0
  const work = to - from - gap * (lines.length - 1)
  let at = from
  const passes: Pass[] = lines.map((points, i) => {
    const pass = { points, reach: lengths[i], from: at, to: at + (work * cost[i]) / total }
    at = pass.to + gap
    return pass
  })
  /** The point of a pass at time `t`, which must lie within it, and the corner that comes next. */
  const on = ({ points, reach, from, to }: Pass, t: number): [x: number, y: number, next: number] => {
    const k = clamp((t - from) / (to - from))
    const s = mix(k, smooth(k), 0.7) * reach.at(-1)!
    let i = reach.findIndex((r) => r >= s)
    if (i < 1) i = 1
    const f = clamp((s - reach[i - 1]) / (reach[i] - reach[i - 1] || 1))
    return [mix(points[i - 1][0], points[i][0], f), mix(points[i - 1][1], points[i][1], f), i]
  }
  /** Where the tool is at any time, on the wall or on its way to the next line. */
  const spot = (t: number): Spot => {
    const next = passes.findIndex((pass) => t <= pass.to)
    const pass = passes[next < 0 ? passes.length - 1 : next]
    if (next < 1 || t >= pass.from) {
      const [x, y] = on(pass, t)
      return { x, y, lift: 0, pass: next < 0 ? passes.length - 1 : next, along: part(t, pass.from, pass.to) }
    }
    const before = passes[next - 1]
    const k = smooth(part(t, before.to, pass.from))
    const [ax, ay] = before.points.at(-1)!
    const [bx, by] = pass.points[0]
    return { x: mix(ax, bx, k), y: mix(ay, by, k), lift: Math.sin(k * Math.PI), pass: -1, along: k }
  }
  return { passes, on, spot, from, to }
}
export type Route = ReturnType<typeof route>

/** Fewer points are enough for a hand to follow. */
const traced = (line: Point[]) => line.filter((_, i) => i % 4 === 0 || i === line.length - 1)
const lines = CRACKS.map(({ line }) => traced(line))

/** Strokes from side to side that cover a round place, held at a slant as a hand does */
const zigzag = (x: number, y: number, r: number, rows: number): Point[] =>
  Array.from({ length: rows * 2 }, (_, i) => {
    const down = 1 - (Math.floor(i / 2) / (rows - 1)) * 2
    const side = (i % 4 === 0 || i % 4 === 3 ? -1 : 1) * Math.sqrt(1.25 - down * down) * (0.86 + ((i * 7) % 5) * 0.07)
    const slant = 0.42 + ((x * 10) % 3) * 0.12
    return [x + r * (side * Math.cos(slant) - down * Math.sin(slant)), y + r * (side * Math.sin(slant) + down * Math.cos(slant))]
  })

export const scraping = route([...lines, ...CHIPS.map(([x, y, r]) => zigzag(x, y, r * 0.8, 3))], 0.35, LENGTHS[1] - 0.25)
export const filling = route([...lines, ...CHIPS.map(([x, y, r]) => zigzag(x, y, r * 0.95, 4))], 0.35, LENGTHS[2] - 0.25)

/** Small circles that move along the filled lines */
const circles = (line: Point[], radius: number): Point[] => {
  const size = line.reduce((sum, [x, y], i) => sum + (i ? Math.hypot(x - line[i - 1][0], y - line[i - 1][1]) : 0), 0)
  const turns = Math.max(2, Math.round(size / 0.2))
  return Array.from({ length: turns * 12 + 1 }, (_, i) => {
    const k = (i / (turns * 12)) * (line.length - 1)
    const at = Math.min(line.length - 2, Math.floor(k))
    const [a, b] = [line[at], line[at + 1]]
    const turn = (i / 12) * Math.PI * 2
    return [mix(a[0], b[0], k - at) + Math.cos(turn) * radius, mix(a[1], b[1], k - at) + Math.sin(turn) * radius]
  })
}
export const sanding = route(
  [...lines.map((line) => circles(line, 0.05)), ...CHIPS.map(([x, y, r]) => circles([[x - r / 2, y], [x + r / 2, y]], 0.06))], // prettier-ignore
  0.35,
  LENGTHS[3] - 0.25,
  0.16,
)
export const spotting = route(
  // Two short swipes that overlap: one to press the putty in, one to take off what is left
  DENTS.flatMap(([x, y], i): Point[][] => {
    const tilt = (i % 3) * 0.02
    return [
      [
        [x - 0.07, y + 0.016 + tilt],
        [x + 0.07, y + 0.012],
      ],
      [
        [x + 0.066, y - 0.016],
        [x - 0.062, y - 0.012],
      ],
    ]
  }),
  0.3,
  LENGTHS[4] - 0.2,
  0.45,
)

export const ROLLER = 0.46
/** Straight strokes, up then down, that go round the covered window. */
function strokes(leftwards: boolean): Point[][] {
  const { x, y, w, h } = WINDOW
  const [top, foot] = [HEIGHT - 0.25, SKIRTING - 0.01]
  const [left, right] = [x - w / 2, x + w / 2]
  const half = ROLLER / 2 - 0.02
  const spread = (from: number, to: number, count: number) =>
    Array.from({ length: count }, (_, i) => mix(from + half, to - half, count < 2 ? 0.5 : i / (count - 1)))
  const columns: [number, number, number][] = [
    ...spread(-WIDTH / 2 + 0.1, left + 0.005, 9).map((c): [number, number, number] => [c, foot, top]),
    ...spread(left - 0.02, right + 0.02, 3).map((c): [number, number, number] => [c, y + h / 2 - 0.004, top]),
    ...spread(right - 0.005, WIDTH / 2 - 0.1, 3).map((c): [number, number, number] => [c, foot, top]),
    ...spread(left - 0.02, right + 0.02, 3).map((c): [number, number, number] => [c, foot, y - h / 2 + 0.004]),
  ]
  if (leftwards) columns.reverse()
  // Neighbouring strokes are joined into one, because a painter keeps the roller on the wall
  const joined: Point[][] = []
  columns.forEach(([c, low, high], i) => {
    const up = i % 2 === 0
    const stroke: Point[] = up ? [[c, low], [c, high]] : [[c, high], [c, low]] // prettier-ignore
    const last = joined.at(-1)?.at(-1)
    if (last && Math.abs(last[0] - c) < 0.5 && Math.abs(last[1] - stroke[0][1]) < 0.1) joined.at(-1)!.push(...stroke)
    else joined.push(stroke)
  })
  return joined
}
export const priming = route(strokes(false), 0.9, LENGTHS[5] - 0.1, 0.1)
export const painting = route(strokes(true), 0.9, 6.7, 0.08)
/** When the covers come off again, in seconds from the start of the last step. */
export const UNCOVER = 6.9
