import { BufferAttribute, BufferGeometry } from 'three'
import { type drape, RATE, type Sheet } from './drape'

/** Lets the browser do other work between two pieces of the preparation. */
export const breathe = () => new Promise<void>((next) => setTimeout(next))

/** A sheet whose whole movement is known before the job starts, so that playing it costs almost nothing. */
export async function recordSheet(sheet: Sheet) {
  const worker = new Worker(new URL('./drape-worker.ts', import.meta.url))
  const { frames, lying } = await new Promise<ReturnType<typeof drape>>((done, fail) => {
    worker.onmessage = ({ data }) => done(data)
    worker.onerror = fail
    worker.postMessage(sheet)
  }).finally(() => worker.terminate())
  const { width, length } = sheet
  const [nx, ny] = sheet.size
  const count = nx * ny

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3))
  const uv = new Float32Array(count * 2)
  const index: number[] = []
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const at = j * nx + i
      uv[at * 2] = (i / (nx - 1)) * width
      uv[at * 2 + 1] = (j / (ny - 1)) * length
      if (i < nx - 1 && j < ny - 1) index.push(at, at + nx, at + 1, at + 1, at + nx, at + nx + 1)
    }
  geometry.setAttribute('uv', new BufferAttribute(uv, 2))
  geometry.setIndex(index)

  let shown = -1
  /** Puts the sheet where it is after `fall` seconds of falling and `pull` seconds of being pulled off. */
  const pose = (fall: number, pull: number) => {
    const at = pull > 0 ? Math.min(frames.length - 1.001, lying + pull * RATE) : Math.min(lying - 0.001, fall * RATE)
    if (Math.abs(at - shown) < 0.001) return
    shown = at
    const [a, b] = [frames[Math.floor(at)], frames[Math.floor(at) + 1]]
    const f = at % 1
    const to = geometry.getAttribute('position') as BufferAttribute
    for (let i = 0; i < a.length; i++) to.array[i] = a[i] + (b[i] - a[i]) * f
    to.needsUpdate = true
    geometry.computeVertexNormals()
  }
  return { geometry, pose }
}
