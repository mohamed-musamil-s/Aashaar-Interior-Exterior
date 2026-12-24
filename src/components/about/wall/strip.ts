import { BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, Group, Material, Mesh, Vector3 } from 'three'
import { clamp } from './plan'

/** How sharply tape bends back when it is pulled off, and how far */
const BEND = 0.05
const BACK = 2.3

/** Tape, film or floor cover: it comes off a turning roll and is peeled away again at the end. */
export function makeStrip(
  { from, to, out, width, thick = 0.09 }: { from: Vector3; to: Vector3; out: Vector3; width: number; thick?: number },
  material: Material,
  core: Material,
) {
  const length = from.distanceTo(to)
  const along = to.clone().sub(from).normalize()
  const across = new Vector3().crossVectors(out, along)
  const n = Math.max(8, Math.ceil(length / 0.03))
  const geometry = new BufferGeometry()
  const place = new Float32Array((n + 1) * 6)
  const face = new Float32Array((n + 1) * 6)
  const uv = new Float32Array((n + 1) * 4)
  const index: number[] = []
  for (let i = 0; i <= n; i++) {
    uv.set([(i / n) * length, 0, (i / n) * length, width], i * 4)
    if (i < n) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3)
  }
  geometry.setAttribute('position', new BufferAttribute(place, 3))
  geometry.setAttribute('normal', new BufferAttribute(face, 3))
  geometry.setAttribute('uv', new BufferAttribute(uv, 2))
  geometry.setIndex(index)
  material.side = DoubleSide
  const strip = new Mesh(geometry, material)
  strip.castShadow = strip.receiveShadow = true
  strip.frustumCulled = false

  const roll = new Group()
  const tape = new Mesh(new CylinderGeometry(1, 1, width, 40, 1), material)
  const tube = new Mesh(new CylinderGeometry(0.62, 0.62, width * 1.04, 28), core)
  tape.castShadow = true
  roll.add(tape, tube)
  roll.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), across)

  const object = new Group()
  object.add(strip, roll)
  const spot = new Vector3()
  const normal = new Vector3()
  const write = (i: number, forward: number, up: number, turn: number, drift: Vector3 | null) => {
    normal.copy(out).multiplyScalar(Math.cos(turn)).addScaledVector(along, Math.sin(turn))
    for (const side of [0, 1]) {
      spot
        .copy(from)
        .addScaledVector(along, forward)
        .addScaledVector(out, up + 0.004)
        .addScaledVector(across, (side - 0.5) * width)
      if (drift) spot.add(drift)
      spot.toArray(place, i * 6 + side * 3)
      normal.toArray(face, i * 6 + side * 3)
    }
  }
  let state = ''
  const drift = new Vector3()
  return {
    object,
    /** `laid` and `off` run from 0 to 1. */
    pose(laid: number, off: number) {
      const next = `${laid.toFixed(4)} ${off.toFixed(4)}`
      if (next === state) return
      state = next
      object.visible = laid > 0 && off < 1
      if (!object.visible) return
      const head = laid * length
      const peel = clamp(off / 0.72) * length
      const fly = clamp((off - 0.72) / 0.28)
      drift.copy(out).multiplyScalar(fly * 0.9).addScaledVector(along, fly * 0.5) // prettier-ignore
      drift.y -= fly * fly * 2.6
      for (let i = 0; i <= n; i++) {
        const s = Math.min((i / n) * length, head)
        if (s >= peel || !off) {
          write(i, s, 0, 0, null)
          continue
        }
        // Loose tape bends away from the wall and trails behind the hand
        const u = peel - s
        const turn = Math.min(u / BEND, BACK)
        const rest = Math.max(0, u - BACK * BEND)
        const curl = Math.min(rest, 0.5) // a long tail is gathered up in the hand
        write(
          i,
          peel - BEND * Math.sin(turn) - curl * Math.cos(turn),
          BEND * (1 - Math.cos(turn)) + curl * Math.sin(turn),
          turn,
          fly ? drift : null,
        )
      }
      geometry.getAttribute('position').needsUpdate = geometry.getAttribute('normal').needsUpdate = true
      roll.visible = laid < 1
      const radius = thick * Math.sqrt(0.45 + 0.55 * (1 - laid))
      tape.scale.set(radius, 1, radius)
      tube.scale.set(thick, 1, thick)
      roll.position.copy(from).addScaledVector(along, head).addScaledVector(out, radius)
      tape.rotation.y = tube.rotation.y = head / radius
    },
  }
}
