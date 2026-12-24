import {
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  InstancedMesh,
  Material,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Points,
  BufferAttribute,
  BufferGeometry,
  Quaternion,
  Scene,
  ShaderMaterial,
  TetrahedronGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { breathe, recordSheet } from './cloth'
import { FALL, PULL } from './drape'
import {
  clamp,
  dice,
  END,
  filling,
  HEIGHT,
  LENGTHS,
  mix,
  painting,
  part,
  priming,
  type Route,
  sanding,
  scraping,
  SKIRTING,
  smooth,
  spotting,
  STARTS,
  SWITCH,
  UNCOVER,
  WIDTH,
  WINDOW,
} from './plan'
import { buildRoom, LAMP, SOFA, TRAY } from './room'
import { makeStrip } from './strip'
import { createSurface, makeGrain } from './surface'

export type WallJob = {
  /** Plays the job from one step to another. -1 starts with a look at the damaged wall. */
  play: (from: number, to: number) => void
  pause: () => void
  resume: () => void
  /** The wall as it is after a step, without any movement. */
  show: (step: number) => void
  destroy: () => void
}
type Listener = { step: (step: number) => void; done: () => void }

const LOOK_FIRST = 0.9

/** A damaged wall in a real-looking room, repaired and painted tool by tool. Everything follows from one clock. */
export async function createJob(stage: HTMLElement, tell: Listener): Promise<WallJob> {
  const small = stage.clientWidth < 640 || matchMedia('(pointer: coarse)').matches
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  let sharpness = Math.min(devicePixelRatio, small ? 1.75 : 2)
  renderer.setPixelRatio(sharpness)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.toneMapping = NeutralToneMapping
  renderer.toneMappingExposure = 1

  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 0.5, 30)
  const light = new PMREMGenerator(renderer)
  const around = light.fromScene(new RoomEnvironment(), 0.05)
  scene.environment = around.texture
  scene.environmentIntensity = 0.3
  light.dispose()
  await breathe()

  const grain = makeGrain()
  await breathe()
  const surface = createSurface(renderer, grain, small ? 1280 : 2048)
  const wall = new Mesh(new PlaneGeometry(WIDTH, HEIGHT), surface.material)
  wall.position.y = HEIGHT / 2
  wall.receiveShadow = true
  scene.add(wall)
  await breathe()
  const room = buildRoom(grain)
  scene.add(room.scene)
  await breathe()

  const sun = new DirectionalLight('#fff0da', 1.9)
  sun.position.set(-3.4, 4.6, 5.2)
  sun.target.position.set(0, 1.1, 0.4)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048)
  sun.shadow.radius = 7
  sun.shadow.normalBias = 0.012
  sun.shadow.bias = -0.0004
  Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 2.7, bottom: -2.5, near: 1, far: 13 })
  const sky = new HemisphereLight('#eaf2ff', '#c4b6a2', 1.35)
  const glow = new PointLight('#ffb950', 0, 3.4, 1.8)
  glow.position.set(LAMP.x, 1.36, LAMP.z)
  scene.add(sun, sun.target, sky, glow)

  // The sun comes in through a window behind the viewer, so its light falls across the wall in panes
  const shutter = new Group()
  const dark = new MeshStandardMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide })
  for (const [x, y, w, h] of [
    [-3.95, 0, 4, 9],
    [3.75, 0, 4, 9],
    [0, 3.3, 9, 4],
    [0, -3.2, 9, 4],
    [-0.1, 0, 0.11, 9],
  ]) {
    const bar = new Mesh(new PlaneGeometry(w, h), dark)
    bar.position.set(x, y, 0)
    bar.castShadow = true
    shutter.add(bar)
  }
  shutter.position.copy(sun.position).lerp(sun.target.position, 0.3)
  shutter.lookAt(sun.position)
  scene.add(shutter)

  // Covers
  const film = (opacity: number) =>
    new MeshStandardMaterial({
      color: '#f4f8fc',
      roughness: 0.22,
      transparent: true,
      opacity,
      bumpMap: room.cloth,
      bumpScale: 0.35,
      depthWrite: false,
    })
  const masking = new MeshStandardMaterial({ color: '#f0cf8c', roughness: 0.8, bumpMap: room.cloth, bumpScale: 0.6 })
  const card = new MeshStandardMaterial({ color: '#a9835a', roughness: 0.9 })
  const canvasSheet = new MeshStandardMaterial({ color: '#e9e6dc', roughness: 0.95, bumpMap: room.cloth, bumpScale: 0.4 })
  const out = new Vector3(0, 0, 1)
  const wallAt = (x: number, y: number, z = 0.001) => new Vector3(x, y, z)
  type Laid = { strip: ReturnType<typeof makeStrip>; on: [number, number]; off: [number, number] }
  const strips: Laid[] = []
  const lay = (from: Vector3, to: Vector3, width: number, on: [number, number], off: [number, number], more?: object) => {
    const strip = makeStrip({ from, to, out, width, ...more }, masking, card)
    scene.add(strip.object)
    strips.push({ strip, on, off })
  }
  lay(wallAt(-WIDTH / 2, SKIRTING + 0.004, 0.022), wallAt(WIDTH / 2, SKIRTING + 0.004, 0.022), 0.055, [0.1, 1.9], [0.45, 1.75])
  {
    const { x, y, w, h } = WINDOW
    const strip = makeStrip(
      { from: wallAt(x, y + h / 2, 0.055), to: wallAt(x, y - h / 2, 0.055), out, width: w + 0.02, thick: 0.06 },
      film(0.62),
      card,
    )
    scene.add(strip.object)
    strips.push({ strip, on: [0.5, 1.45], off: [0.5, 1.7] })
    const [l, r, t, b] = [x - w / 2 - 0.004, x + w / 2 + 0.004, y + h / 2 + 0.004, y - h / 2 - 0.004]
    const edge = 0.056
    lay(wallAt(l - 0.02, t, edge), wallAt(r + 0.02, t, edge), 0.05, [1.3, 1.75], [0.05, 0.6])
    lay(wallAt(r, t + 0.02, edge), wallAt(r, b - 0.02, edge), 0.05, [1.7, 2.15], [0.15, 0.75])
    lay(wallAt(r + 0.05, b, 0.095), wallAt(l - 0.05, b, 0.095), 0.05, [2.1, 2.5], [0.25, 0.85])
    lay(wallAt(l, b - 0.02, edge), wallAt(l, t + 0.02, edge), 0.05, [2.45, 2.9], [0.3, 0.95])
  }
  for (const [i, x] of [-0.045, 0, 0.045].entries())
    lay(
      wallAt(SWITCH.x + x, SWITCH.y + 0.105, 0.026),
      wallAt(SWITCH.x + x, SWITCH.y - 0.105, 0.026),
      0.055,
      [2.7 + i * 0.25, 2.95 + i * 0.25],
      [0.2 + i * 0.1, 0.7 + i * 0.1],
      { thick: 0.07 },
    )
  {
    const strip = makeStrip(
      {
        from: new Vector3(2.9, 0.003, 0.29),
        to: new Vector3(-2.9, 0.003, 0.29),
        out: new Vector3(0, 1, 0),
        width: 0.52,
        thick: 0.08,
      },
      canvasSheet,
      card,
    )
    scene.add(strip.object)
    strips.push({ strip, on: [0.7, 2.5], off: [0.9, 2.1] })
  }

  const sheetLook = new MeshStandardMaterial({
    color: '#e9e8e4',
    roughness: 0.82,
    bumpMap: room.cloth,
    bumpScale: 0.8,
    side: DoubleSide,
    transparent: true,
  })
  const sofaSheet = recordSheet({
    size: small ? [36, 32] : [48, 42],
    width: 2.75,
    length: 2.15,
    middle: [SOFA.x, 2.25, SOFA.z + 0.3],
    held: [0.06, 0.35, 0.65, 0.94].map((u) => ({ at: [u, 0], to: [SOFA.x + (u - 0.5) * 2.3, 0.5, SOFA.z - 0.6] })),
    solids: room.solids,
    away: [-1.1, 3, 1.6],
    seed: 2,
  })
  const lampSheet = recordSheet({
    size: small ? [22, 22] : [30, 30],
    width: 1.45,
    length: 1.45,
    middle: [LAMP.x, 2.5, LAMP.z],
    held: [{ at: [0.5, 0.5], to: [LAMP.x, 1.475, LAMP.z] }],
    solids: room.lampSolids,
    away: [1.4, 2.6, 0.6],
    seed: 8,
  })
  const [onSofa, onLamp] = await Promise.all([sofaSheet, lampSheet])
  const sheets = [
    { ...onSofa, on: 1.7, off: 0.7 },
    { ...onLamp, on: 2.1, off: 0.3 },
  ].map((sheet) => {
    const mesh = new Mesh(sheet.geometry, sheetLook)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    scene.add(mesh)
    return { ...sheet, mesh }
  })

  // Crumbs of plaster that the scraper knocks off. Each one falls, bounces once and stays on the floor cover.
  const roll = dice(12)
  const born = (work: Route, start: number, count: number) =>
    Array.from({ length: count }, () => {
      const pass = work.passes[Math.floor(roll() * work.passes.length)]
      const t = mix(pass.from, pass.to, roll())
      const [x, y] = work.on(pass, t)
      return {
        t: start + t,
        x,
        y,
        vx: (roll() - 0.5) * 0.7,
        vz: 0.25 + roll() * 0.6,
        vy: roll() * 0.5,
        size: roll(),
        spin: roll() * 9,
      }
    })
  const crumbs = born(scraping, STARTS[1], small ? 110 : 200)
  const crumb = new InstancedMesh(
    new TetrahedronGeometry(1, 1),
    new MeshStandardMaterial({ color: '#cfc4ad', roughness: 1, flatShading: true }),
    crumbs.length,
  )
  crumb.castShadow = true
  crumb.frustumCulled = false
  scene.add(crumb)
  const matrix = new Matrix4()
  const turn = new Quaternion()
  const at = new Vector3()
  const size = new Vector3()
  const axis = new Vector3(0.5, 0.7, 0.5).normalize()
  const dropCrumbs = (t: number) => {
    const gone = part(t, STARTS[6] + UNCOVER + 0.9, STARTS[6] + UNCOVER + 1.5)
    crumb.visible = t > STARTS[1] && gone < 1
    if (!crumb.visible) return
    crumbs.forEach((c, i) => {
      const age = t - c.t
      const ground = 0.014
      const fall = (c.vy + Math.sqrt(c.vy ** 2 + 2 * 9.8 * (c.y - ground))) / 9.8
      let y = c.y + c.vy * age - 4.9 * age * age
      let out = Math.min(age, fall)
      if (age > fall) {
        const hop = age - fall
        const up = 0.9 * (0.4 + c.size)
        y = Math.max(ground, ground + up * hop - 4.9 * hop * hop)
        out += Math.min(hop, (up * 2) / 9.8) * 0.5
      }
      const s = age < 0 ? 0 : (0.004 + c.size ** 3 * 0.017) * (1 - gone)
      at.set(c.x + c.vx * out, y, Math.min(0.5, 0.03 + c.vz * out))
      crumb.setMatrixAt(i, matrix.compose(at, turn.setFromAxisAngle(axis, c.spin * (1 + out * 5)), size.set(s, s * 0.7, s)))
    })
    crumb.instanceMatrix.needsUpdate = true
  }

  // Fine dust: a little from scraping, a lot from sanding
  const motes = [...born(scraping, STARTS[1], small ? 90 : 160), ...born(sanding, STARTS[3], small ? 420 : 900)]
  const cloud = new BufferGeometry()
  cloud.setAttribute('position', new BufferAttribute(Float32Array.from(motes.flatMap(({ x, y }) => [x, y, 0.03])), 3))
  cloud.setAttribute('go', new BufferAttribute(Float32Array.from(motes.flatMap(({ t, vx, vz, size }) => [t, vx, vz, size])), 4))
  const dust = new Points(
    cloud,
    new ShaderMaterial({
      uniforms: { t: { value: 0 }, scale: { value: 1 } },
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 go; uniform float t, scale; varying float a;
        void main() {
          float age = t - go.x;
          float life = 1.1 + go.w * 1.2;
          float k = clamp(age / life, 0., 1.);
          vec3 p = position;
          float slow = 1. - exp(-age * 3.);
          p.x += go.y * .28 * slow + sin(age * 3. + go.w * 40.) * .02;
          p.y -= age * age * .22 + age * .1;
          p.z += go.z * .3 * slow;
          p.y = max(p.y, .01);
          a = age < 0. || age > life ? 0. : (1. - k) * smoothstep(0., .06, k) * (.16 + go.w * .3);
          vec4 seen = modelViewMatrix * vec4(p, 1.);
          gl_Position = a > 0. ? projectionMatrix * seen : vec4(2., 2., 2., 1.);
          gl_PointSize = scale * (.008 + go.w * go.w * .05 + k * .045) / -seen.z;
        }`,
      fragmentShader: /* glsl */ `
        varying float a;
        void main() {
          float d = length(gl_PointCoord - .5) * 2.;
          gl_FragColor = vec4(vec3(1., .985, .95), a * smoothstep(1., 0., d));
        }`,
    }),
  )
  dust.frustumCulled = false
  scene.add(dust)

  // Tools. Each one follows its own route, and comes from and goes back to a place below the picture.
  const { scraper, knife, block, roller } = room.tools
  const X = new Vector3()
  const Y = new Vector3()
  const Z = new Vector3()
  const basis = new Matrix4()
  const heading = (work: Route, t: number) => {
    const a = work.spot(clamp(t - 0.09, work.from, work.to))
    const b = work.spot(clamp(t + 0.09, work.from, work.to))
    return [b.x - a.x, b.y - a.y]
  }
  /** 0 while a tool works, up to 1 when it is out of sight */
  const absence = (work: Route, t: number) =>
    1 - smooth(part(t, work.from - 0.35, work.from)) + smooth(part(t, work.to, work.to + 0.3))
  const holdBlade = (tool: Object3D, work: Route, t: number, tilt: number) => {
    const spot = work.spot(clamp(t, work.from, work.to))
    const away = absence(work, t)
    // The hand is below and to the right, and leads when it pulls
    let [dx, dy] = [0, 0]
    for (const o of [-0.1, 0, 0.1]) {
      const [x, y] = heading(work, t + o)
      const d = Math.hypot(x, y) || 1
      dx += x / d / 3
      dy += y / d / 3
    }
    X.set(0.62 + dx * 0.35, -0.95 + Math.min(0, dy) * 0.4, 0).normalize()
    const lift = spot.lift * 0.13 + away * 1.1
    Y.copy(X).multiplyScalar(Math.cos(tilt)).addScaledVector(out, Math.sin(tilt)) // prettier-ignore
    Z.crossVectors(X, out).negate()
    X.copy(Z)
    Z.crossVectors(X, Y)
    tool.quaternion.setFromRotationMatrix(basis.makeBasis(X, Y, Z))
    tool.position.set(spot.x + away * 0.9, spot.y - away * 1.5, 0.006 + lift)
    tool.visible = away < 1
    return spot
  }
  const inTray = new Vector3()
  const flat = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2)
  const lean = new Quaternion()
  const holdRoller = (work: Route, t: number) => {
    const spot = work.spot(clamp(t, work.from, work.to))
    // It is first rolled through the paint in the tray
    const dip = 1 - smooth(part(t, 0.5, work.from))
    const leave = smooth(part(t, work.to, work.to + 0.45))
    const enter = 1 - smooth(part(t, 0, 0.22))
    const rock = Math.sin(part(t, 0.1, 0.62) * Math.PI * 4) * 0.1
    const [vx, vy] = heading(work, t)
    roller.position.set(spot.x + leave * 0.7, spot.y - leave * 2, 0.002 + spot.lift * 0.09 + leave * 1.3)
    inTray.set(TRAY.x, 0.036 + enter * 0.5, TRAY.z + rock + enter * 1.4)
    roller.position.lerp(inTray, dip)
    roller.position.z += Math.sin(dip * Math.PI) * 0.25
    lean.setFromAxisAngle(axisZ, clamp(vx * -0.25, -0.12, 0.12))
    roller.quaternion.copy(lean).slerp(flat, dip)
    // The handle swings a little with every change of direction
    room.arm.rotation.x = clamp(vy * 0.12, -0.12, 0.12) + dip * 0.35
    room.drum.rotation.x = dip > 0.5 ? rock / 0.052 : -spot.y / 0.052
    roller.visible = leave < 1
  }
  const axisZ = new Vector3(0, 0, 1)

  const focus = new Vector3()
  const target = new Vector3()
  let far = 6
  /** The camera leans in while someone works on a detail, and follows the hand. */
  const look = (t: number) => {
    const close = smooth(part(t, STARTS[1] - 0.7, STARTS[1] + 0.5)) * (1 - smooth(part(t, STARTS[5] - 0.5, STARTS[5] + 0.7)))
    focus.set(0, 0, 0)
    if (close > 0) {
      // An average over more than a second, so the picture glides
      const n = 12
      for (let i = 0; i < n; i++) {
        const when = clamp(t + (i / (n - 1) - 0.5) * 1.7, STARTS[1], STARTS[5] - 0.01)
        const step = STARTS.findLastIndex((start) => when >= start)
        const work = [scraping, scraping, filling, sanding, spotting][step]
        const spot = work.spot(clamp(when - STARTS[step], work.from, work.to))
        focus.x += spot.x / n
        focus.y += spot.y / n
      }
    }
    target.set(mix(0, clamp(focus.x, -1.5, 1.4), close * 0.7), mix(1.24, clamp(focus.y, 1.1, 2.2), close * 0.66), 0)
    const d = mix(far, far * 0.68, close)
    const sway = Math.sin(t * 0.35) * 0.12
    camera.position.set(target.x * 0.86 + 0.3 + sway, mix(1.62, target.y + 0.15, close), d)
    camera.lookAt(target)
  }

  let clock = END
  const draw = () => {
    const t = clock
    const own = (step: number) => t - STARTS[step]
    surface.work(t)
    const bare = own(6) - UNCOVER
    for (const { strip, on, off } of strips) strip.pose(part(t, ...on), part(bare, ...off))
    for (const { mesh, pose, on, off } of sheets) {
      const fall = t - on
      const pull = bare - off
      mesh.visible = fall > 0 && pull < PULL
      if (mesh.visible) pose(clamp(fall, 0, FALL), clamp(pull, 0, PULL))
    }
    const set = smooth(part(t, 3, 3.9)) * (1 - smooth(part(bare, 0.1, 1.1)))
    room.kit.visible = set > 0
    room.kit.position.set(0, Math.sin(set * Math.PI) * 0.12, (1 - set) * 3)
    dropCrumbs(t)
    ;(dust.material as ShaderMaterial).uniforms.t.value = t
    dust.visible = t > STARTS[1] && t < STARTS[4] + 2

    scraper.visible = knife.visible = block.visible = roller.visible = false
    if (own(1) > 0 && own(1) < LENGTHS[1]) holdBlade(scraper, scraping, own(1), 0.62)
    if (own(2) > 0 && own(2) < LENGTHS[2]) {
      const spot = holdBlade(knife, filling, own(2), 0.5)
      room.paste.scale.setScalar(spot.pass < 0 ? mix(0.35, 1, spot.along) : mix(1, 0.35, spot.along))
    }
    if (own(4) > 0 && own(4) < LENGTHS[4]) {
      holdBlade(knife, spotting, own(4), 0.44)
      room.paste.scale.setScalar(0.45)
    }
    if (own(3) > 0 && own(3) < LENGTHS[3]) {
      const spot = sanding.spot(clamp(own(3), sanding.from, sanding.to))
      const away = absence(sanding, own(3))
      block.visible = away < 1
      block.position.set(spot.x + away * 0.9, spot.y - away * 1.6, spot.lift * 0.1 + away * 1.1)
      block.rotation.set(-away * 0.5, 0, 0.35 + Math.sin(own(3) * 5) * 0.12)
    }
    if (own(5) > 0 && own(5) < LENGTHS[5]) holdRoller(priming, own(5))
    if (own(6) > 0 && bare < 0.6) holdRoller(painting, own(6))
    room.load(part(own(6), 0, 0.12), part(own(5), 0.1, 0.5))

    const evening = smooth(part(bare, 1.3, 2.2))
    room.shade.emissiveIntensity = evening * 1.1
    glow.intensity = evening * 2.6
    look(t)
    renderer.render(scene, camera)
  }

  const fit = (paint = true) => {
    const { clientWidth: w, clientHeight: h } = stage
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    // The wall fills the picture, and its ends are never seen
    const reach = Math.tan((camera.fov * Math.PI) / 360) * 2
    far = Math.min(4.7 / (reach * camera.aspect), 3.25 / reach)
    ;(dust.material as ShaderMaterial).uniforms.scale.value = (h * renderer.getPixelRatio()) / reach
    if (paint && !frame) draw()
  }

  let frame = 0
  let last = 0
  let pace = 16
  let until = END
  let step = 6
  let playing = false
  let visible = true
  const tick = (now: number) => {
    const gap = now - last
    last = now
    clock = Math.min(until, clock + Math.min(gap, 70) / 1000)
    if (gap < 250) pace += (gap - pace) * 0.08
    if (pace > 27 && sharpness > 0.75) {
      // Fewer pixels when the device cannot keep up
      sharpness = Math.max(0.75, sharpness * 0.8)
      pace = 16
      renderer.setPixelRatio(sharpness)
      fit(false)
    }
    draw()
    const at = clock < 0 ? -1 : STARTS.findLastIndex((start) => clock > start)
    if (at !== step && at >= -1) tell.step((step = at))
    if (clock >= until) {
      playing = false
      tell.done()
    }
    frame = playing && visible ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (frame || !playing || !visible) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  const rest = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }

  stage.append(canvas)
  fit(false)
  // Every tool and cover is drawn once now, so nothing has to be prepared while the job runs
  await renderer.compileAsync(scene, camera)
  for (const t of [2.2, STARTS[1] + 1, STARTS[2] + 1, STARTS[3] + 1, STARTS[5] + 2, END]) {
    clock = t
    draw()
    await breathe()
  }
  const resize = new ResizeObserver(() => fit())
  resize.observe(stage)
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
    else rest()
  })
  sight.observe(stage)

  return {
    play(from, to) {
      rest()
      clock = from < 0 ? -LOOK_FIRST : STARTS[from] + 0.001
      until = STARTS[to] + LENGTHS[to]
      step = from
      playing = true
      draw()
      wake()
    },
    pause() {
      playing = false
      rest()
    },
    resume() {
      playing = true
      wake()
    },
    show(at) {
      rest()
      playing = false
      step = at
      clock = STARTS[at] + LENGTHS[at]
      draw()
    },
    destroy() {
      rest()
      resize.disconnect()
      sight.disconnect()
      surface.destroy()
      around.dispose()
      scene.traverse((thing) => {
        const mesh = thing as Mesh
        if (!mesh.geometry) return
        mesh.geometry.dispose()
        for (const material of [mesh.material].flat() as Material[]) {
          for (const value of Object.values(material)) if (value?.isTexture) value.dispose()
          material.dispose()
        }
      })
      sun.shadow.map?.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
