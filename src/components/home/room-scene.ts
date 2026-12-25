import { animate } from 'motion'
import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { loadTexture } from '@/lib/load-texture'
import { follow } from '@/lib/motion'
import { keepSharp } from '@/lib/sharp'

const INK = '#11284b'
const BLUE = '#2a62ab'
const AMBER = '#f5a930'
const PAPER = '#f5f4ef'
const PLASTER = '#cfccc2'
const WOOD = ['#b98a4e', '#c3955a', '#ad7f45', '#bf9054']

const SIZE = 6
const HEIGHT = 3.5
const COLUMNS = 12

export type RoomPhotos = { doorBefore: string; doorAfter: string; frames: string[] }
export type RoomScene = {
  /** 0 is a bare room, 1 is a finished one. */
  progress: (value: number) => void
  colour: (value: string) => void
  destroy: () => void
}

const clamp = (v: number) => Math.max(0, Math.min(1, v))
/** How far `p` has come between `from` and `to`. */
const part = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const land = (t: number) => (t === 0 ? 0 : 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2)
const smooth = (t: number) => t * t * (3 - 2 * t)

/**
 * A small room that tells the company's story: the roller paints the walls, then the floor, door and furniture
 * arrive, then the lights come on. It draws only when something has changed, so it costs nothing at rest.
 */
export async function createRoom(stage: HTMLElement, photos: RoomPhotos, wall: string): Promise<RoomScene> {
  const load = async (url: string) => {
    const texture = await loadTexture(url, true)
    texture.colorSpace = SRGBColorSpace
    return texture
  }
  const [doorBefore, doorAfter, ...pictures] = await Promise.all(
    [photos.doorBefore, photos.doorAfter, ...photos.frames].map(load),
  )

  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  const sharp = keepSharp(renderer)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  const camera = new PerspectiveCamera(24, 1, 1, 60)
  const room = new Group()
  scene.add(room)

  // Building blocks
  const paint = (colour: string, roughness = 0.85) => new MeshStandardMaterial({ color: colour, roughness })
  const mats = { ink: paint(INK), blue: paint(BLUE), amber: paint(AMBER), paper: paint(PAPER), metal: paint('#8d97a6', 0.45) }
  const add = (geometry: BufferGeometry, material: Material, [x, y, z]: number[], parent: Object3D = room) => {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  const box = (w: number, h: number, d: number, r = 0) => (r ? new RoundedBoxGeometry(w, h, d, 6, r) : new BoxGeometry(w, h, d))
  const group = (x: number, y: number, z: number) => {
    const g = new Group()
    g.position.set(x, y, z)
    room.add(g)
    return g
  }
  const steps: ((p: number) => void)[] = []
  /** Drops an object into the room between two points of the story. */
  const arrive = (object: Object3D, from: number, to: number, drop = 1.6) => {
    const { y } = object.position
    steps.push((p) => {
      const t = part(p, from, to)
      object.visible = t > 0
      object.scale.setScalar(Math.max(0.001, land(t)))
      object.position.y = y + (1 - smooth(t)) * drop
    })
  }

  // Shell
  add(box(SIZE + 0.3, 0.24, SIZE + 0.3), paint('#c9ccd0'), [-0.15, -0.14, -0.15])
  add(box(0.18, HEIGHT, SIZE + 0.18), mats.paper, [-SIZE / 2 - 0.1, HEIGHT / 2, -0.09])
  add(box(SIZE, HEIGHT, 0.18), mats.paper, [0, HEIGHT / 2, -SIZE / 2 - 0.1])

  // Painted walls: the roller works in columns, up and down, with a ragged wet edge
  const uniforms = { from: { value: new Color(PLASTER) }, to: { value: new Color(wall) }, rolled: { value: 0 } }
  const wallSurface = (offset: number) => {
    const material = new MeshStandardMaterial({ roughness: 0.92 })
    material.defines = { ...material.defines, USE_UV: '' }
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms)
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 from, to; uniform float rolled;
          float hsh(float n) { return fract(sin(n * 127.1) * 43758.5453); }
          float ns(float x) { float i = floor(x), f = fract(x); return mix(hsh(i), hsh(i + 1.), f * f * (3. - 2. * f)); }
          float painted(vec2 at) {
            float col = floor(at.x + (ns(at.y * 14.) - .5) * .14);
            float way = mod(col, 2.) < .5 ? at.y : 1. - at.y;
            float edge = (ns(at.x * 15.) - .5) * .09 + (ns(at.x * 5. + col) - .5) * .08;
            float wet = rolled * ${COLUMNS}. - col - way + edge * step(.001, rolled) * step(rolled, .999) + step(.999, rolled);
            return smoothstep(0., .012, wet);
          }`,
        )
        .replace(
          '#include <color_fragment>',
          `// Four looks at every pixel, so the edge of the paint is smooth
          vec2 at = vec2((${offset.toFixed(1)} + vUv.x * .5) * ${COLUMNS}., vUv.y), dx = dFdx(at), dy = dFdy(at);
          float coat = (painted(at + dx * .125 + dy * .375) + painted(at - dx * .125 - dy * .375)
            + painted(at + dx * .375 - dy * .125) + painted(at - dx * .375 + dy * .125)) * .25;
          diffuseColor.rgb = mix(from, to, coat) * (.985 + .03 * ns(at.x * 40.));`,
        )
    }
    // Each wall needs its own program, because the offset is written into the shader
    material.customProgramCacheKey = () => `wall${offset}`
    return material
  }
  const wallShape = new PlaneGeometry(SIZE, HEIGHT)
  const left = add(wallShape, wallSurface(0), [-SIZE / 2, HEIGHT / 2, 0])
  left.rotation.y = Math.PI / 2
  const back = add(wallShape, wallSurface(0.5), [0, HEIGHT / 2, -SIZE / 2])
  left.castShadow = back.castShadow = false

  const roller = group(0, 0, 0)
  const drum = add(new CylinderGeometry(0.13, 0.13, 0.52, 48), mats.amber, [0, 0, 0.14], roller)
  drum.rotation.z = Math.PI / 2
  add(box(0.03, 0.03, 0.3), mats.metal, [0.31, 0, 0.27], roller)
  add(box(0.34, 0.03, 0.03), mats.metal, [0.16, 0, 0.42], roller)
  const pole = add(new CylinderGeometry(0.03, 0.03, 1.5, 20), mats.ink, [0, -0.62, 0.72], roller)
  pole.rotation.x = -0.46
  const placeRoller = (p: number) => {
    roller.visible = p > 0 && p < 1
    const at = p * COLUMNS
    const column = Math.min(COLUMNS - 1, Math.floor(at))
    const y = column % 2 ? 1 - (at - column) : at - column
    const u = (column + 0.5) / COLUMNS
    if (u < 0.5) roller.position.set(-SIZE / 2, 0, SIZE / 2 - u * 2 * SIZE)
    else roller.position.set(-SIZE / 2 + (u - 0.5) * 2 * SIZE, 0, -SIZE / 2)
    roller.rotation.y = u < 0.5 ? Math.PI / 2 : 0
    roller.position.y = 0.15 + y * (HEIGHT - 0.3)
    drum.rotation.x = y * 14
  }

  // The painter's kit, there from the start and gone once the furniture arrives
  const kit = group(0.4, 0, 0.5)
  for (const side of [-0.32, 0.32]) {
    add(box(0.07, 2.1, 0.07), mats.amber, [side, 1.03, 0.26], kit).rotation.x = -0.22
    add(box(0.05, 2.1, 0.05), mats.metal, [side, 1.03, -0.26], kit).rotation.x = 0.22
  }
  for (let i = 0; i < 5; i++) add(box(0.62, 0.04, 0.14), mats.amber, [0, 0.35 + i * 0.4, 0.42 - i * 0.09], kit)
  for (const [x, z, mat] of [
    [1.5, 1.1, mats.blue],
    [1.05, 1.5, mats.amber],
    [1.75, 1.65, mats.ink],
  ] as const) {
    add(new CylinderGeometry(0.2, 0.2, 0.38, 48), mats.paper, [x, 0.19, z], kit)
    add(new CylinderGeometry(0.17, 0.17, 0.02, 48), mat, [x, 0.385, z], kit)
    add(new CylinderGeometry(0.203, 0.203, 0.2, 48), mat, [x, 0.17, z], kit)
  }
  steps.push((p) => {
    const t = 1 - smooth(part(p, 0.36, 0.44))
    kit.visible = t > 0
    kit.scale.setScalar(Math.max(0.001, t))
  })

  // Floorboards
  const boards = 12
  for (let i = 0; i < boards; i++) {
    const width = SIZE / boards
    const board = add(box(width - 0.015, 0.06, SIZE), paint(WOOD[(i * 7) % 4], 0.6), [-SIZE / 2 + width * (i + 0.5), 0.01, 0])
    steps.push((p) => {
      const t = part(p, 0.4 + i * 0.008, 0.48 + i * 0.008)
      board.visible = t > 0
      board.position.z = (1 - smooth(t)) * 5
      board.scale.z = Math.max(0.001, smooth(t))
    })
  }
  const skirting = group(0, 0, 0)
  add(box(SIZE, 0.2, 0.07), mats.paper, [0, 0.13, -SIZE / 2 + 0.03], skirting)
  add(box(0.07, 0.2, SIZE), mats.paper, [-SIZE / 2 + 0.03, 0.13, 0], skirting)
  steps.push((p) => (skirting.visible = p > 0.5))

  // The door is a real one: raw wood, then the same door after polishing
  const door = group(1.75, 0, -SIZE / 2 + 0.04)
  add(box(1.42, 2.58, 0.1), mats.paper, [0, 1.29, 0], door)
  const doorShape = new PlaneGeometry(1.2, 2.4)
  for (const map of [doorBefore, doorAfter]) {
    map.repeat.set(0.66, 0.94) // the photos include some of the wall around the door
    map.offset.set(0.18, 0.02)
  }
  const picture = (map: Texture, transparent = false) => new MeshStandardMaterial({ map, roughness: 0.7, transparent })
  add(doorShape, picture(doorBefore), [0, 1.24, 0.06], door)
  const polished = add(doorShape, picture(doorAfter, true), [0, 1.24, 0.065], door)
  steps.push((p) => ((polished.material as MeshStandardMaterial).opacity = smooth(part(p, 0.5, 0.6))))

  // Furniture
  const rug = add(new CylinderGeometry(1.5, 1.5, 0.03, 128), mats.blue, [0.1, 0.055, 0.5])
  const rugEdge = add(new TorusGeometry(1.36, 0.02, 12, 160), mats.paper, [0, 0.02, 0], rug)
  rugEdge.rotation.x = Math.PI / 2
  arrive(rug, 0.5, 0.58, 0)

  const sofa = group(-1.1, 0, -2.15)
  add(box(2.5, 0.42, 1, 0.12), mats.paper, [0, 0.4, 0.05], sofa)
  add(box(2.5, 0.85, 0.32, 0.14), mats.paper, [0, 0.82, -0.42], sofa)
  for (const side of [-1.22, 1.22]) add(box(0.32, 0.68, 1.08, 0.13), mats.paper, [side, 0.52, 0.03], sofa)
  for (const side of [-0.55, 0.55]) add(box(1.06, 0.2, 0.86, 0.09), mats.paper, [side, 0.66, 0.1], sofa)
  add(box(0.52, 0.52, 0.2, 0.09), mats.amber, [-0.72, 0.98, -0.12], sofa).rotation.set(-0.25, 0.2, 0.08)
  add(box(0.46, 0.46, 0.2, 0.09), mats.ink, [0.78, 0.95, -0.12], sofa).rotation.set(-0.25, -0.2, -0.1)
  arrive(sofa, 0.54, 0.64)

  const table = group(0.1, 0, 0.5)
  add(new CylinderGeometry(0.62, 0.62, 0.07, 96), paint(WOOD[2], 0.5), [0, 0.5, 0], table)
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3
    add(new CylinderGeometry(0.03, 0.02, 0.5, 20), mats.ink, [Math.cos(a) * 0.38, 0.25, Math.sin(a) * 0.38], table)
  }
  add(box(0.42, 0.05, 0.3), mats.amber, [-0.12, 0.56, 0.06], table).rotation.y = 0.4
  add(box(0.38, 0.05, 0.28), mats.blue, [-0.12, 0.61, 0.06], table).rotation.y = 0.2
  arrive(table, 0.6, 0.68)

  const shelf = group(-1.1, 2.1, -SIZE / 2 + 0.19)
  const plank = paint(WOOD[1], 0.6)
  for (const [x, y, w, h] of [
    [-0.62, 0, 0.62, 0.42],
    [0, 0.42, 0.62, 0.42],
    [0.62, 0, 0.62, 0.42],
    [0, 0, 0.5, 0.36],
  ]) {
    if (w < 0.6) continue
    for (const e of [-1, 1]) {
      add(box(w, 0.045, 0.3), plank, [x, y + (e * h) / 2, 0], shelf)
      add(box(0.045, h, 0.3), plank, [x + (e * w) / 2, y, 0], shelf)
    }
  }
  add(new SphereGeometry(0.12, 40, 28), mats.amber, [-0.62, -0.07, 0], shelf)
  add(new CylinderGeometry(0.06, 0.1, 0.26, 40), mats.ink, [0.02, 0.36, 0], shelf)
  for (let i = 0; i < 4; i++)
    add(box(0.06, 0.24 + (i % 2) * 0.05, 0.2), i % 2 ? mats.paper : mats.blue, [0.44 + i * 0.075, -0.06, 0], shelf)
  arrive(shelf, 0.62, 0.7, 0.8)

  // Real Aashaar projects, framed on the left wall
  pictures.forEach((map, i) => {
    const { width, height } = map.image as ImageBitmap
    const h = i === 1 ? 1.5 : 1.15
    const w = Math.min(1.25, (h * width) / height)
    const frame = group(-SIZE / 2 + 0.05, 1.95, 1.75 - i * 1.6)
    frame.rotation.y = Math.PI / 2
    add(box(w + 0.16, h + 0.16, 0.06), mats.paper, [0, 0, 0], frame)
    add(new PlaneGeometry(w, h), picture(map), [0, 0, 0.035], frame).castShadow = false
    arrive(frame, 0.68 + i * 0.035, 0.76 + i * 0.035, 0.5)
  })

  const glow = new MeshStandardMaterial({ color: AMBER, emissive: AMBER, emissiveIntensity: 0, roughness: 0.6 })
  const bulb = new MeshBasicMaterial({ color: '#fff3d6' })
  const lamp = group(2.35, 0, 1.4)
  add(new CylinderGeometry(0.26, 0.28, 0.05, 64), mats.ink, [0, 0.07, 0], lamp)
  add(new CylinderGeometry(0.022, 0.022, 1.7, 20), mats.ink, [0, 0.9, 0], lamp)
  add(new CylinderGeometry(0.22, 0.38, 0.46, 72, 1, true), glow, [0, 1.85, 0], lamp).castShadow = false
  arrive(lamp, 0.66, 0.74)
  const pendant = group(0.1, HEIGHT - 0.7, 0.5)
  add(new CylinderGeometry(0.012, 0.012, 1.5, 12), mats.ink, [0, 1, 0], pendant).castShadow = false
  add(new SphereGeometry(0.34, 72, 32, 0, Math.PI * 2, 0, Math.PI / 2), glow, [0, 0, 0], pendant).castShadow = false
  add(new SphereGeometry(0.1, 32, 20), bulb, [0, 0.02, 0], pendant).castShadow = false
  arrive(pendant, 0.74, 0.82, 1)

  // Light
  const sky = new HemisphereLight('#ffffff', '#cfd8e6', 2.1)
  const sun = new DirectionalLight('#ffffff', 2.4)
  sun.position.set(5, 8, 5.5)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(2048)
  sun.shadow.radius = 5
  sun.shadow.normalBias = 0.03
  Object.assign(sun.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 1, far: 20 })
  const warm = new PointLight('#ffc268', 0, 7, 1.6)
  warm.position.set(0.1, HEIGHT - 0.95, 0.5)
  room.add(warm)
  scene.add(sky, sun)
  steps.push((p) => {
    const t = smooth(part(p, 0.82, 0.92))
    glow.emissiveIntensity = t * 0.55
    warm.intensity = t * 16
    sky.intensity = 2.1 - t * 0.5
    sun.intensity = 2.4 - t * 0.7
  })

  // Drawing on demand
  let story = 0
  let shown = 0
  let turn = 0
  let turned = 0
  let frame = 0
  let repaint: ReturnType<typeof animate> | undefined
  let repainting = false
  const rolledAt = (p: number) => part(p, 0.04, 0.37)
  const look = new Vector3(0, 1.25, 0)
  const draw = () => {
    if (!repainting) uniforms.rolled.value = rolledAt(shown)
    placeRoller(uniforms.rolled.value)
    steps.forEach((step) => step(shown))
    room.rotation.y = -0.16 + shown * 0.24 + turned
    renderer.render(scene, camera)
  }
  let last = 0
  const tick = (now: number) => {
    const gap = now - last
    last = now
    sharp.pace(gap)
    shown += (story - shown) * follow(0.14, gap)
    turned += (turn - turned) * follow(0.12, gap)
    const moving = Math.abs(story - shown) > 0.0004 || Math.abs(turn - turned) > 0.0006
    if (!moving) {
      shown = story
      turned = turn
    }
    const more = visible && (moving || repainting)
    if (!more) sharp.rest()
    draw()
    frame = more ? requestAnimationFrame(tick) : 0
  }
  let visible = true
  const wake = () => {
    if (frame || !visible) return
    sharp.move()
    frame = requestAnimationFrame(tick)
  }

  const fit = (paint = true) => {
    const { clientWidth: w, clientHeight: h } = stage
    if (!w || !h) return
    sharp.fit(w, h)
    camera.aspect = w / h
    // Far enough back for the whole room to fit, whichever way round the stage is
    const distance = Math.max(16.8, 22.5 / camera.aspect)
    camera.position.set(0.62, 0.44, 0.65).normalize().multiplyScalar(distance).add(look)
    camera.lookAt(look)
    camera.updateProjectionMatrix()
    if (paint) draw()
  }
  stage.append(canvas)
  // Draw the finished room once, so nothing has to be prepared while scrolling
  fit(false)
  await renderer.compileAsync(scene, camera)
  shown = 1
  draw()
  shown = 0
  draw()
  const resize = new ResizeObserver(() => fit())
  resize.observe(stage)
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  sight.observe(stage)

  // Turn the room by dragging. It also leans slightly towards the mouse.
  const events = new AbortController()
  const on = { signal: events.signal }
  let held: { x: number; turn: number } | null = null
  let lean = 0
  let dragged = 0
  const aim = () => {
    turn = Math.max(-0.62, Math.min(0.62, dragged)) + lean
    wake()
  }
  stage.addEventListener(
    'pointerdown',
    (e) => {
      held = { x: e.clientX, turn: dragged }
      stage.setPointerCapture(e.pointerId)
    },
    on,
  )
  stage.addEventListener(
    'pointermove',
    (e) => {
      if (held) dragged = Math.max(-0.62, Math.min(0.62, held.turn + (e.clientX - held.x) * 0.005))
      else if (e.pointerType === 'mouse') lean = (e.offsetX / stage.clientWidth - 0.5) * 0.12
      else return
      aim()
    },
    on,
  )
  for (const type of ['pointerup', 'pointercancel'] as const) stage.addEventListener(type, () => (held = null), on)

  return {
    progress(value) {
      if (clamp(value) === story) return
      story = clamp(value)
      wake()
    },
    colour(value) {
      repaint?.stop()
      uniforms.from.value.copy(uniforms.to.value)
      uniforms.to.value.set(value)
      if (rolledAt(shown) < 1) {
        uniforms.from.value.set(PLASTER)
        return wake()
      }
      repainting = true
      repaint = animate(0, 1, {
        duration: 2.4,
        ease: 'linear',
        onUpdate: (v: number) => (uniforms.rolled.value = v),
        onComplete: () => {
          repainting = false
          uniforms.from.value.set(PLASTER)
        },
      })
      wake()
    },
    destroy() {
      repaint?.stop()
      cancelAnimationFrame(frame)
      events.abort()
      resize.disconnect()
      sight.disconnect()
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return
        object.geometry.dispose()
        ;(object.material as MeshStandardMaterial).map?.dispose()
        ;(object.material as Material).dispose()
      })
      sun.shadow.map?.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
