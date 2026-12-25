// Cuts the hero room photo into layers for src/v4/motion/HeroStage.tsx: node scripts/cut-room.mjs
//   room-walls.webp  a mask of the painted walls, so colours and wallpaper stay behind the furniture
//   room-raw.webp    only the wood, bleached to look unpolished
// Run it again if src/assets/img/interior.webp is ever replaced, after redrawing the outlines below.
import sharp from 'sharp'

const [W, H] = [1600, 1067]
const { data: photo } = await sharp('src/assets/img/interior.webp').removeAlpha().raw().toBuffer({ resolveWithObject: true })

/** An outline drawn in the pixels of the photo, as one value per pixel from 0 to 1. */
const outline = async (shapes) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%"/>${shapes}</svg>`
  const { data, info } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  return (i) => data[i * info.channels] / 255
}
const on = (d) => `<path fill="#fff" d="${d}"/>`
const off = (d) => `<path fill="#000" d="${d}"/>`
const ramp = (v, from, to) => Math.min(Math.max((v - from) / (to - from), 0), 1)

const wallArea = await outline(
  on('M0 50L274 184V782L200 782L0 840Z') +
    on('M274 190H1417V757H274Z') +
    on('M1417 192L1600 78V132L1424 236L1400 240L1417 220Z') +
    on('M1466 722L1600 780V858L1466 796Z') +
    off('M521 256H766V800H521Z') + // doorway
    off('M932 291H1193V488H932Z') + // picture
    off('M213 712L300 700H440L505 716V840H213Z') + // fleece and seat
    off('M221 640H441V745H221Z') + // cushion
    off('M924 562A40 30 0 0 1 1004 562V596H924Z') + // pot
    off('M867 593H1268V800H867Z') + // cabinet
    off('M1303 620H1470V800H1303Z M1356 830L1362 600L1374 440L1386 340L1396 236H1440V830Z') + // chair and curtain
    off('M676 800L684 770Q800 752 926 780V800Z'),
)
const woodArea = await outline(
  on('M0 890L215 786H1360L1470 806L1600 895V1067H0Z M553 742H742V790H553Z') + // floor
    off('M0 1067V1036L250 912L306 875L1116 881L1200 1067Z') + // rug
    on('M867 593H1264V768H867Z') +
    off('M969 621H1166V768H969Z') + // glass doors
    off('M679 800L690 778Q800 744 918 778L930 800V912H679Z') + // pouf
    off(
      'M179 612H531V728L500 802L526 884L512 896L452 836L430 826L444 855L428 862L408 836H300L264 914L230 906L246 846L224 896L206 890L238 826L206 782Z',
    ) +
    off(
      'M1172 686L1312 676V694L1191 704L1190 858H1172Z M1297 776H1312V832H1297Z M1322 706L1340 712V900H1326Z M1450 632H1470V870H1452Z',
    ) +
    off('M1192 736L1230 748L1300 690H1456V800H1330L1200 762Z') + // leather
    on('M0 1000L140 911H994L1019 1003V1026H0Z') + // bench
    off('M465 948L536 893L522 876L606 871L604 891L646 900V913L604 982H465Z') + // books and bowl
    off('M690 1067L762 1040L850 1003L940 994L962 1020L948 1067Z'),
)

const walls = Buffer.alloc(W * H * 4)
const raw = Buffer.alloc(W * H * 4)
for (let i = 0; i < W * H; i++) {
  const [r, g, b] = [photo[i * 3] / 255, photo[i * 3 + 1] / 255, photo[i * 3 + 2] / 255]
  const max = Math.max(r, g, b)
  const colourful = max ? (max - Math.min(r, g, b)) / max : 0
  const light = 0.3 * r + 0.59 * g + 0.11 * b

  const wall = wallArea(i) * ramp(light, 0.42, 0.6) * ramp(colourful, i % W > 740 ? 0.42 : 0.26, i % W > 740 ? 0.28 : 0.15)
  walls.set([255, 255, 255, Math.round(wall * 255)], i * 4)

  const wood = woodArea(i) * ramp(colourful, 0.2, 0.36) * (r > g && g > b * 0.95 ? 1 : 0)
  // Unpolished: the same grain, pale and flat
  const grain = 0.66 + 0.72 * light
  raw.set([0.84, 0.745, 0.62].map((c) => Math.round(Math.min(c * grain, 1) * 255)).concat(Math.round(wood * 255)), i * 4)
}
const image = (buffer) => sharp(buffer, { raw: { width: W, height: H, channels: 4 } })
// The edges are softened a little, so no hard line shows around the leaves
const soft = await image(walls).extractChannel(3).median(3).blur(0.8).raw().toBuffer()
for (let i = 0; i < W * H; i++) walls[i * 4 + 3] = soft[i]
const softWood = await image(raw).extractChannel(3).median(3).blur(0.7).raw().toBuffer()
for (let i = 0; i < W * H; i++) raw[i * 4 + 3] = softWood[i]
await image(walls).webp({ quality: 40, alphaQuality: 90 }).toFile('src/v4/assets/room-walls.webp')
await image(raw).webp({ quality: 78, alphaQuality: 80 }).toFile('src/v4/assets/room-raw.webp')

// ---- Wallpaper: three patterns drawn in metres and laid onto each wall in perspective
/** Corners of each wall in the photo (top left, top right, bottom right, bottom left), its width and where its pattern starts. */
const WALLS = [
  {
    corners: [
      [0, 50],
      [274, 184],
      [274, 757],
      [0, 840],
    ],
    width: 1.55,
    start: -1.55,
  },
  {
    corners: [
      [274, 184],
      [1417, 184],
      [1417, 757],
      [274, 757],
    ],
    width: 5.2,
    start: 0,
  },
  {
    corners: [
      [1417, 184],
      [1600, 78],
      [1600, 858],
      [1417, 757],
    ],
    width: 1.5,
    start: 5.2,
  },
]
const HEIGHT = 2.6
/** Turns a point of the photo into a place on the wall, from 0 to 1 each way. */
function flatten([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const [dx1, dx2, sx] = [x1 - x2, x3 - x2, x0 - x1 + x2 - x3]
  const [dy1, dy2, sy] = [y1 - y2, y3 - y2, y0 - y1 + y2 - y3]
  const det = dx1 * dy2 - dx2 * dy1
  const [g, h] = [(sx * dy2 - dx2 * sy) / det, (dx1 * sy - sx * dy1) / det]
  const [a, b, c, d, e, f] = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0]
  const [A, B, C] = [e - f * h, c * h - b, b * f - c * e]
  const [D, E, F] = [f * g - d, a - c * g, c * d - a * f]
  const [G, I, J] = [d * h - e * g, b * g - a * h, a * e - b * d]
  return (x, y) => {
    const w = G * x + I * y + J
    return [(A * x + B * y + C) / w, (D * x + E * y + F) / w]
  }
}
const mod = (v, n) => ((v % n) + n) % n
/** Inside a leaf that starts at x, y and points along `angle`: 1 inside, 2 on its vein, 0 outside. */
const leaf = (u, v, x, y, angle, long) => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)]
  const [along, across] = [((u - x) * c + (v - y) * s) / long, (-(u - x) * s + (v - y) * c) / long]
  if (along < 0 || along > 1) return 0
  const edge = 0.2 * Math.sin(Math.PI * Math.pow(along, 0.8))
  return Math.abs(across) > edge ? 0 : Math.abs(across) < 0.012 && along < 0.9 ? 2 : 1
}
const PAPERS = {
  // Broad soft stripes, each with a fine navy line beside it
  stripes: (u) => {
    const s = mod(u, 0.32)
    if (s < 0.14) return [162, 190, 224]
    if (s > 0.158 && s < 0.166) return [52, 84, 134]
    return [240, 243, 246]
  },
  // Leafy stems, every second one half a step lower
  leaves: (u, v) => {
    const column = Math.floor(u / 0.3)
    const x = mod(u, 0.3) - 0.15
    const y = mod(v + (mod(column, 2) ? 0.2 : 0), 0.4)
    const bend = 0.014 * Math.sin((y / 0.4) * Math.PI * 2)
    let colour = [245, 243, 234]
    for (let n = -1; n < 5; n++)
      for (const side of [-1, 1]) {
        const at = n * 0.1 + (side > 0 ? 0.05 : 0)
        const hit = leaf(x, y, bend, at + 0.05, side > 0 ? -0.62 : Math.PI + 0.62, 0.145)
        if (hit) colour = hit === 2 ? [226, 234, 240] : side > 0 ? [66, 112, 176] : [132, 167, 209]
      }
    return Math.abs(x - bend) < 0.0035 ? [40, 74, 124] : colour
  },
  // Overlapping fans, amber lines on navy
  fans: (u, v) => {
    const r = 0.23
    for (let row = Math.floor(v / (r / 2)) + 3; row >= Math.floor(v / (r / 2)) - 1; row--) {
      const shift = mod(row, 2) * r
      const middle = Math.round((u - shift) / (2 * r)) * 2 * r + shift
      const d = Math.hypot(u - middle, v - row * (r / 2)) / r
      if (d <= 1 && v <= row * (r / 2)) {
        const line = [0.98, 0.76, 0.54, 0.3].some((at) => Math.abs(d - at) < 0.022)
        return line ? [246, 186, 92] : [34, 62, 106]
      }
    }
    return [34, 62, 106]
  },
}
const places = WALLS.map((wall) => ({ ...wall, find: flatten(wall.corners) }))
const placeOf = (x) => places[x < 274 ? 0 : x < 1417 ? 1 : 2]
await Promise.all(
  Object.entries(PAPERS).map(([name, pattern]) => {
    const paper = Buffer.alloc(W * H * 3)
    const FINE = 3
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const { find, width, start } = placeOf(x)
        const sum = [0, 0, 0]
        for (let a = 0; a < FINE; a++)
          for (let b = 0; b < FINE; b++) {
            const [u, v] = find(x + (a + 0.5) / FINE, y + (b + 0.5) / FINE)
            pattern(start + u * width, v * HEIGHT).forEach((value, k) => (sum[k] += value))
          }
        sum.forEach((value, k) => (paper[(y * W + x) * 3 + k] = value / FINE / FINE))
      }
    return sharp(paper, { raw: { width: W, height: H, channels: 3 } })
      .webp({ quality: 42 })
      .toFile(`src/v4/assets/paper-${name}.webp`)
  }),
)
