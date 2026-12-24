import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  RepeatWrapping,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { Solid } from './drape'
import { dice, ROLLER, SKIRTING, SWITCH, WIDTH, WINDOW } from './plan'

const INK = '#11284b'
const BLUE = '#2a62ab'
const AMBER = '#f5a930'

export const SOFA = { x: -1.02, z: 0.86 }
export const LAMP = { x: 1.98, z: 0.72 }
export const TRAY = { x: 0.72, z: 0.98 }

const draw = (width: number, height: number, paint: (pen: CanvasRenderingContext2D) => void) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d')!)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Floorboards with grain, seen at a low angle */
const boards = () => {
  const roll = dice(11)
  const map = draw(1024, 1024, (pen) => {
    for (let row = 0; row < 8; row++) {
      let x = -roll() * 500
      while (x < 1024) {
        const long = 420 + roll() * 420
        const light = 47 + roll() * 11
        pen.save()
        pen.beginPath()
        pen.rect(x, row * 128, long, 128)
        pen.clip()
        pen.fillStyle = `hsl(${30 + roll() * 4} 38% ${light}%)`
        pen.fillRect(x, row * 128, long, 128)
        for (let i = 0; i < 46; i++) {
          const y = row * 128 + roll() * 128
          pen.strokeStyle = `hsl(28 40% ${light - 14 + roll() * 20}% / ${0.12 + roll() * 0.2})`
          pen.lineWidth = 0.6 + roll() * 2.4
          pen.beginPath()
          pen.moveTo(x, y)
          pen.bezierCurveTo(x + long * 0.3, y + (roll() - 0.5) * 22, x + long * 0.6, y + (roll() - 0.5) * 22, x + long, y)
          pen.stroke()
        }
        pen.restore()
        pen.fillStyle = 'rgb(40 24 12/0.75)'
        pen.fillRect(x, row * 128, 2.5, 128)
        x += long
      }
      pen.fillRect(0, row * 128, 1024, 3)
    }
  })
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.set(2.6, 1.1)
  return map
}

/** What can be seen through the window: a bright, blurred morning */
const outside = () =>
  draw(128, 160, (pen) => {
    const sky = pen.createLinearGradient(0, 0, 0, 160)
    sky.addColorStop(0, '#bcd6f2')
    sky.addColorStop(0.62, '#eaf3fb')
    sky.addColorStop(1, '#ffffff')
    pen.fillStyle = sky
    pen.fillRect(0, 0, 128, 160)
    const roll = dice(5)
    for (let i = 0; i < 26; i++) {
      const [x, y, r] = [roll() * 128, 122 + roll() * 44, 14 + roll() * 20]
      const haze = pen.createRadialGradient(x, y, 0, x, y, r)
      haze.addColorStop(0, `rgb(${120 + roll() * 40} ${150 + roll() * 30} ${185 + roll() * 25}/0.42)`)
      haze.addColorStop(1, 'rgb(150 175 205/0)')
      pen.fillStyle = haze
      pen.fillRect(0, 0, 128, 160)
    }
  })

/** A stuffed cushion: full in the middle, tight at the seams */
function cushion(w: number, h: number, d: number, square = 0.42) {
  const shape = new SphereGeometry(1, 40, 26)
  const at = shape.getAttribute('position')
  const pow = (v: number, e: number) => Math.sign(v) * Math.abs(v) ** e
  for (let i = 0; i < at.count; i++) {
    const [x, y, z] = [at.getX(i), at.getY(i), at.getZ(i)]
    const flat = Math.hypot(x, z) || 1e-6
    const ring = pow(flat, 0.62)
    at.setXYZ(i, (pow(x / flat, square) * ring * w) / 2, (pow(y, 0.62) * h) / 2, (pow(z / flat, square) * ring * d) / 2)
  }
  shape.computeVertexNormals()
  return shape
}

export type Kit = ReturnType<typeof buildRoom>

/** Everything around the wall: floor, window, furniture and the painter's tools. */
export function buildRoom(grain: Texture) {
  const scene = new Group()
  const cloth = grain.clone()
  cloth.repeat.set(5, 5)
  cloth.needsUpdate = true
  const plain = (color: string, roughness = 0.8, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness })
  const woven = (color: string, bump = 0.45) =>
    new MeshStandardMaterial({ color, roughness: 0.95, bumpMap: cloth, bumpScale: bump })
  const white = plain('#fbfbf9', 0.45)
  const steel = plain('#c9ced6', 0.28, 1)
  const ink = plain(INK, 0.5)
  const wood = plain('#b98446', 0.55)
  const add = (shape: BufferGeometry, material: Material, [x, y, z]: number[], parent: Object3D = scene) => {
    const mesh = new Mesh(shape, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  const group = (x = 0, y = 0, z = 0, parent: Object3D = scene) => {
    const g = new Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  const soft = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 5, r)

  // The room
  const floor = add(new PlaneGeometry(9, 4.4), new MeshStandardMaterial({ map: boards(), roughness: 0.5 }), [0, 0, 2.2])
  floor.rotation.x = -Math.PI / 2
  floor.castShadow = false
  add(new BoxGeometry(WIDTH + 1, SKIRTING, 0.022), white, [0, SKIRTING / 2, 0.011])
  add(new BoxGeometry(WIDTH + 1, 0.012, 0.012), white, [0, SKIRTING + 0.004, 0.006])

  const pane = group(WINDOW.x, WINDOW.y, 0)
  const { w, h } = WINDOW
  const view = add(new PlaneGeometry(w - 0.1, h - 0.1), new MeshBasicMaterial({ map: outside() }), [0, 0, 0.004], pane)
  view.castShadow = view.receiveShadow = false
  for (const side of [-1, 1]) {
    add(soft(0.07, h, 0.06, 0.008), white, [(side * (w - 0.07)) / 2, 0, 0.02], pane)
    add(soft(w, 0.07, 0.06, 0.008), white, [0, (side * (h - 0.07)) / 2, 0.02], pane)
    for (const [x, y, a, b] of [
      [0, h / 2 - 0.09, w / 2 - 0.08, 0.035],
      [0, 0.09 - h / 2, w / 2 - 0.08, 0.035],
    ])
      add(new BoxGeometry(a, b, 0.03), white, [x + (side * w) / 4, y, 0.018], pane)
  }
  add(soft(0.075, h - 0.1, 0.045, 0.006), white, [0, 0, 0.02], pane)
  add(soft(w + 0.06, 0.035, 0.1, 0.008), white, [0, -h / 2 - 0.006, 0.04], pane)
  add(new BoxGeometry(0.016, 0.1, 0.03), steel, [0.022, -0.02, 0.055], pane)

  const plate = group(SWITCH.x, SWITCH.y, 0)
  add(soft(SWITCH.w, SWITCH.h, 0.018, 0.006), white, [0, 0, 0.008], plate)
  for (const x of [-0.026, 0.026]) add(soft(0.04, 0.075, 0.014, 0.004), white, [x, 0, 0.017], plate).rotation.x = 0.09

  // The sofa
  const fabric = woven(AMBER)
  const sofa = group(SOFA.x, 0, SOFA.z)
  add(soft(1.86, 0.26, 0.82, 0.05), fabric, [0, 0.26, 0], sofa)
  add(soft(1.86, 0.62, 0.22, 0.09), fabric, [0, 0.52, -0.32], sofa)
  for (const side of [-1, 1]) {
    add(soft(0.2, 0.46, 0.84, 0.08), fabric, [side * 0.86, 0.38, 0.01], sofa)
    add(cushion(0.8, 0.2, 0.68), fabric, [side * 0.385, 0.46, 0.09], sofa)
    add(cushion(0.76, 0.2, 0.46), fabric, [side * 0.385, 0.68, -0.15], sofa).rotation.x = Math.PI / 2 - 0.2
    for (const z of [-0.32, 0.34]) add(new CylinderGeometry(0.024, 0.016, 0.14, 14), wood, [side * 0.82, 0.07, z], sofa)
  }
  add(cushion(0.44, 0.15, 0.42), woven(INK), [-0.56, 0.7, 0.02], sofa).rotation.set(Math.PI / 2 - 0.35, 0, 0.16)
  add(cushion(0.4, 0.14, 0.38), woven('#f5f4ef'), [0.6, 0.69, 0.03], sofa).rotation.set(Math.PI / 2 - 0.4, 0, -0.2)

  // The lamp
  const lamp = group(LAMP.x, 0, LAMP.z)
  add(new CylinderGeometry(0.15, 0.155, 0.025, 40), ink, [0, 0.0125, 0], lamp)
  add(new CylinderGeometry(0.011, 0.011, 1.2, 12), ink, [0, 0.62, 0], lamp)
  const shade = new MeshStandardMaterial({
    color: '#f6efe0',
    roughness: 0.95,
    bumpMap: cloth,
    bumpScale: 0.7,
    side: DoubleSide,
    emissive: new Color('#ffc772'),
    emissiveIntensity: 0,
  })
  add(new CylinderGeometry(0.15, 0.21, 0.27, 48, 1, true), shade, [0, 1.3, 0], lamp)

  const solids: Solid[] = [
    { at: [SOFA.x, 0.3, SOFA.z], half: [0.93, 0.26, 0.41], soft: 0.06 },
    { at: [SOFA.x, 0.55, SOFA.z - 0.27], half: [0.93, 0.31, 0.17], soft: 0.09 },
    { at: [SOFA.x - 0.86, 0.38, SOFA.z + 0.01], half: [0.115, 0.25, 0.43], soft: 0.08 },
    { at: [SOFA.x + 0.86, 0.38, SOFA.z + 0.01], half: [0.115, 0.25, 0.43], soft: 0.08 },
    { at: [SOFA.x - 0.385, 0.49, SOFA.z + 0.09], half: [0.4, 0.085, 0.34], soft: 0.06 },
    { at: [SOFA.x + 0.385, 0.49, SOFA.z + 0.09], half: [0.4, 0.085, 0.34], soft: 0.06 },
    { at: [SOFA.x - 0.385, 0.7, SOFA.z - 0.14], half: [0.36, 0.235, 0.13], soft: 0.09 },
    { at: [SOFA.x + 0.385, 0.7, SOFA.z - 0.14], half: [0.36, 0.235, 0.13], soft: 0.09 },
    { at: [SOFA.x - 0.56, 0.72, SOFA.z], half: [0.21, 0.21, 0.12], soft: 0.08 },
    { at: [SOFA.x + 0.6, 0.71, SOFA.z + 0.01], half: [0.19, 0.2, 0.12], soft: 0.08 },
  ]
  const lampSolids: Solid[] = [
    { at: [LAMP.x, 1.3, LAMP.z], half: [0.205, 0.14, 0.205], soft: 0.03, round: true },
    { at: [LAMP.x, 0.6, LAMP.z], half: [0.03, 0.6, 0.03], soft: 0.01, round: true },
  ]

  // Tins and a roller tray, set down in front of the wall
  const primerPaint = plain('#f7f7f4', 0.22)
  const bluePaint = plain(BLUE, 0.16)
  const kit = group()
  const tin = (x: number, z: number, paint: Material, turn: number) => {
    const g = group(x, 0, z, kit)
    g.rotation.y = turn
    const [r, tall] = [0.145, 0.3]
    add(new CylinderGeometry(r, r, tall, 48, 1, true), steel, [0, tall / 2, 0], g)
    add(new CylinderGeometry(r + 0.002, r + 0.002, tall * 0.62, 48, 1, true), white, [0, tall * 0.47, 0], g)
    add(new CylinderGeometry(r + 0.003, r + 0.003, tall * 0.2, 48, 1, true), paint, [0, tall * 0.47, 0], g)
    for (const y of [0.006, tall]) add(new TorusGeometry(r, 0.007, 8, 48), steel, [0, y, 0], g).rotation.x = Math.PI / 2
    add(new CylinderGeometry(r - 0.004, r - 0.004, 0.006, 40), paint, [0, tall - 0.045, 0], g)
    // A run of paint down the side, and the wire handle
    add(new SphereGeometry(0.02, 12, 10), paint, [r * 0.55, tall - 0.05, r * 0.84], g).scale.set(0.8, 3, 0.35)
    const wire = add(new TorusGeometry(r + 0.006, 0.0035, 6, 40, Math.PI), steel, [0, tall - 0.05, 0], g)
    wire.rotation.x = 1.9
  }
  tin(1.28, 1.0, primerPaint, 0.3)
  tin(1.55, 1.25, bluePaint, -0.5)
  const tray = group(TRAY.x, 0, TRAY.z, kit)
  const inTray = plain('#f7f7f4', 0.18)
  add(new BoxGeometry(0.62, 0.012, 0.42), ink, [0, 0.008, 0], tray)
  for (const side of [-1, 1]) {
    add(new BoxGeometry(0.012, 0.07, 0.42), ink, [side * 0.31, 0.036, 0], tray)
    add(new BoxGeometry(0.62, 0.07, 0.012), ink, [0, 0.036, side * 0.21], tray)
  }
  add(new BoxGeometry(0.6, 0.01, 0.4), inTray, [0, 0.03, 0], tray)

  // Knives and scraper: the edge is at the origin and the handle points up
  const blade = (wide: number, long: number, colour: Material, bent = 0) => {
    const g = group()
    const outline = new Shape([
      new Vector2(-wide / 2, 0),
      new Vector2(wide / 2, 0),
      new Vector2(wide / 2, long * 0.28),
      new Vector2(0.028, long),
      new Vector2(-0.028, long),
      new Vector2(-wide / 2, long * 0.28),
    ])
    const metal = add(new ExtrudeGeometry(outline, { depth: 0.004, bevelEnabled: false }), steel, [0, 0, -0.002], g)
    metal.rotation.x = bent
    const grip = new LatheGeometry(
      [[0, 0], [0.026, 0], [0.028, 0.02], [0.024, 0.05], [0.03, 0.13], [0.034, 0.21], [0.026, 0.27], [0, 0.285]].map(([x, y]) => new Vector2(x, y)), // prettier-ignore
      28,
    )
    add(grip, colour, [0, long - 0.02, 0], g).scale.z = 0.72
    add(new CylinderGeometry(0.031, 0.031, 0.03, 24), steel, [0, long - 0.005, 0], g).scale.z = 0.76
    return g
  }
  const scraper = blade(0.1, 0.19, plain(AMBER, 0.42))
  const knife = blade(0.2, 0.21, plain(BLUE, 0.42))
  // Filler waiting on the knife
  const paste = add(cushion(0.17, 0.05, 0.03, 0.7), plain('#f6f4ee', 0.5), [0, 0.035, 0.014], knife)

  const block = group()
  add(new BoxGeometry(0.27, 0.15, 0.012), plain('#8a5a33', 1), [0, 0, 0.006], block)
  add(soft(0.27, 0.15, 0.05, 0.014), woven(BLUE, 0.6), [0, 0, 0.036], block)
  add(soft(0.2, 0.05, 0.05, 0.022), ink, [0, 0, 0.095], block)
  for (const x of [-0.07, 0.07])
    add(new CylinderGeometry(0.014, 0.014, 0.05, 12), ink, [x, 0, 0.07], block).rotation.x = Math.PI / 2

  // The roller turns about x and touches the wall at the origin
  const roller = group()
  const fleece = new MeshStandardMaterial({ color: '#f7f7f4', roughness: 0.6, bumpMap: cloth, bumpScale: 3 })
  const R = 0.052
  const drum = group(0, 0, R, roller)
  const nap = add(new CylinderGeometry(R, R, ROLLER, 48, 1), fleece, [0, 0, 0], drum)
  nap.rotation.z = Math.PI / 2
  for (const side of [-1, 1]) {
    const cap = add(new CylinderGeometry(R * 0.72, R * 0.72, 0.012, 28), ink, [(side * ROLLER) / 2, 0, 0], drum)
    cap.rotation.z = Math.PI / 2
    // Marks on the cap that show it turning
    add(new BoxGeometry(0.008, R * 1.2, 0.012), white, [side * (ROLLER / 2 + 0.005), 0, 0], drum)
  }
  const arm = group(0, 0, R, roller)
  const bend = ([
    [ROLLER / 2, 0, 0],
    [ROLLER / 2 + 0.045, 0, 0],
    [ROLLER / 2 + 0.055, -0.03, 0.01],
    [ROLLER / 2 + 0.05, -0.1, 0.03],
    [0.12, -0.15, 0.05],
    [0.012, -0.17, 0.06],
    [0, -0.21, 0.075],
    [0, -0.3, 0.11],
  ] as const).map((p) => new Vector3(...p)) // prettier-ignore
  add(new TubeGeometry(new CatmullRomCurve3(bend, false, 'catmullrom', 0.2), 60, 0.008, 10), steel, [0, 0, 0], arm)
  const handle = group(0, -0.28, 0.103, arm)
  handle.rotation.x = Math.PI - 0.36
  add(new CylinderGeometry(0.024, 0.03, 0.2, 24), plain(AMBER, 0.45), [0, 0.1, 0], handle)
  add(new CylinderGeometry(0.018, 0.018, 1.1, 20), plain('#d9dde3', 0.35, 0.7), [0, 0.74, 0], handle)
  add(new CylinderGeometry(0.024, 0.024, 0.34, 20), ink, [0, 1.2, 0], handle)

  const coated = new Color()
  const tools = { scraper, knife, block, roller }
  return {
    scene,
    solids,
    lampSolids,
    sofa,
    lamp,
    shade,
    kit,
    tools,
    drum,
    arm,
    paste,
    cloth,
    /** What the roller and the tray are full of: 0 is primer, 1 is the wall colour. */
    load(colour: number, full: number) {
      coated.set('#f7f7f4').lerp(new Color(BLUE), colour)
      inTray.color.copy(coated)
      fleece.color.set('#e9e4d6').lerp(coated, full)
      fleece.roughness = 0.95 - full * 0.55
    },
  }
}
