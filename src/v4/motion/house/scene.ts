/**
 * The 3D house in "From bare walls to finished home" (sections/BuildStory.tsx).
 *
 * Three.js draws it. One paused Anime.js timeline holds the whole job, 1000 units for each stage, and scrolling moves
 * that timeline. Everything is made of simple shapes in code, so there are no model files.
 * This module is heavy, so it is only loaded when the section is near the screen.
 */
import { createTimeline, type Timeline } from 'animejs'
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  GridHelper,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  RepeatWrapping,
  RingGeometry,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
} from 'three'
import { follow } from '@/lib/motion'
import { keepSharp } from '@/lib/sharp'

export const STAGES = 5
const UNIT = 1000
/** Scale used for "not there yet": 0 would make normals invalid. */
const NIL = 0.0001

type V3 = [number, number, number]

export type HouseScene = {
  /** 0 = bare walls, 1 = finished home */
  setProgress: (p: number) => void
  /** -1 to 1 on each axis */
  setPointer: (x: number, y: number) => void
  /** Centres the house in the free area between `left` and the right edge, moved down by `shiftY` (share of the height). */
  resize: (width: number, height: number, left: number, shiftY: number) => void
  /**
   * `gap` is the time since the last frame, `moving` whether the page is still changing the progress. Says whether
   * something in the scene moves by itself, such as the view or the rain.
   */
  render: (gap: number, moving?: boolean) => boolean
  /** Readies the graphics card without holding up the page. Wait for this before the first `render`. */
  ready: () => Promise<unknown>
  dispose: () => void
}

export function createHouseScene(host: HTMLElement, { light = false }: { light?: boolean } = {}): HouseScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: light ? 'low-power' : 'high-performance' })
  const sharp = keepSharp(renderer, 2560 * 1440)
  renderer.debug.checkShaderErrors = false // asking for errors makes the page wait for the graphics card
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.domElement.className = 'block size-full'
  host.append(renderer.domElement)

  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.5, 120)

  /* ---------- Light ---------- */
  const sky = new HemisphereLight(0xc3d2ea, 0x1b3260, 1.5)
  const sun = new DirectionalLight(0xfff3e0, 3)
  sun.position.set(9, 15, 11)
  sun.castShadow = true
  sun.shadow.autoUpdate = false // only when the house changes, not when the view does
  sun.shadow.mapSize.setScalar(light ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 45 })
  sun.shadow.normalBias = 0.04
  const rim = new DirectionalLight(0x7f9fd0, 0.9)
  rim.position.set(-10, 8, -9)
  scene.add(sky, sun, rim)

  /* ---------- Materials ---------- */
  const std = (color: number, roughness = 0.85, extra = {}) => new MeshStandardMaterial({ color, roughness, ...extra })
  const concrete = std(0x8f97a3, 0.95)
  const frame = std(0x8f97a3, 0.95) // columns and floor slabs: concrete, painted at the end
  const amber = std(0xf5a930, 0.45, { metalness: 0.2 })
  const wood = std(0xdcc29a, 0.9) // raw at first, polished in stage 4
  const trunkMat = std(0x6f4a2c, 0.9)
  const cloth = std(0xe6ebf3, 1)
  const cushion = std(0x2a62ab, 1)
  const leaf = std(0x5a7552, 1, { flatShading: true })
  const leafDark = std(0x3b5740, 1, { flatShading: true })
  const stone = std(0xc3c7cf, 0.95)
  const ground = std(0x16305a, 1)
  const plot = std(0x24406e, 1)
  const dark = std(0x16213a, 0.5, { metalness: 0.4 })
  const membrane = std(0x3f7fd0, 0.24, { metalness: 0.05 })
  const glass = new MeshStandardMaterial({
    color: 0xa9c3e6,
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0,
    emissive: 0xffc978,
    emissiveIntensity: 0,
    depthWrite: false,
  })
  const water = std(0x4f8fcf, 0.12, { metalness: 0.2, emissive: 0x2a62ab, emissiveIntensity: 0.35 })
  const bulb = new MeshBasicMaterial({ color: 0x3a4148 })

  /** Wallpaper: amber fans on navy, drawn once and repeated. */
  const pattern = document.createElement('canvas')
  pattern.width = pattern.height = 128
  const pen = pattern.getContext('2d')!
  pen.fillStyle = '#1d3f74'
  pen.fillRect(0, 0, 128, 128)
  pen.strokeStyle = '#f5b956'
  pen.lineWidth = 4
  for (const [x, y] of [
    [64, 64],
    [0, 128],
    [128, 128],
    [64, 192],
  ])
    for (const r of [60, 42, 24]) {
      pen.beginPath()
      pen.arc(x, y, r, Math.PI, 2 * Math.PI)
      if (r === 60) pen.fill()
      pen.stroke()
    }
  const fans = new CanvasTexture(pattern)
  fans.colorSpace = SRGBColorSpace
  fans.wrapS = fans.wrapT = RepeatWrapping
  fans.repeat.set(2, 5)
  fans.anisotropy = 8
  const paper = std(0xffffff, 0.9, { map: fans })

  /**
   * A coat that sweeps across a material from left to right, with a wet edge. Moving `at` moves the edge.
   * `gloss` is how smooth the surface is afterwards.
   */
  const coating = (m: MeshStandardMaterial, at: { value: number }, to: number, edge: number, gloss: number) => {
    const colour = (hex: number) => `vec3(${new Color(hex).toArray().map((v) => v.toFixed(4))})`
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uCoat = at
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vAt;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (modelMatrix * vec4(position, 1.0)).xyz;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vAt;\nuniform float uCoat;')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float at = vAt.x + vAt.z * 0.25 + sin(vAt.y * 5.0) * 0.14 + sin(vAt.y * 13.0 + vAt.z) * 0.05;
          float done = 1.0 - smoothstep(uCoat - 0.04, uCoat + 0.04, at);
          float wet = done * smoothstep(uCoat - 0.6, uCoat - 0.1, at);
          diffuseColor.rgb = mix(diffuseColor.rgb, ${colour(to)}, done);
          diffuseColor.rgb = mix(diffuseColor.rgb, ${colour(edge)}, wet * 0.85);`,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor, ${gloss.toFixed(2)}, done);`,
        )
    }
    m.customProgramCacheKey = () => `coat ${to} ${edge}`
  }
  const paint = { value: -9 }
  const polish = { value: -9 }
  const wall = std(0xa39d95, 0.95) // bare plaster
  const feature = std(0xa39d95, 0.95)
  coating(wall, paint, 0xf4f3ee, 0xf5a930, 0.75)
  coating(feature, paint, 0x2a62ab, 0xf5a930, 0.7)
  coating(wood, polish, 0x74421c, 0xffd79a, 0.2)

  /* ---------- Shape helpers ---------- */
  const unitBox = new BoxGeometry(1, 1, 1)
  const geometries = new Set<BufferGeometry>([unitBox])
  const world = new Group()
  scene.add(world)

  const keep = <T extends BufferGeometry>(g: T) => (geometries.add(g), g)
  const solid = (o: Mesh, cast = true) => {
    o.castShadow = cast
    o.receiveShadow = true
    return o
  }

  /**
   * A box given by its min corner and size, inside a group whose origin is `anchor`
   * (0…1 on each axis), so scaling the group grows the box from that side.
   */
  function box(min: V3, size: V3, mat: Material, anchor: V3 = [0.5, 0, 0.5], parent: Object3D = world, cast = true) {
    const g = new Group()
    const m = solid(new Mesh(unitBox, mat), cast)
    m.scale.set(...size)
    m.position.set((0.5 - anchor[0]) * size[0], (0.5 - anchor[1]) * size[1], (0.5 - anchor[2]) * size[2])
    g.position.set(min[0] + anchor[0] * size[0], min[1] + anchor[1] * size[1], min[2] + anchor[2] * size[2])
    g.add(m)
    parent.add(g)
    return g
  }

  /* ---------- The build, as one timeline ---------- */
  const tl: Timeline = createTimeline({ autoplay: false, defaults: { ease: 'inOutCubic', duration: 300 } })
  /** Parts that start flat. A flat box still draws as a sliver, so `render` hides it until it has grown. */
  const parts: Object3D[] = []
  /** Grow along some axes, from stage time `at`. */
  const grow = (g: Object3D, axes: 'x' | 'y' | 'z' | 'xz' | 'xyz', at: number, duration = 260, ease = 'outCubic') => {
    const to: Record<string, number[]> = {}
    for (const a of axes) to[a] = [NIL, 1]
    tl.add(g.scale, { ...to, duration, ease }, at)
    parts.push(g)
  }

  /* Ground: fades out around the plot, so the section's own navy shows through at the edges. */
  const fadeOut = (m: Material) => {
    m.transparent = true
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vGround;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround = (modelMatrix * vec4(position, 1.0)).xz;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vGround;')
        .replace(
          '#include <opaque_fragment>',
          'diffuseColor.a *= 1.0 - smoothstep(9.0, 30.0, length(vGround));\n#include <opaque_fragment>',
        )
    }
  }
  const floorPlane = new Mesh(keep(new PlaneGeometry(160, 160)), ground)
  floorPlane.rotation.x = -Math.PI / 2
  floorPlane.position.y = -0.03
  floorPlane.receiveShadow = true
  const grid = new GridHelper(96, 96, 0x35578c, 0x24447a)
  grid.position.y = -0.01
  const gridMat = grid.material as LineBasicMaterial
  fadeOut(gridMat)
  fadeOut(ground)
  geometries.add(grid.geometry)
  world.add(floorPlane, grid)

  /* The plot */
  const PX = 7.5
  const PZ = 5.5
  const edges: [V3, V3, V3, 'x' | 'z'][] = [
    [[-PX, 0, PZ - 0.05], [PX * 2, 0.06, 0.07], [0, 0, 0.5], 'x'],
    [[PX - 0.05, 0, -PZ], [0.07, 0.06, PZ * 2], [0.5, 0, 1], 'z'],
    [[-PX, 0, -PZ], [PX * 2, 0.06, 0.07], [1, 0, 0.5], 'x'],
    [[-PX, 0, -PZ], [0.07, 0.06, PZ * 2], [0.5, 0, 0], 'z'],
  ]
  edges.forEach(([min, size, anchor, axis], i) => grow(box(min, size, amber, anchor), axis, 10 + i * 60, 90, 'inOutSine'))
  box([-PX, -0.02, -PZ], [PX * 2, 0.03, PZ * 2], plot, [0.5, 0, 0.5], world, false)

  /* While the section scrolls into view, the bare walls stand up. Everything after that is Aashaar's work on them. */
  grow(box([-4.4, 0, -2.9], [7.8, 0.3, 5.8], concrete), 'y', 10, 90)
  const column = (x: number, z: number, y: number, h: number, at: number) =>
    grow(box([x - 0.14, y, z - 0.14], [0.28, h, 0.28], frame), 'y', at, 110)
  const z0 = -2.3
  const z1 = 2.3
  ;[-3.8, -0.5, 2.8].forEach((x, i) => [z0, z1].forEach((z, j) => column(x, z, 0.3, 2.8, 60 + i * 20 + j * 10)))
  const slab = box([-4, 3.1, -2.5], [8.5, 0.25, 5], frame)
  ;[-1.3, 1.5, 4.3].forEach((x, i) => [z0, z1 - 0.5].forEach((z, j) => column(x, z, 3.35, 2.8, 210 + i * 20 + j * 10)))
  const roof = box([-1.8, 6.15, -2.8], [6.6, 0.25, 5.4], wall)
  const lower = (part: Group, from: number, at: number) => {
    tl.add(part.scale, { x: [NIL, 1], y: [NIL, 1], z: [NIL, 1], duration: 60, ease: 'outCubic' }, at)
    tl.add(part.position, { y: [from, part.position.y], duration: 150, ease: 'outQuad' }, at)
    parts.push(part)
  }
  lower(slab, 7, 120)
  lower(roof, 10, 280)
  for (let i = 0; i < 10; i++) grow(box([-3.4 + i * 0.27, 0.3, -2.1], [0.27, 0.28 * (i + 1), 1], concrete), 'y', 150 + i * 8, 60)

  const T = 0.16
  type Block = [V3, V3]
  const ground1: Block[] = [
    [
      [-4, 0.3, 2.34],
      [1.8, 2.8, T],
    ], // front, left of the door
    [
      [-2.2, 2.55, 2.34],
      [1.1, 0.55, T],
    ], // over the door
    [
      [-1.1, 0.3, 2.34],
      [0.6, 2.8, T],
    ],
    [
      [-4, 0.3, -2.5],
      [7, 2.8, T],
    ], // back
    [
      [-4, 0.3, -2.34],
      [T, 2.8, 4.68],
    ], // left
    [
      [2.84, 0.3, -2.34],
      [T, 2.8, 2.5],
    ], // right, behind the corner glass
  ]
  const upper: Block[] = [
    [
      [-1.5, 3.35, 1.84],
      [2.1, 2.8, T],
    ], // behind the louvres
    [
      [0.6, 3.35, 1.84],
      [3.9, 0.45, T],
    ], // sill
    [
      [0.6, 5.75, 1.84],
      [3.9, 0.4, T],
    ], // head
    [
      [-1.5, 3.35, -2.5],
      [6, 2.8, T],
    ],
    [
      [-1.5, 3.35, -2.34],
      [T, 2.8, 4.18],
    ],
    [
      [4.34, 3.35, -2.34],
      [T, 2.8, 2.4],
    ],
    [
      [4.34, 3.35, 0.06],
      [T, 0.45, 1.94],
    ],
    [
      [4.34, 5.75, 0.06],
      [T, 0.4, 1.94],
    ],
  ]
  ground1.forEach(([m, s], i) => grow(box(m, s, wall), 'y', 200 + i * 16, 110))
  upper.forEach(([m, s], i) => grow(box(m, s, i ? wall : feature), 'y', 300 + i * 12, 100))

  /* Stage 1, Water Proofing: a coating is rolled over the roof and the terrace, then rain runs off it. */
  const rollGeo = keep(new CylinderGeometry(1, 1, 1, 28))
  const rollOut = (min: V3, w: number, d: number, at: number, duration: number) => {
    const sheet = box(min, [w, 0.05, d], membrane, [0, 0, 0.5], world, false)
    grow(sheet, 'x', at, duration, 'inOutSine')
    const roll = new Group()
    const tube = solid(new Mesh(rollGeo, membrane))
    tube.rotation.x = Math.PI / 2
    tube.scale.set(0.3, d + 0.1, 0.3)
    const core = solid(new Mesh(rollGeo, amber))
    core.rotation.x = Math.PI / 2
    core.scale.set(0.09, d + 0.5, 0.09)
    roll.add(tube, core)
    roll.position.set(min[0], min[1] + 0.3, min[2] + d / 2)
    world.add(roll)
    parts.push(roll)
    tl.add(roll.scale, { x: [NIL, 1], y: [NIL, 1], z: [NIL, 1], duration: 50, ease: 'outBack' }, at - 50)
    tl.add(roll.position, { x: [min[0], min[0] + w], y: [min[1] + 0.3, min[1] + 0.12], duration, ease: 'inOutSine' }, at)
    tl.add(roll.scale, { x: 0.4, y: 0.4, duration, ease: 'inOutSine' }, at)
    tl.add(roll.scale, { x: NIL, y: NIL, z: NIL, duration: 40, ease: 'inQuad' }, at + duration)
  }
  rollOut([-1.8, 6.4, -2.8], 6.6, 5.4, 470, 260)
  rollOut([-4, 3.35, -2.5], 2.5, 5, 600, 190)

  const wet = { v: 0 }
  tl.add(wet, { v: [0, 1], duration: 90, ease: 'linear' }, 760)
  tl.add(wet, { v: 0, duration: 130, ease: 'linear' }, UNIT + 60)
  const DROPS = light ? 260 : 520
  const drops = Array.from({ length: DROPS }, () => ({
    x: 0,
    y: 14 * Math.random(),
    z: 0,
    s: 0.7 + Math.random() * 0.5,
    floor: 0,
  }))
  const aim = (d: (typeof drops)[number]) => {
    d.x = Math.random() * 15 - 7.5
    d.z = Math.random() * 11 - 5.5
    const onRoof = d.x > -1.8 && d.x < 4.8 && d.z > -2.8 && d.z < 2.6
    const onTerrace = d.x > -4 && d.x < -1.5 && Math.abs(d.z) < 2.5
    d.floor = onRoof ? 6.47 : onTerrace ? 3.42 : 0.02
  }
  drops.forEach(aim)
  const streaks = keep(new BufferGeometry())
  const ends = new Float32Array(DROPS * 6)
  streaks.setAttribute('position', new BufferAttribute(ends, 3))
  const rainMat = new LineBasicMaterial({ color: 0xcfe0f7, transparent: true, opacity: 0 })
  const rain = new LineSegments(streaks, rainMat)
  rain.frustumCulled = false
  const RINGS = 110
  const ringMat = new MeshBasicMaterial({ color: 0xdfeafa, transparent: true, opacity: 0.6, depthWrite: false })
  const rings = new InstancedMesh(keep(new RingGeometry(0.78, 1, 20).rotateX(-Math.PI / 2)), ringMat, RINGS)
  rings.frustumCulled = false
  const splashes = Array.from({ length: RINGS }, () => ({ x: 0, y: 0, z: 0, age: 1 }))
  let nextSplash = 0
  world.add(rain, rings)
  const place = new Matrix4()
  const pour = (dt: number) => {
    rain.visible = rings.visible = wet.v > 0.01
    if (!rain.visible) return
    rainMat.opacity = wet.v * 0.6
    drops.forEach((d, i) => {
      d.y -= dt * 15 * d.s
      if (d.y < d.floor) {
        splashes[nextSplash] = { x: d.x, y: d.floor, z: d.z, age: 0 }
        nextSplash = (nextSplash + 1) % RINGS
        aim(d)
        d.y = 11 + Math.random() * 3
      }
      ends.set([d.x, d.y, d.z, d.x + 0.03, d.y + 0.55 * d.s, d.z], i * 6)
    })
    streaks.attributes.position.needsUpdate = true
    splashes.forEach((s, i) => {
      s.age += dt * 2.6
      const r = s.age < 1 ? (0.04 + s.age * 0.24) * wet.v : 0
      rings.setMatrixAt(i, place.makeScale(r, 1, r).setPosition(s.x, s.y, s.z))
    })
    rings.instanceMatrix.needsUpdate = true
  }

  /* Stage 2, Carpenter Work: floors, door, window frames, louvres and a pergola, all in raw wood. */
  const C = UNIT
  for (let i = 0; i < 9; i++) {
    grow(box([-3.8, 0.3, -2.3 + i * 0.515], [6.6, 0.04, 0.5], wood, [0, 0, 0.5], world, false), 'x', C + 40 + i * 16, 150)
    grow(box([-1.3, 3.35, -2.3 + i * 0.46], [5.6, 0.04, 0.445], wood, [0, 0, 0.5], world, false), 'x', C + 110 + i * 16, 150)
  }
  const joinery: Block[] = [
    [
      [-2.28, 0.3, 2.34],
      [0.09, 2.34, 0.22],
    ], // door frame
    [
      [-1.11, 0.3, 2.34],
      [0.09, 2.34, 0.22],
    ],
    [
      [-0.5, 0.3, 2.36],
      [0.1, 2.8, 0.13],
    ], // ground floor glazing
    [
      [1.2, 0.3, 2.36],
      [0.1, 2.8, 0.13],
    ],
    [
      [2.86, 0.3, 2.34],
      [0.14, 2.8, 0.14],
    ],
    [
      [0.6, 3.8, 1.86],
      [0.1, 1.95, 0.13],
    ], // upper floor glazing
    [
      [2.5, 3.8, 1.86],
      [0.1, 1.95, 0.13],
    ],
    [
      [4.35, 3.8, 1.84],
      [0.14, 1.95, 0.14],
    ],
  ]
  joinery.forEach(([m, s], i) => grow(box(m, s, wood), 'y', C + 230 + i * 24, 140))
  const rails: Block[] = [
    [
      [-2.28, 2.55, 2.34],
      [1.26, 0.1, 0.22],
    ],
    [
      [-0.5, 3, 2.35],
      [3.5, 0.1, 0.15],
    ],
    [
      [0.6, 3.76, 1.85],
      [3.9, 0.08, 0.15],
    ],
    [
      [0.6, 5.68, 1.85],
      [3.9, 0.08, 0.15],
    ],
  ]
  rails.forEach(([m, s], i) => grow(box(m, s, wood, [0, 0, 0.5]), 'x', C + 330 + i * 30, 140))
  const door = box([-2.19, 0.3, 2.4], [1.08, 2.25, 0.08], wood, [0, 0, 0.5])
  grow(door, 'x', C + 480, 120)
  for (const [y, h] of [
    [0.5, 0.8],
    [1.5, 0.85],
  ])
    for (const x of [0.12, 0.6]) box([x, y - 0.3, 0.02], [0.36, h, 0.05], wood, undefined, door)
  box([0.96, 0.95, 0.04], [0.05, 0.32, 0.1], amber, undefined, door)
  for (let i = 0; i < 10; i++)
    grow(box([-1.42 + i * 0.205, 3.4, 2.02], [0.08, 2.68, 0.14], wood, [0.5, 1, 0.5]), 'y', C + 470 + i * 16, 130)
  // Pergola: posts stand up, then the beams drop into place
  for (const z of [-2.25, 0, 2.2]) grow(box([-3.92, 3.4, z], [0.14, 2.3, 0.14], wood), 'y', C + 560, 130)
  grow(box([-3.94, 5.7, -2.6], [0.18, 0.18, 5.2], wood, [0.5, 0, 0]), 'z', C + 640, 120)
  for (let i = 0; i < 9; i++) {
    const beam = box([-4.3, 5.88, -2.45 + i * 0.6], [2.8, 0.16, 0.09], wood)
    tl.add(beam.position, { y: [8.6, 5.88], duration: 130, ease: 'outBounce' }, C + 700 + i * 24)
    tl.add(beam.scale, { x: [NIL, 1], y: [NIL, 1], z: [NIL, 1], duration: 50 }, C + 700 + i * 24)
    parts.push(beam)
  }
  // Terrace rail
  for (let i = 0; i < 5; i++) grow(box([-3.93 + i * 0.58, 3.4, 2.4], [0.05, 0.9, 0.05], wood), 'y', C + 640 + i * 16, 90)
  for (const y of [3.75, 4.25]) grow(box([-3.95, y, 2.39], [2.45, 0.05, 0.07], wood, [0, 0, 0.5]), 'x', C + 720, 110)
  for (const y of [3.75, 4.25]) grow(box([-3.97, y, -2.4], [0.07, 0.05, 4.8], wood, [0.5, 0, 1]), 'z', C + 740, 110)

  /* Stage 3, Interior Works and Wallpaper: rolls drop down the back walls, then furniture, lamps and glass. */
  const I = 2 * UNIT
  const pop = (g: Object3D, at: number) => grow(g, 'xyz', at, 130, 'outBack')
  for (let i = 0; i < 6; i++) {
    const w = 1.113
    grow(
      box([-3.84 + i * w, 0.34, -2.34], [w, 2.76, 0.03], paper, [0.5, 1, 0.5], world, false),
      'y',
      I + 40 + i * 45,
      200,
      'inOutSine',
    )
    const u = 0.947
    grow(
      box([-1.34 + i * u, 3.39, -2.34], [u, 2.76, 0.03], paper, [0.5, 1, 0.5], world, false),
      'y',
      I + 130 + i * 45,
      200,
      'inOutSine',
    )
  }
  const sofa = new Group()
  sofa.position.set(1.1, 0.34, -1.2)
  box([-1.1, 0, -0.4], [2.2, 0.42, 0.85], cloth, undefined, sofa)
  box([-1.1, 0, -0.6], [2.2, 0.85, 0.22], cloth, undefined, sofa)
  box([-1.25, 0, -0.6], [0.2, 0.6, 1.05], cloth, undefined, sofa)
  box([1.05, 0, -0.6], [0.2, 0.6, 1.05], cloth, undefined, sofa)
  box([-0.9, 0.42, -0.36], [0.5, 0.42, 0.16], cushion, undefined, sofa)
  box([0.4, 0.42, -0.36], [0.5, 0.42, 0.16], amber, undefined, sofa)
  const rug = box([-0.4, 0.34, -0.9], [3, 0.03, 2.4], cushion, undefined, world, false)
  const table = new Group()
  table.position.set(1.1, 0.34, 0.4)
  box([-0.6, 0.3, -0.35], [1.2, 0.07, 0.7], wood, undefined, table)
  box([-0.4, 0, -0.2], [0.8, 0.3, 0.4], dark, undefined, table)
  const bed = new Group()
  bed.position.set(2.8, 3.39, -1.1)
  box([-0.9, 0, -1], [1.8, 0.45, 2], cloth, undefined, bed)
  box([-1, 0, -1.2], [2, 1, 0.14], wood, undefined, bed)
  box([-0.92, 0.45, 0.1], [1.84, 0.06, 0.8], cushion, undefined, bed)
  box([-0.75, 0.45, -0.95], [0.65, 0.14, 0.4], stone, undefined, bed)
  box([0.1, 0.45, -0.95], [0.65, 0.14, 0.4], stone, undefined, bed)
  const wardrobe = box([-1.25, 3.39, -2.28], [1.9, 2.2, 0.6], wood)
  world.add(sofa, table, bed)
  ;[rug, sofa, table, wardrobe, bed].forEach((g, i) => pop(g, I + 330 + i * 50))
  const pane = (min: V3, size: V3) => {
    const p = box(min, size, glass, undefined, world, false)
    p.children[0].renderOrder = 2
    p.children[0].receiveShadow = false
  }
  pane([-0.5, 0.3, 2.4], [3.45, 2.8, 0.04])
  pane([2.91, 0.3, 0.16], [0.04, 2.8, 2.26])
  pane([0.6, 3.8, 1.9], [3.85, 1.95, 0.04])
  pane([4.4, 3.8, 0.06], [0.04, 1.95, 1.86])
  tl.add(glass, { opacity: [0, 0.16], duration: 200 }, I + 760)

  const bulbGeo = keep(new SphereGeometry(0.17, 16, 12))
  const lamps = (
    [
      [1, 2.25, 0],
      [2.8, 5.25, -0.2],
      [-2.6, 2.3, 1.2],
    ] as V3[]
  ).map((p, i) => {
    const b = new Mesh(bulbGeo, bulb)
    b.position.set(...p)
    const l = new PointLight(0xffd3a1, 0, 9, 1.6)
    l.position.set(p[0], p[1] - 0.1, p[2])
    world.add(b, l)
    parts.push(b)
    tl.add(b.scale, { x: [NIL, 1], y: [NIL, 1], z: [NIL, 1], duration: 120, ease: 'outBack' }, I + 480)
    tl.add(l, { intensity: [0, 9], duration: 160, ease: 'outQuad' }, I + 640)
    grow(box([p[0] - 0.015, p[1] + 0.15, p[2] - 0.015], [0.03, 0.68, 0.03], dark), 'y', I + 440 + i * 20, 90)
    return l
  })
  const off = new Color(0x3a4148)
  const on = new Color(0xffe3b0)
  const glow = { v: 0 }
  tl.add(glow, { v: [0, 1], duration: 160, onRender: () => bulb.color.lerpColors(off, on, glow.v) }, I + 640)

  /* Stage 4, Wood Polishing: the polish runs over every piece of wood, with light on its wet edge. */
  tl.add(polish, { value: [-6, 7], duration: 720, ease: 'inOutSine' }, 3 * UNIT + 120)

  /* Stage 5, Painting Service: the last coat, then the garden and the evening. */
  const P = 4 * UNIT
  tl.add(paint, { value: [-6, 7], duration: 480, ease: 'inOutSine' }, P + 10)
  const bare = frame.color.clone()
  const white = new Color(0xeeede8)
  const coat = { v: 0 }
  tl.add(coat, { v: [0, 1], duration: 300, onRender: () => frame.color.lerpColors(bare, white, coat.v) }, P + 120)
  for (let i = 0; i < 4; i++) pop(box([-2.35, 0.01, 2.95 + i * 0.64], [1.4, 0.06, 0.48], stone), P + 400 + i * 35)
  pop(box([0.6, 0.01, 3.35], [5.6, 0.1, 1.75], stone), P + 430)
  grow(box([0.8, 0.08, 3.52], [5.2, 0.05, 1.4], water, [0, 0, 0.5], world, false), 'x', P + 520, 190)
  const grass = new Color(0x3a5a44)
  const soil = plot.color.clone()
  const green = { v: 0 }
  tl.add(green, { v: [0, 1], duration: 350, onRender: () => plot.color.lerpColors(soil, grass, green.v) }, P + 320)
  const crown = keep(new IcosahedronGeometry(1, 2))
  const trunk = keep(new CylinderGeometry(0.06, 0.1, 1, 8))
  const trees: [number, number, number][] = [
    [-5.9, 3.9, 1],
    [-6.3, 0.4, 1.35],
    [6.3, -3.6, 1.45],
    [5.9, 0.6, 0.85],
    [-5.4, -4.1, 1.5],
    [0.6, -4.3, 1.2],
  ]
  trees.forEach(([x, z, s], i) => {
    const t = new Group()
    t.position.set(x, 0, z)
    const trunkMesh = solid(new Mesh(trunk, trunkMat))
    trunkMesh.position.y = 0.5 * s
    trunkMesh.scale.set(s, 1.2 * s, s)
    t.add(trunkMesh)
    ;(
      [
        [0, 1.7, 0, 0.75],
        [0.38, 1.35, 0.2, 0.5],
        [-0.36, 1.4, -0.14, 0.52],
      ] as const
    ).forEach(([cx, cy, cz, r], j) => {
      const c = solid(new Mesh(crown, j ? leafDark : leaf))
      c.position.set(cx * s, cy * s, cz * s)
      c.scale.set(r * s, r * s * 1.1, r * s)
      t.add(c)
    })
    world.add(t)
    grow(t, 'xyz', P + 470 + i * 40, 190, 'outBack')
  })
  ;(
    [
      [-7.2, 0, -5.2, 14.4, 0.4],
      [-7.2, 0, 4.9, 4.4, 0.35],
    ] as const
  ).forEach(([x, y, z, w, d], i) => grow(box([x, y, z], [w, 0.65, d], leafDark), 'y', P + 500 + i * 60, 160))
  // The day turns to evening: softer sky, lower sun, warm rooms.
  tl.add(sun, { intensity: [3, 2.1], duration: 420 }, P + 420)
  tl.add(sky, { intensity: [1.5, 1.2], duration: 420 }, P + 420)
  tl.add(glass, { opacity: 0.4, emissiveIntensity: [0, 0.5], duration: 320 }, P + 560)
  lamps.forEach((l) => tl.add(l, { intensity: 15, duration: 320 }, P + 560))
  tl.add(gridMat, { opacity: [1, 0.35], duration: 400 }, P + 300)

  /* Camera: angle around the house, height angle, distance, and what it looks at. */
  const cam = { az: 0.05, el: 0.9, r: 34, y: 1 }
  const shot = (to: Partial<typeof cam>, at: number, duration: number) => tl.add(cam, { ...to, duration, ease: 'inOutSine' }, at)
  shot({ az: 0.42, el: 0.52, r: 27, y: 3.6 }, 60, 640)
  shot({ az: -0.3, el: 0.26, r: 25, y: 3 }, UNIT, 640)
  shot({ az: 0.16, el: 0.12, r: 20, y: 3.1 }, 2 * UNIT, 560)
  shot({ az: -0.34, el: 0.13, r: 20.5, y: 3 }, 3 * UNIT, 800)
  shot({ az: 0.46, el: 0.17, r: 27.5, y: 2.9 }, P, 900)

  /* Make the timeline exactly STAGES * UNIT long. */
  tl.add({ hold: 0 }, { hold: 1, duration: 1 }, STAGES * UNIT - 1)

  /* ---------- Frame ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let fit = 1
  let settled: ReturnType<typeof setTimeout> | undefined
  /** Once nothing has moved for a while: one last frame, in full detail if a slow device had lowered it */
  const settle = () => {
    if (sharp.rest()) renderer.render(scene, camera)
  }
  const target = new Vector3()

  return {
    setProgress: (p) => {
      tl.seek(Math.min(Math.max(p, 0), 1) * STAGES * UNIT)
      sun.shadow.needsUpdate = true
    },
    ready: () => renderer.compileAsync(scene, camera),
    setPointer: (x, y) => {
      pointer.tx = x
      pointer.ty = y
    },
    resize: (w, h, left, shiftY) => {
      sharp.fit(w, h)
      camera.aspect = w / h
      // Distances above suit a 16:10 window; narrower ones step back so the plot still fits.
      fit = Math.max(0.98, 1.5 / (w / h) ** 0.8) * Math.max(1, left ? (0.64 * w) / (w - left) : 1)
      camera.setViewOffset(w, h, -left / 2, -shiftY * h, w, h)
      camera.updateProjectionMatrix()
    },
    render: (gap, moving = false) => {
      clearTimeout(settled)
      sharp.pace(gap)
      const near = follow(0.05, gap)
      pointer.x += (pointer.tx - pointer.x) * near
      pointer.y += (pointer.ty - pointer.y) * near
      const az = cam.az + pointer.x * 0.12
      const el = cam.el - pointer.y * 0.05
      const r = cam.r * fit
      target.set(0, cam.y, 0)
      camera.position.set(Math.sin(az) * Math.cos(el) * r, cam.y + Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r)
      camera.lookAt(target)
      for (const o of parts) o.visible = Math.min(o.scale.x, o.scale.y, o.scale.z) > 0.002
      pour(Math.min(Math.max(gap, 0), 50) / 1000)
      const moves = wet.v > 0.01 || Math.hypot(pointer.tx - pointer.x, pointer.ty - pointer.y) > 0.002
      renderer.render(scene, camera)
      if (!moves && !moving) settled = setTimeout(settle, 600)
      return moves
    },
    dispose: () => {
      clearTimeout(settled)
      tl.cancel()
      geometries.forEach((g) => g.dispose())
      fans.dispose()
      rings.dispose()
      scene.traverse((o) => {
        const m = (o as Mesh).material
        if (m) (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose())
      })
      sun.shadow.map?.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
