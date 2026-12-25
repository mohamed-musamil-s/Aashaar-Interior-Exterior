import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  LatheGeometry,
  WebGLRenderer,
  type Material,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { loadTexture } from '@/lib/load-texture'
import { keepSharp } from '@/lib/sharp'

/*
 * The front door in the contact section starts as raw wood. Each main answer brings the brush back for another coat:
 * primer, stain, polish. Sending the enquiry opens the finished door on a bright room.
 */
export type DoorScene = {
  /** How many of the three main answers are in place, 0…3 */
  setAnswers: (n: number) => void
  setOpen: (open: boolean) => void
  /** -1…1 on each axis */
  setPointer: (x: number, y: number) => void
  resize: (w: number, h: number) => void
  /** Pass `jump` to go straight to the current state (reduced motion). */
  render: (time: number, jump?: boolean) => void
  dispose: () => void
}

const DOOR = { w: 2.1, h: 4.5, t: 0.12 }
const LOCK = new Vector3(DOOR.w - 0.24, -0.12, DOOR.t / 2)
const { lerp, smoothstep, clamp } = MathUtils

export function createDoorScene(
  host: HTMLElement,
  { light = false, photo, onPhoto }: { light?: boolean; photo: string; onPhoto: () => void },
): DoorScene {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: light ? 'low-power' : 'high-performance' })
  const sharp = keepSharp(renderer)
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1
  renderer.shadowMap.enabled = true
  host.append(renderer.domElement)
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'

  const scene = new Scene()
  scene.background = new Color('#11284b')
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = env.texture
  scene.environmentIntensity = 0.35
  pmrem.dispose()

  const camera = new PerspectiveCamera(34, 1, 0.1, 40)
  const mat = (color: string, roughness = 0.8, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness })
  const wallMat = mat('#1b3a6b', 0.95)
  const trimMat = mat('#22467f', 0.7)
  const doorMat = mat('#d9bf97', 0.9)
  const brass = mat('#f0b04a', 0.26, 1)
  // Its own copy of the reflections, so the metal can be brighter than the walls
  brass.envMap = env.texture
  brass.envMapIntensity = 1.15

  const box = (w: number, h: number, d: number, m: Material, x = 0, y = 0, z = 0) => {
    const b = new Mesh(new BoxGeometry(w, h, d), m)
    b.position.set(x, y, z)
    b.castShadow = b.receiveShadow = true
    return b
  }

  /*
   * Coats on the wood. `coats` runs from 0 to 3, and every whole number is one finished coat, brushed on from the top.
   * The grain is drawn by the shader, so it stays sharp close up.
   */
  const coats = { value: 0 }
  const hang = { value: new Matrix4() } // from the world to the door, so the grain swings with it
  doorMat.onBeforeCompile = (shader) => {
    shader.uniforms.uCoats = coats
    shader.uniforms.uHang = hang
    const colour = (hex: string) => `vec3(${new Color(hex).toArray().map((v) => v.toFixed(4))})`
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt;\nuniform mat4 uHang;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (uHang * modelMatrix * vec4(position, 1.0)).xyz;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vAt;
        uniform float uCoats;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }
        float coat(float n) {
          float edge = 2.4 - (uCoats - n) * 4.8;
          return smoothstep(edge - 0.02, edge + 0.02, vAt.y + noise(vec2(vAt.x * 26.0, n * 9.0)) * 0.12);
        }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 at = vec2(vAt.x * 9.0 + noise(vec2(vAt.x * 2.0, vAt.y * 0.55)) * 2.6, vAt.y * 0.35);
        float grain = noise(vec2(at.x * 5.0, at.y * 1.6)) * 0.6 + noise(vec2(at.x * 17.0, at.y * 3.0)) * 0.4;
        float one = coat(0.0), two = coat(1.0), three = coat(2.0);
        vec3 raw = mix(${colour('#a98a5e')}, ${colour('#e6cda4')}, grain);
        vec3 primed = mix(${colour('#8e5a2c')}, ${colour('#c98f55')}, grain);
        vec3 stained = mix(${colour('#4a240d')}, ${colour('#97562a')}, grain);
        diffuseColor.rgb = mix(mix(mix(raw, primed, one), stained, two), stained * 1.08, three);`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(mix(0.95, 0.7, one), 0.48, two), 0.16, three);`,
      )
  }

  // Wall with the doorway cut out of it, skirting and panel mouldings
  const floorY = -DOOR.h / 2
  const top = DOOR.h / 2
  const side = DOOR.w / 2
  const far = 9
  scene.add(
    box(far, 12, 0.3, wallMat, -side - far / 2, 0, -0.15),
    box(far, 12, 0.3, wallMat, side + far / 2, 0, -0.15),
    box(DOOR.w, 6, 0.3, wallMat, 0, top + 3, -0.15),
    box(far, 0.34, 0.06, trimMat, -side - far / 2 - 0.16, floorY + 0.17, 0.03),
    box(far, 0.34, 0.06, trimMat, side + far / 2 + 0.16, floorY + 0.17, 0.03),
    // Architrave
    box(0.17, DOOR.h + 0.17, 0.1, trimMat, -side - 0.085, 0.085, 0.05),
    box(0.17, DOOR.h + 0.17, 0.1, trimMat, side + 0.085, 0.085, 0.05),
    box(DOOR.w, 0.17, 0.1, trimMat, 0, top + 0.085, 0.05),
  )
  const strip = (x: number, y: number, w: number, h: number) => {
    for (const [a, b, c, d] of [
      [x, y + h / 2, w, 0.03],
      [x, y - h / 2, w, 0.03],
      [x - w / 2, y, 0.03, h],
      [x + w / 2, y, 0.03, h],
    ])
      scene.add(box(c, d, 0.03, trimMat, a, b, 0.015))
  }
  for (const s of [-1, 1]) for (const n of [0, 1]) strip(s * (side + 1.25 + n * 1.9), 0.35, 1.5, 3.4)

  // What is behind the door
  const viewMat = new MeshBasicMaterial({ color: '#ffe2ab', toneMapped: false })
  const view = new Mesh(new PlaneGeometry(9.6, 6.4), viewMat)
  view.position.set(1.3, 0.35, -2.4)
  view.visible = false
  scene.add(view)
  let gone = false
  void loadTexture(photo).then(
    (t) => {
      if (gone) return t.dispose()
      t.colorSpace = SRGBColorSpace
      viewMat.map = t
      viewMat.color.set('#ffffff')
      viewMat.needsUpdate = true
      still = true
      onPhoto()
    },
    () => {},
  )

  const floor = new Mesh(new PlaneGeometry(24, 8), mat('#1b3765', 0.35))
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, floorY, 4)
  floor.receiveShadow = true
  scene.add(floor)

  // The door, hung on its left edge
  const door = new Group()
  door.position.set(-side, 0, -0.04)
  const leaf = box(DOOR.w - 0.02, DOOR.h - 0.02, DOOR.t, doorMat, DOOR.w / 2)
  door.add(leaf)
  const panel = (x: number, y: number, w: number, h: number) => {
    const z = DOOR.t / 2
    const b = 0.07
    door.add(
      box(w, b, 0.1, doorMat, x, y + h / 2, z),
      box(w, b, 0.1, doorMat, x, y - h / 2, z),
      box(b, h, 0.1, doorMat, x - w / 2, y, z),
      box(b, h, 0.1, doorMat, x + w / 2, y, z),
      box(w - 0.24, h - 0.24, 0.07, doorMat, x, y, z),
    )
  }
  for (const x of [0.6, 1.5]) {
    panel(x, 1.2, 0.62, 1.6)
    panel(x, -1.35, 0.62, 1.3)
  }
  // Lock plate with its keyhole, and a lever handle
  const plate = box(0.24, 0.92, 0.03, brass, LOCK.x, LOCK.y + 0.2, LOCK.z + 0.015)
  const rose = new Mesh(new CylinderGeometry(0.1, 0.1, 0.05, 40), brass)
  rose.rotation.x = Math.PI / 2
  rose.position.set(LOCK.x, LOCK.y, LOCK.z + 0.04)
  const stem = new Mesh(new CylinderGeometry(0.04, 0.04, 0.16, 24), brass)
  stem.rotation.x = Math.PI / 2
  stem.position.set(LOCK.x, LOCK.y + 0.46, LOCK.z + 0.1)
  const lever = new Group()
  lever.position.set(LOCK.x, LOCK.y + 0.46, LOCK.z + 0.18)
  const bar = new Mesh(new CylinderGeometry(0.036, 0.03, 0.52, 24), brass)
  bar.rotation.z = Math.PI / 2
  bar.position.x = -0.22
  lever.add(bar)
  const dark = mat('#2a1a08', 0.9)
  const eye = new Mesh(new CylinderGeometry(0.026, 0.026, 0.02, 20), dark)
  eye.rotation.x = Math.PI / 2
  eye.position.set(LOCK.x, LOCK.y + 0.015, LOCK.z + 0.06)
  door.add(plate, rose, stem, lever, eye, box(0.024, 0.07, 0.02, dark, LOCK.x, LOCK.y - 0.03, LOCK.z + 0.06))
  scene.add(door)

  // A flat brush: bristles, a metal band and a turned handle. It stands on the y axis with its bristles down.
  const brush = new Group() // place
  const tilt = new Group()
  const bristle = mat('#f3e3c4', 0.95)
  const bristles = Array.from({ length: 26 }, (_, i) => {
    const b = box(0.0165, 0.3, 0.085, bristle, -0.205 + i * 0.0164, -0.15 + Math.sin(i * 7.3) * 0.008, 0)
    b.geometry.translate(0, 0, Math.sin(i * 3.1) * 0.006)
    return b
  })
  const load = box(0.43, 0.13, 0.095, mat('#8f4d1f', 0.25), 0, -0.25, 0) // the polish on it
  const steel = mat('#dfe6f0', 0.3, 0.9)
  const handle = new Mesh(
    new LatheGeometry(
      [
        [0, 0],
        [0.17, 0],
        [0.185, 0.1],
        [0.1, 0.26],
        [0.058, 0.4],
        [0.075, 0.62],
        [0.09, 0.8],
        [0.06, 0.95],
        [0, 0.98],
      ].map(([x, y]) => new Vector2(x, y)),
      32,
    ),
    mat('#f5a930', 0.35),
  )
  handle.scale.z = 0.4
  handle.position.y = 0.17
  handle.castShadow = true
  tilt.add(...bristles, load, box(0.44, 0.19, 0.11, steel, 0, 0.08, 0), handle)
  brush.add(tilt)
  door.add(brush)

  // Light
  const sun = new DirectionalLight('#fff1d8', 2.6)
  sun.position.set(-3.5, 4.5, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(light ? 1024 : 2048, light ? 1024 : 2048)
  sun.shadow.radius = 5
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 })
  const glow = new PointLight('#ffd99a', 0, 12, 1.4)
  glow.position.set(0.5, 0.2, -1.1)
  scene.add(new HemisphereLight('#dfe8f7', '#16294a', 0.55), sun, glow)

  // Dust that drifts out with the light
  const COUNT = light ? 70 : 150
  const spots = new Float32Array(COUNT * 3)
  const seed = Array.from({ length: COUNT }, () => [Math.random(), Math.random(), Math.random()])
  const dustGeo = new BufferGeometry()
  dustGeo.setAttribute('position', new BufferAttribute(spots, 3))
  const dustMat = new PointsMaterial({
    color: '#ffe2ab',
    size: 0.035,
    transparent: true,
    opacity: 0,
    blending: AdditiveBlending,
    depthWrite: false,
  })
  const dust = new Points(dustGeo, dustMat)
  dust.frustumCulled = false
  scene.add(dust)

  const goal = { answers: 0, open: 0 }
  const now = { answers: 0, open: 0, turn: 0 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let work = 0
  let still = true // something changed that needs a frame
  let last = 0
  let aspect = 1
  const from = new Vector3()
  const at = new Vector3()
  const mix = (a: [number, number, number], b: [number, number, number], t: number, out: Vector3) =>
    out.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t))

  const render = (time: number, jump = false) => {
    const dt = Math.min((time - last) / 1000, 0.05) || 0.016
    if (!jump && time - last < 1000) sharp.pace(time - last)
    last = time
    const ease = (rate: number) => (jump ? 1 : 1 - Math.exp(-dt * rate))
    // A coat takes about a second and a half, and starts once the brush is there
    const step = goal.answers - now.answers
    now.answers = jump ? goal.answers : now.answers + clamp(step, -dt * 1.6, dt * 0.62)
    // The door waits for its last coat.
    const ready = now.answers > 2.85 || !goal.open
    if (ready || jump) now.open += (goal.open - now.open) * ease(goal.open ? 1.5 : 3)
    pointer.x += (pointer.tx - pointer.x) * ease(4)
    pointer.y += (pointer.ty - pointer.y) * ease(4)

    const t = jump ? 0 : time / 1000
    const open = smoothstep(now.open, 0, 1)
    coats.value = now.answers
    // At work while a coat is going on; between coats the brush waits beside the door.
    const left = goal.answers - now.answers
    work += ((left > 0.03 && !jump ? 1 : 0) - work) * ease(5)
    const edge = 2.3 - (now.answers - Math.floor(Math.min(now.answers, 2.999))) * 4.7
    // It waits below the lock, so the handle can be seen
    const rest = lerp(-0.95, -1.5, clamp((0.65 - aspect) / 0.28, 0, 1)) + Math.sin(t * 1.3) * 0.06
    brush.position.set(
      lerp(1.78 + pointer.x * 0.08, 1.05 + Math.sin(t * 7) * 0.72, work),
      lerp(rest, clamp(edge, -1.9, 2.1) + 0.3, work),
      lerp(0.95, 0.24, work),
    )
    tilt.rotation.set(
      lerp(-0.2, 0.42, work),
      lerp(Math.sin(t * 0.7) * 0.5 + pointer.x * 0.4, 0, work),
      lerp(0.42 + Math.sin(t * 0.9) * 0.05, -Math.cos(t * 7) * 0.22, work),
    )
    load.visible = now.answers > 0.02
    brush.scale.setScalar(Math.max(1 - open * 1.2, 0.0001))
    lever.rotation.z = smoothstep(now.open, 0, 0.12) * (1 - smoothstep(now.open, 0.3, 0.6)) * 0.6
    door.rotation.y = smoothstep(now.open, 0.06, 1) * 1.3
    door.updateMatrixWorld()
    hang.value.copy(door.matrixWorld).invert()
    view.visible = now.open > 0.01
    glow.intensity = open * 26

    dustMat.opacity = open * 0.75
    if (open > 0.01) {
      seed.forEach(([a, b, c], i) => {
        const way = (c + t * (0.03 + a * 0.04)) % 1
        spots[i * 3] = (a - 0.5) * (1.6 + way * 2.4) + Math.sin(t * 0.5 + b * 9) * 0.12
        spots[i * 3 + 1] = (b - 0.5) * 4 + way * 0.5
        spots[i * 3 + 2] = -2 + way * 5
      })
      dustGeo.attributes.position.needsUpdate = true
    }

    // Closer while the coats go on; back to see the whole door when it opens.
    const near = smoothstep(now.answers, 0, 1) * (1 - open)
    mix([-1.9, 0.75, 6.5], [-1.5, 0.6, 5.7], near, from)
    mix([0.15, 0.02, 0.2], [0.2, 0.05, 0.2], near, at)
    from.lerp(new Vector3(-0.35, 0.25, 6.9), open)
    at.lerp(new Vector3(0, 0.05, 0), open)
    // Stand further back in a wide, low frame or a very narrow one.
    // In a tall, thin one (beside the letter and map on laptops) also move over, so the handle stays in view.
    const thin = clamp((0.65 - aspect) / 0.28, 0, 1)
    const back = (aspect > 1.25 ? 1 : aspect < 0.75 ? 1.12 : 1.04) + thin * 0.5
    from.sub(at).multiplyScalar(back).add(at)
    const over = thin * (1 - near) * (1 - open) * 0.38
    from.x += over
    at.x += over
    camera.position.set(from.x + pointer.x * 0.35, from.y - pointer.y * 0.22, from.z)
    camera.lookAt(at)
    renderer.render(scene, camera)
    still = false
  }

  return {
    setAnswers: (n) => {
      goal.answers = clamp(n, 0, 3)
      still = true
    },
    setOpen: (open) => {
      goal.open = open ? 1 : 0
      if (open) goal.answers = 3
      still = true
    },
    setPointer: (x, y) => {
      pointer.tx = x
      pointer.ty = y
    },
    resize: (w, h) => {
      aspect = w / h
      sharp.fit(w, h)
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      still = true
    },
    render: (time, jump) => {
      if (!jump || still) render(time, jump)
    },
    dispose: () => {
      gone = true
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof Points) {
          o.geometry.dispose()
          for (const m of [o.material].flat() as Material[]) m.dispose()
        }
      })
      viewMat.map?.dispose()
      env.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
