import {
  BackSide,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { keepSharp } from '@/lib/sharp'
import { breathe } from '../loop'

/*
 * The can of paint in the contact section. White base is poured in when it is first seen. The three main answers then pour
 * in the colour, start the stirring and finish it. Sending the enquiry presses the lid on.
 */
export type CanScene = {
  /** Pours the white base. Call when the can is in view. */
  begin: () => void
  /** How many of the three main answers are in place, 0…3 */
  setAnswers: (n: number) => void
  setClosed: (closed: boolean) => void
  /** -1…1 on each axis */
  setPointer: (x: number, y: number) => void
  resize: (w: number, h: number) => void
  /**
   * `gap` is the time since the last frame. Pass `jump` to go straight to the current state (reduced motion).
   * Says whether something still moves.
   */
  render: (gap: number, jump?: boolean) => boolean
  /** Readies the graphics card without holding up the page. Wait for this before the first `render`. */
  ready: () => Promise<unknown>
  dispose: () => void
}

const HIGH = 2 // the can is 2 high and 1 in radius, and stands on 0
const POUR = { x: 0.14, z: -0.08 }
const TOP = 5.4 // where the poured paint comes from, above the picture
const { lerp, smoothstep, clamp } = MathUtils

/** Built in steps, with a pause after each, so the page never stops answering while it is made. */
export async function createCanScene(
  host: HTMLElement,
  { light = false, logo, onLogo }: { light?: boolean; logo: string; onLogo: () => void },
): Promise<CanScene> {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: light ? 'low-power' : 'high-performance',
  })
  const sharp = keepSharp(renderer, 1920 * 1200)
  renderer.debug.checkShaderErrors = false // asking for errors makes the page wait for the graphics card
  renderer.toneMapping = NeutralToneMapping // keeps the paint and the logo in their own colours
  renderer.toneMappingExposure = 0.92
  renderer.shadowMap.enabled = true
  host.prepend(renderer.domElement)
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'

  await breathe()

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03)
  scene.environment = env.texture
  scene.environmentIntensity = 0.62
  pmrem.dispose()
  await breathe()
  const camera = new PerspectiveCamera(30, 1, 0.1, 60)

  const sun = new DirectionalLight('#fff3df', 2)
  sun.position.set(-3.2, 6.5, 3.4)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.radius = 7
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 })
  scene.add(sun, new HemisphereLight('#dfe9f7', '#11284b', 0.45))

  const can = new Group()
  scene.add(can)
  const add = <G extends BufferGeometry, M extends Material>(geometry: G, material: M, parent: Group = can, shadow = true) => {
    const mesh = new Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = shadow
    parent.add(mesh)
    return mesh
  }
  const steel = new MeshStandardMaterial({ color: '#ced6df', roughness: 0.24, metalness: 1 })
  const inside = new MeshStandardMaterial({ color: '#aeb8c4', roughness: 0.42, metalness: 1, side: BackSide })
  const points = (list: [number, number][]) => list.map(([x, y]) => new Vector2(x, y))

  // Body, its rolled edges and the wide lip that the lid is pressed into
  add(new CylinderGeometry(1, 1, HIGH - 0.06, 128, 1, true), steel).position.y = HIGH / 2
  add(new CylinderGeometry(0.985, 0.985, HIGH - 0.08, 96, 1, true), inside).position.y = HIGH / 2
  add(new CircleGeometry(0.985, 64).rotateX(-Math.PI / 2), steel).position.y = 0.05
  add(
    new LatheGeometry(
      points([
        [1, HIGH - 0.09],
        [1.035, HIGH - 0.07],
        [1.05, HIGH - 0.02],
        [1.035, HIGH + 0.025],
        [1, HIGH + 0.035],
        [0.965, HIGH + 0.02],
        [0.95, HIGH - 0.03],
        [0.93, HIGH - 0.055],
        [0.905, HIGH - 0.05],
        [0.89, HIGH - 0.02],
        [0.872, HIGH - 0.012],
        [0.86, HIGH - 0.03],
        [0.858, HIGH - 0.12],
      ]),
      128,
    ),
    new MeshStandardMaterial({ color: '#d8dfe7', roughness: 0.2, metalness: 1, side: 2 }),
  )
  const ring = new TorusGeometry(1.008, 0.028, 16, 128).rotateX(Math.PI / 2)
  add(ring, steel).position.y = 0.03
  for (const y of [0.24, 1.72]) add(new TorusGeometry(1.002, 0.012, 10, 128).rotateX(Math.PI / 2), steel).position.y = y

  // Paper label. The logo is drawn on it once the file has loaded.
  const sheet = document.createElement('canvas')
  sheet.width = 3072
  sheet.height = 688
  const badge = document.createElement('canvas')
  badge.width = badge.height = 640
  const print = (image?: HTMLImageElement) => {
    const c = sheet.getContext('2d')!
    c.fillStyle = '#fbfaf5'
    c.fillRect(0, 0, 3072, 688)
    c.fillStyle = '#2a62ab'
    c.fillRect(0, 0, 3072, 54)
    c.fillStyle = '#f5a930'
    c.fillRect(0, 54, 3072, 16)
    c.fillStyle = '#11284b'
    c.fillRect(0, 636, 3072, 52)
    const b = badge.getContext('2d')!
    b.fillStyle = '#fbfaf5'
    b.fillRect(0, 0, 640, 640)
    b.strokeStyle = '#f5a930'
    b.lineWidth = 14
    b.beginPath()
    b.arc(320, 320, 292, 0, 7)
    b.stroke()
    if (!image) return
    const wide = image.naturalWidth / image.naturalHeight
    const h = 420
    for (const x of [0, 1536, 3072]) c.drawImage(image, x - (h * wide) / 2, 138, h * wide, h)
    b.drawImage(image, 320 - (330 * wide) / 2, 155, 330 * wide, 330)
  }
  print()
  const paper = new CanvasTexture(sheet)
  const round = new CanvasTexture(badge)
  for (const map of [paper, round]) {
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 8
  }
  let gone = false
  const picture = new Image()
  picture.onload = () => {
    if (gone) return
    print(picture)
    paper.needsUpdate = round.needsUpdate = true
    dirty = true
    onLogo()
  }
  picture.src = logo
  const label = add(
    new CylinderGeometry(1.006, 1.006, 1.4, 128, 1, true),
    new MeshPhysicalMaterial({ map: paper, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.25 }),
  )
  label.position.y = 0.98
  label.rotation.y = Math.PI

  await breathe()

  // The wire handle hangs down in front, held by two ears
  const wire = new CatmullRomCurve3(
    Array.from({ length: 33 }, (_, i) => {
      const a = (i / 32) * Math.PI
      return new Vector3(Math.cos(a) * 1.13, 1.6 - Math.sin(a) ** 0.8 * 1.2, Math.sin(a) * 1.1)
    }),
  )
  add(new TubeGeometry(wire, 120, 0.02, 10), steel)
  for (const side of [-1, 1]) {
    const ear = add(new CylinderGeometry(0.085, 0.1, 0.1, 32).rotateZ(Math.PI / 2), steel)
    ear.position.set(side * 1.05, 1.6, 0)
  }

  const colour = (hex: string) => `vec3(${new Color(hex).toArray().map((v) => v.toFixed(4))})`

  /*
   * The paint. The colour floats on the white base in one pool, is drawn out into a spiral by the stirring, then blends in.
   * Waves are worked out in the shader too, so reflections bend over the ripples of the pour and the wake of the stick.
   */
  const u = {
    uTime: { value: 0 },
    uTint: { value: 0 },
    uTwist: { value: 0 },
    uBlend: { value: 0 },
    uRipple: { value: 0 },
    uStir: { value: 0 },
    uStick: { value: new Vector2() },
  }
  const wet = new MeshPhysicalMaterial({ color: '#fff', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 })
  wet.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position.xz;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec2 vP;
        uniform float uTime, uTint, uTwist, uBlend, uRipple, uStir;
        uniform vec2 uStick;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }
        float field(vec2 p) {
          float a = uTwist * exp(-dot(p, p) * 1.5) + uTime * 0.03;
          vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
          q += 0.16 * (vec2(noise(q * 2.6 + uTime * 0.06), noise(q * 2.6 + 9.0 - uTime * 0.05)) - 0.5);
          float folds = noise(q * 2.2 + 3.1) * 0.62 + noise(q * 5.1) * 0.28 + noise(q * 12.0) * 0.1;
          float pool = 1.0 - length(q - vec2(${POUR.x}, ${POUR.z})) / (0.2 + uTint * 0.95);
          return folds * 0.75 + pool * 0.6;
        }
        float high(vec2 p) {
          float r = length(p - vec2(${POUR.x}, ${POUR.z}));
          float wake = length(p - uStick);
          return uRipple * 0.02 * sin(r * 30.0 - uTime * 11.0) * exp(-r * 2.6)
            + uRipple * 0.05 * exp(-r * r * 60.0)
            - uStir * 0.05 * exp(-wake * wake * 26.0)
            + uStir * 0.012 * smoothstep(0.04, 0.3, length(p)) * sin(length(p) * 20.0 - uTime * 5.0 + atan(p.y, p.x))
            + 0.012 * smoothstep(0.42, 0.62, field(p)) * uTint * (1.0 - uBlend)
            + 0.006 * noise(p * 3.0 + uTime * 0.12);
        }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float f = field(vP);
        float amber = smoothstep(0.46, 0.54, f) * smoothstep(0.0, 0.08, uTint);
        float vein = smoothstep(0.05, 0.0, abs(f - 0.5)) * smoothstep(0.0, 0.08, uTint);
        vec3 marbled = mix(${colour('#f8f5ec')}, ${colour('#ee9a16')}, amber);
        marbled = mix(marbled, ${colour('#f8c26a')}, vein * 0.55);
        diffuseColor.rgb = mix(marbled, ${colour('#f2a324')}, uBlend);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        const float e = 0.012;
        float h0 = high(vP);
        vec2 slope = vec2(high(vP + vec2(e, 0.0)) - h0, high(vP + vec2(0.0, e)) - h0) / e;
        normal = normalize((viewMatrix * vec4(-slope.x, 1.0, -slope.y, 0.0)).xyz);`,
      )
      .replace('#include <clearcoat_normal_fragment_maps>', 'clearcoatNormal = normal;')
  }
  const paint = add(new CircleGeometry(0.984, 128).rotateX(-Math.PI / 2), wet)
  paint.castShadow = false

  // What is poured: a stream that thins as it falls and sways a little
  const pouring = new MeshPhysicalMaterial({ color: '#f8f5ec', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 })
  pouring.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = u.uTime
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
        float fall = (modelMatrix * vec4(position, 1.0)).y;
        transformed.xz *= 1.0 + 0.13 * sin(fall * 5.0 + uTime * 13.0) + 0.5 * exp(-(position.y) * 26.0);
        transformed.x += 0.02 * sin(fall * 2.4 + uTime * 6.0) * position.y;`,
    )
  }
  const stream = add(new CylinderGeometry(0.105, 0.062, 1, 28, 60).translate(0, 0.5, 0), pouring)

  // The stirring stick, coated where it has been in the paint
  const stick = new Group()
  can.add(stick)
  const wood = new MeshStandardMaterial({ color: '#b98a55', roughness: 0.8 })
  add(new BoxGeometry(0.2, 3.3, 0.045), wood, stick).position.y = 1.65
  const coated = add(
    new BoxGeometry(0.212, 0.98, 0.057),
    new MeshPhysicalMaterial({ color: '#ee9a16', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }),
    stick,
  )
  coated.position.y = 0.49

  const lid = new Group()
  scene.add(lid)
  add(
    new LatheGeometry(
      points([
        [0, 0],
        [0.72, 0],
        [0.76, 0.018],
        [0.8, 0.018],
        [0.83, -0.035],
        [0.865, -0.05],
        [0.885, 0.0],
        [0.905, 0.06],
        [0.93, 0.07],
        [0.948, 0.05],
      ]),
      128,
    ),
    new MeshStandardMaterial({ color: '#d5dce5', roughness: 0.22, metalness: 1, side: 2 }),
    lid,
  )
  const sticker = add(
    new CircleGeometry(0.6, 96).rotateX(-Math.PI / 2),
    new MeshPhysicalMaterial({ map: round, roughness: 0.4, clearcoat: 0.4 }),
    lid,
  )
  sticker.position.y = 0.006

  const floor = add(new PlaneGeometry(16, 16).rotateX(-Math.PI / 2), new ShadowMaterial({ color: '#050d1c', opacity: 0.55 }), can)
  floor.castShadow = false

  const goal = { base: 0, answers: 0, closed: 0 }
  const now = { base: 0, answers: 0, closed: 0 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const upright = new Vector3(0, 1, 0)
  const lean = new Vector3()
  const at = new Vector3()
  const white = new Color('#f8f5ec')
  const amber = new Color('#ee9a16')
  let dirty = true
  let clock = 0 // stands still while nothing is drawn
  let settled: ReturnType<typeof setTimeout> | undefined
  /** Once nothing has moved for a while: one last frame, in full detail if a slow device had lowered it */
  const settle = () => {
    if (sharp.rest()) renderer.render(scene, camera)
  }
  let aspect = 1
  let angle = 0
  let stirring = 0
  let landed = 0

  const render = (gap: number, jump = false) => {
    const dt = Math.min(gap / 1000, 0.05) || 0.016
    clock += dt
    clearTimeout(settled)
    if (!jump) sharp.pace(gap)
    const ease = (rate: number) => (jump ? 1 : 1 - Math.exp(-dt * rate))
    const walk = (from: number, to: number, up: number) => (jump ? to : from + clamp(to - from, -dt * 1.4, dt * up))

    now.base = walk(now.base, goal.base, 1 / 2.3)
    // Each step waits for the one before it
    const rising = goal.answers > now.answers
    if (now.base > 0.9 || !rising || jump) now.answers = walk(now.answers, goal.answers, 1 / 2.7)
    if (now.answers > 2.98 || !goal.closed || jump) now.closed = walk(now.closed, goal.closed, 1 / 1.25)
    pointer.x += (pointer.tx - pointer.x) * ease(4)
    pointer.y += (pointer.ty - pointer.y) * ease(4)

    const t = jump ? 0 : clock
    const [colourIn, stirred, blended] = [0, 1, 2].map((n) => clamp(now.answers - n, 0, 1))
    const filled = smoothstep(now.base, 0.12, 1)
    const level = lerp(0.35, 1.36, filled) + 0.24 * smoothstep(colourIn, 0.12, 1)

    // Pouring: the front of the stream falls first; at the end its tail follows
    const base = now.base < 1
    const p = base ? now.base : colourIn
    const pours = !jump && p > 0 && p < 1 && (base || rising)
    const front = Math.min(1, p / 0.13) ** 2
    const tail = clamp((p - 0.84) / 0.15, 0, 1) ** 2
    stream.visible = pours && tail < 1
    const low = lerp(TOP, level - 0.01, front)
    stream.position.set(POUR.x, low, POUR.z)
    stream.scale.set(1 - tail * 0.45, Math.max(0.001, lerp(TOP, level, tail) - low), 1 - tail * 0.45)
    pouring.color.copy(base ? white : amber)
    u.uRipple.value += ((stream.visible && front > 0.97 ? 1 : 0) - u.uRipple.value) * ease(stream.visible ? 9 : 1.6)

    paint.position.y = level
    paint.visible = now.base > 0.1 || jump
    u.uTime.value = t
    u.uTint.value = smoothstep(colourIn, 0.14, 1)
    u.uTwist.value = 6.5 * smoothstep(stirred, 0.15, 1) + 9 * smoothstep(blended, 0, 0.9)
    u.uBlend.value = 0.12 * stirred + 0.88 * smoothstep(blended, 0.1, 0.92)

    // The stick goes in with the second answer, rests on the lip, stirs again with the third, then comes out
    const inPaint = smoothstep(stirred, 0, 0.16) * (1 - smoothstep(blended, 0.86, 1))
    const working = rising && ((stirred > 0.12 && stirred < 0.97) || (blended > 0 && blended < 0.86))
    stirring += ((working && !jump ? 1 : 0) - stirring) * ease(4)
    angle += dt * stirring * 6.2
    const round = lerp(0.62, 0.45, stirring)
    const [sx, sz] = [Math.cos(angle) * round, -Math.sin(angle) * round]
    u.uStick.value.set(sx, sz)
    u.uStir.value = stirring * inPaint
    stick.visible = inPaint > 0.001
    stick.position.set(sx, level - 0.86 + (1 - inPaint) * 4.4, sz)
    lean.set(lerp(sx * 0.5, 0.34, 0.5), 2.4, lerp(sz * 0.5, -0.42, 0.5)).normalize()
    stick.quaternion.setFromUnitVectors(upright, lean)

    // The lid comes down at a slant, meets the lip and is pressed flat
    const drop = smoothstep(now.closed, 0, 0.72)
    const press = smoothstep(now.closed, 0.8, 0.95)
    lid.visible = now.closed > 0.001
    lid.position.set((1 - drop) * 0.7, HIGH + 0.05 + (1 - drop) * 3.6 - press * 0.075, (1 - drop) * 0.5)
    lid.rotation.set((1 - drop) * 0.7 + (1 - press) * 0.07, 0, (1 - drop) * -0.5 - (1 - press) * 0.05)
    if (now.closed > 0.86 && goal.closed) landed += dt
    else landed = 0
    const jolt = landed > 0 && !jump ? Math.exp(-landed * 7) * Math.sin(landed * 38) : 0
    can.rotation.z = jolt * 0.012
    can.rotation.y = pointer.x * 0.12 + Math.sin(t * 0.35) * 0.035
    can.position.y = -Math.abs(jolt) * 0.02
    lid.rotation.y = can.rotation.y

    // Fits the can and the start of the stream, whatever the shape of the frame
    const away = Math.max(aspect > 1 ? 4.9 : 4.3, 3.05 / aspect) / (2 * Math.tan(MathUtils.degToRad(15)))
    const up = MathUtils.degToRad(40 + press * 6 - pointer.y * 4)
    const turn = pointer.x * 0.16
    at.set(0, aspect > 1 ? 0.78 : 1.12, 0) // higher in a wide frame, which has the hint below it
    camera.position
      .set(Math.sin(turn) * Math.cos(up), Math.sin(up), Math.cos(turn) * Math.cos(up))
      .multiplyScalar(away)
      .add(at)
    camera.lookAt(at)
    const moves =
      !jump &&
      (now.base !== goal.base ||
        now.answers !== goal.answers ||
        now.closed !== goal.closed ||
        u.uRipple.value > 0.004 ||
        stirring > 0.004 ||
        (landed > 0 && landed < 1) ||
        Math.hypot(pointer.tx - pointer.x, pointer.ty - pointer.y) > 0.002)
    renderer.render(scene, camera)
    if (!moves) settled = setTimeout(settle, 600)
    dirty = false
    return moves
  }

  return {
    begin: () => {
      goal.base = 1
      dirty = true
    },
    setAnswers: (n) => {
      goal.answers = clamp(n, 0, 3)
      if (n > 0) goal.base = 1
      dirty = true
    },
    setClosed: (closed) => {
      goal.closed = closed ? 1 : 0
      if (closed) goal.answers = 3
      dirty = true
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
      dirty = true
    },
    render: (gap, jump) => (!jump || dirty) && render(gap, jump),
    ready: () => renderer.compileAsync(scene, camera),
    dispose: () => {
      clearTimeout(settled)
      gone = true
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return
        o.geometry.dispose()
        o.material.dispose()
      })
      paper.dispose()
      round.dispose()
      sun.shadow.map?.dispose()
      env.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
