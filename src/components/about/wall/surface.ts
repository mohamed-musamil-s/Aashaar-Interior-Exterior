import {
  CanvasTexture,
  Color,
  CustomBlending,
  DataTexture,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  MaxEquation,
  Mesh,
  MeshStandardMaterial,
  OneFactor,
  OrthographicCamera,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  Texture,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import {
  CHIPS,
  CRACKS,
  DENTS,
  dice,
  filling,
  HEIGHT,
  painting,
  priming,
  ROLLER,
  type Route,
  sanding,
  scraping,
  spotting,
  STARTS,
  WIDTH,
} from './plan'

/** Tiling grain. Red is cloudy, green is fine, blue is the dimpled skin a roller leaves. */
export function makeGrain() {
  const size = 256
  const roll = dice(7)
  const lattice = (cells: number) => {
    const values = Float32Array.from({ length: cells * cells }, roll)
    return (x: number, y: number) => {
      const [u, v] = [(x / size) * cells, (y / size) * cells]
      const [i, j] = [Math.floor(u), Math.floor(v)]
      const [f, g] = [u - i, v - j].map((t) => t * t * (3 - 2 * t))
      const at = (a: number, b: number) => values[((b % cells) + cells) % cells * cells + (((a % cells) + cells) % cells)] // prettier-ignore
      return (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g
    }
  }
  const [a, b, c, d, e, f] = [4, 9, 21, 47, 96, 128].map(lattice)
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const at = (y * size + x) * 4
      data[at] = (a(x, y) * 0.5 + b(x, y) * 0.28 + c(x, y) * 0.22) * 255
      data[at + 1] = (d(x, y) * 0.45 + f(x, y) * 0.55) * 255
      data[at + 2] = Math.min(1, Math.max(0, (e(x, y) * 0.7 + d(x, y) * 0.3 - 0.3) * 2.2)) * 255
      data[at + 3] = 255
    }
  const texture = new DataTexture(data, size, size)
  texture.wrapS = texture.wrapT = RepeatWrapping
  texture.minFilter = LinearMipmapLinearFilter
  texture.magFilter = LinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}

/** The damage. Red is the crack itself, green the groove a scraper opens along it, blue is missing plaster. */
function makeDamage(scale: number) {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * scale
  canvas.height = HEIGHT * scale
  const pen = canvas.getContext('2d')!
  pen.fillStyle = '#000'
  pen.fillRect(0, 0, canvas.width, canvas.height)
  pen.globalCompositeOperation = 'lighter'
  pen.lineCap = pen.lineJoin = 'round'
  const px = (x: number) => (x + WIDTH / 2) * scale
  const py = (y: number) => (HEIGHT - y) * scale
  const roll = dice(3)
  for (const { line, width } of CRACKS) {
    // The crack is wide where it starts and thins out
    line.forEach(([x, y], i) => {
      if (!i) return
      pen.beginPath()
      pen.moveTo(px(line[i - 1][0]), py(line[i - 1][1]))
      pen.lineTo(px(x), py(y))
      const thick = width * (1 - (i / line.length) * 0.65) * (0.7 + roll() * 0.7)
      pen.lineWidth = thick * 5.2
      pen.strokeStyle = 'rgb(90 0 0)'
      pen.stroke()
      pen.lineWidth = thick * 2.6
      pen.strokeStyle = 'rgb(200 0 0)'
      pen.stroke()
    })
    pen.beginPath()
    line.forEach(([x, y], i) => pen[i ? 'lineTo' : 'moveTo'](px(x), py(y)))
    for (let k = 0; k < 10; k++) {
      pen.lineWidth = (0.6 + width * 0.5) * (3 + k * 2.1)
      pen.strokeStyle = 'rgb(0 25 0)'
      pen.stroke()
    }
  }
  const blob = (x: number, y: number, r: number, rough: number, blue: number) => {
    const n = 22
    pen.beginPath()
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      const s = r * (1 - rough + roll() * rough * 1.6)
      pen[i ? 'lineTo' : 'moveTo'](px(x + Math.cos(a) * s * 1.15), py(y + Math.sin(a) * s * 0.85))
    }
    pen.closePath()
    pen.fillStyle = `rgb(0 0 ${blue})`
    pen.fill()
  }
  for (const [x, y, r] of CHIPS) for (const s of [1, 0.93, 0.6]) blob(x, y, r * s, 0.26, 85)
  for (const [x, y, r] of DENTS) for (const s of [1, 0.75, 0.5]) blob(x, y, r * s, 0.12, 80)
  const texture = new CanvasTexture(canvas)
  texture.anisotropy = 4
  return texture
}

const wallUv = `vec2(p.x / ${WIDTH.toFixed(2)} + .5, p.y / ${HEIGHT.toFixed(2)})`

/** Every mark a tool leaves is one of these: a stretch of wall it has just passed over. */
type Kind = { route: Route; start: number; coat: 0 | 1; channel: 0 | 1 | 2 | 3; half: number; roller?: boolean }
const KINDS: Kind[] = [
  { route: scraping, start: STARTS[1], coat: 0, channel: 0, half: 0.05 },
  { route: filling, start: STARTS[2], coat: 0, channel: 1, half: 0.062 },
  { route: sanding, start: STARTS[3], coat: 0, channel: 2, half: 0.12 },
  { route: spotting, start: STARTS[4], coat: 0, channel: 3, half: 0.05 },
  { route: priming, start: STARTS[5], coat: 1, channel: 0, half: ROLLER / 2, roller: true },
  { route: painting, start: STARTS[6], coat: 1, channel: 1, half: ROLLER / 2, roller: true },
]
const MOST = 1500

/** Records, on the graphics card, exactly where each tool has been. */
function makeMarks(renderer: WebGLRenderer, grain: Texture, width: number) {
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const coats = [0, 1].map(() => {
    const target = new WebGLRenderTarget(width, Math.round((width * HEIGHT) / WIDTH), { depthBuffer: false })
    target.texture.anisotropy = 4
    const geometry = new InstancedBufferGeometry()
    const corners = new PlaneGeometry(2, 2)
    geometry.index = corners.index
    geometry.setAttribute('position', corners.getAttribute('position'))
    const line = new InstancedBufferAttribute(new Float32Array(MOST * 4), 4)
    const info = new InstancedBufferAttribute(new Float32Array(MOST * 4), 4)
    geometry.setAttribute('line', line)
    geometry.setAttribute('info', info)
    const material = new ShaderMaterial({
      uniforms: { grain: { value: grain } },
      // The strongest mark wins, so going over a place twice never undoes anything
      blending: CustomBlending,
      blendEquation: MaxEquation,
      blendSrc: OneFactor,
      blendDst: OneFactor,
      depthTest: false,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 line, info; varying vec2 p; varying vec4 l, n;
        void main() {
          l = line; n = info;
          p = (line.xy + line.zw) * .5 + position.xy * (abs(line.zw - line.xy) * .5 + info.x * 1.5);
          gl_Position = vec4(${wallUv} * 2. - 1., 0., 1.);
        }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D grain; varying vec2 p; varying vec4 l, n; // n: half width, channel, roller, time
        void main() {
          vec2 a = l.xy, b = l.zw, way = b - a;
          float cover;
          if (n.z > .5) {
            float t = abs(way.y) > .0001 ? clamp((p.y - a.y) / way.y, 0., 1.) : clamp((p.x - a.x) / (abs(way.x) > .0001 ? way.x : 1.), 0., 1.);
            vec2 q = abs(p - mix(a, b, t));
            float edge = (texture2D(grain, p * vec2(3., 1.3)).g - .3) * .02;
            float lip = .016 + (texture2D(grain, p * vec2(5.3, 2.)).b - .4) * .03;
            cover = smoothstep(.004, -.004, q.x - n.x - edge) * smoothstep(.004, -.004, q.y - lip);
          } else {
            float t = clamp(dot(p - a, way) / max(dot(way, way), 1e-6), 0., 1.);
            float edge = n.x * (max(.62, .02 + texture2D(grain, p * .8 + .37).r * 1.15 + texture2D(grain, p * 2.1).r * .55) + (texture2D(grain, p * 2.6).g - .5) * .35);
            // Filler and putty thin out towards the sides, dust even more so
            cover = smoothstep(edge, edge * (n.y < .5 ? .9 : n.y > 1.5 && n.y < 2.5 ? .4 : .62), distance(p, mix(a, b, t)));
          }
          vec4 mark = vec4(equal(vec4(0., 1., 2., 3.), vec4(n.y))) * cover;
          // The time of the coat is kept beside it, so that it can dry
          float when = step(.5, cover) * n.w * n.z;
          if (n.y < .5) mark.z += when; else mark.w += when * step(n.y, 1.5);
          gl_FragColor = mark;
        }`,
    })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    const scene = new Scene()
    scene.add(mesh)
    return { target, geometry, material, line, info, scene, count: 0 }
  })

  const flush = () => {
    for (const coat of coats) {
      if (!coat.count) continue
      coat.geometry.instanceCount = coat.count
      coat.line.needsUpdate = coat.info.needsUpdate = true
      renderer.setRenderTarget(coat.target)
      renderer.render(coat.scene, camera)
      coat.count = 0
    }
    renderer.setRenderTarget(null)
  }
  const clear = () => {
    const before = renderer.getClearColor(new Color())
    const alpha = renderer.getClearAlpha()
    renderer.setClearColor(0, 0)
    for (const { target } of coats) {
      renderer.setRenderTarget(target)
      renderer.clear()
    }
    renderer.setRenderTarget(null)
    renderer.setClearColor(before, alpha)
  }

  let done = 0
  /** Brings the wall to time `t` of the whole job, from wherever it is. */
  const work = (t: number) => {
    if (t < done) {
      clear()
      done = 0
    }
    if (t === done) return
    renderer.autoClear = false
    const step = t - done > 0.5 ? 1 / 45 : 1 / 90
    for (const { route, start, coat, channel, half, roller } of KINDS) {
      const store = coats[coat]
      for (const pass of route.passes) {
        const from = Math.max(done - start, pass.from)
        const to = Math.min(t - start, pass.to)
        if (to <= from) continue
        const pieces = Math.ceil((to - from) / step)
        let last = route.on(pass, from)
        for (let i = 1; i <= pieces; i++) {
          const now = from + ((to - from) * i) / pieces
          const next = route.on(pass, now)
          // Corners are never cut
          const way = [...pass.points.slice(last[2], next[2]), next]
          let [x, y] = last
          for (const [toX, toY] of way) {
            if (store.count >= MOST) flush()
            store.line.setXYZW(store.count, x, y, toX, toY)
            store.info.setXYZW(store.count++, half, channel, roller ? 1 : 0, 0.02 + (now / 10) * 0.98)
            ;[x, y] = [toX, toY]
          }
          last = next
        }
      }
    }
    flush()
    renderer.autoClear = true
    done = t
  }
  clear()
  const destroy = () =>
    coats.forEach(({ target, geometry, material }) => [target, geometry, material].forEach((thing) => thing.dispose()))
  return { work, destroy, masks: coats.map(({ target }) => target.texture) }
}

/** Old plaster that is scraped, filled, sanded, primed and painted wherever a tool has touched it. */
export function createSurface(renderer: WebGLRenderer, grain: Texture, width: number) {
  const marks = makeMarks(renderer, grain, width)
  const damage = makeDamage(Math.max(360, Math.min(520, width / WIDTH)))
  const uniforms = {
    grain: { value: grain },
    damage: { value: damage },
    repairs: { value: marks.masks[0] },
    coats: { value: marks.masks[1] },
    clock: { value: [0, 0] }, // seconds into priming and into painting
    old: { value: new Color('#cfc7b8') },
    bare: { value: new Color('#a39a8b') },
    filler: { value: new Color('#f3f1ea') },
    primer: { value: new Color('#f7f7f4') },
    colour: { value: new Color('#2a62ab') },
    lamp: { value: 0 },
  }
  const material = new MeshStandardMaterial({ roughness: 0.9 })
  material.defines = { ...material.defines, USE_UV: '' }
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
        uniform sampler2D grain, damage, repairs, coats; uniform vec2 clock; uniform vec3 old, bare, filler, primer, colour;
        const vec2 SIZE = vec2(${WIDTH.toFixed(2)}, ${HEIGHT.toFixed(2)});
        // How far the wall stands out at a point, in millimetres
        float relief(vec2 uv) {
          vec2 p = uv * SIZE;
          vec3 d = texture2D(damage, uv).rgb; vec4 r = texture2D(repairs, uv); vec4 c = texture2D(coats, uv);
          float rough = (texture2D(grain, p * .9).r - .5) * 2.2 + (texture2D(grain, p * 2.3).g - .5) * .55;
          float hole = max(max(d.r * 2.6, d.g * r.x * 5.), d.b * (3.6 + (texture2D(grain, p * 3.).g - .5) * 2.5));
          float filled = max(r.y, r.w);
          float ridges = (texture2D(grain, p * vec2(1.6, 5.)).g - .5) * 1.5 + (texture2D(grain, p * 1.9).r - .5) * 1.6;
          float skin = r.y * (1.7 + ridges * 1.5) * (1. - r.z * .97) + r.w * (.45 + ridges * .25) * (1. - r.y);
          float h = mix(rough * (1. - r.z * .55) - hole, rough * .12, filled) + skin;
          float coat = max(c.x, c.y);
          return h * (1. - c.x * .5) * (1. - c.y * .65) + coat * .22 + (texture2D(grain, p * 5.).b - .5) * .2 * coat;
        }`,
      )
      .replace(
        '#include <map_fragment>',
        /* glsl */ `
        vec2 wallAt = vUv * SIZE;
        vec3 dmg = texture2D(damage, vUv).rgb; vec4 rep = texture2D(repairs, vUv); vec4 coat = texture2D(coats, vUv);
        float cloud = texture2D(grain, wallAt * .21).r, cloud2 = texture2D(grain, wallAt * .47 + .3).r, fine = texture2D(grain, wallAt * 2.1).g;
        // Old paint: faded, uneven, with damp marks that have a darker rim
        vec3 wallColour = old * (.86 + cloud * .2 + fine * .06);
        vec2 bent = wallAt * .19 + vec2(texture2D(grain, wallAt * .33).r, texture2D(grain, wallAt * .31 + .5).r) * .22;
        float damp = texture2D(grain, bent).r * .78 + cloud2 * .3 + fine * .05;
        wallColour *= 1. - .17 * smoothstep(.585, .72, damp) - .07 * smoothstep(.02, 0., abs(damp - .6));
        wallColour = mix(wallColour, bare * (.8 + fine * .4), smoothstep(.12, .3, dmg.b));
        wallColour = mix(wallColour, bare * (1.05 + fine * .2), rep.x * smoothstep(.05, .3, dmg.g));
        float open = dmg.r * (1. - rep.x * .45);
        wallColour *= 1. - .82 * smoothstep(.05, .75, open);
        wallColour = mix(wallColour, wallColour * 1.1 + .035, rep.x * .35);
        // Filler is damp and grey at first, then dries. Sanding feathers it into the old paint.
        float streak = texture2D(grain, wallAt * vec2(1.6, 5.)).g;
        wallColour = mix(wallColour, filler * (.84 + streak * .14 + rep.z * .06), smoothstep(.05, .9, rep.y + (streak - .5) * .9 * (1. - rep.y)) * (1. - rep.z * .14));
        wallColour = mix(wallColour, wallColour * .62 + filler * .36, rep.z * (1. - rep.y) * .5);
        wallColour = mix(wallColour, filler * (.86 + streak * .16), smoothstep(.1, .8, rep.w + (streak - .5) * .8 * (1. - rep.w)) * .94);
        vec2 wet = vec2(1.) - smoothstep(vec2(.15), vec2(2.4), clock - (coat.zw - .02) / .098);
        wet *= step(.001, coat.zw);
        float nap = texture2D(grain, wallAt * 5.).b;
        wallColour = mix(wallColour, primer * (1. - .07 * wet.x), coat.x * (.9 + .08 * nap));
        wallColour = mix(wallColour, colour * (.97 + .05 * nap) * (1. - .2 * wet.y), coat.y * (.95 + .05 * nap));
        // Less light reaches the foot of the wall
        wallColour *= .8 + .2 * smoothstep(0., .5, wallAt.y);
        diffuseColor.rgb = wallColour;`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        /* glsl */ `#include <roughnessmap_fragment>
        roughnessFactor = mix(.93, .62, rep.y * (1. - rep.z));
        roughnessFactor = mix(roughnessFactor, mix(.8, .34, wet.x), coat.x);
        roughnessFactor = mix(roughnessFactor, mix(.62, .26, wet.y), coat.y);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
        vec2 near = vec2(.0032, 0.);
        float here = relief(vUv);
        vec2 slope = vec2(relief(vUv + near / SIZE) - here, relief(vUv + near.yx / SIZE) - here) / (near.x * 1000.);
        normal = normalize((viewMatrix * vec4(normalize(vec3(-slope * 1.15, 1.)), 0.)).xyz);`,
      )
  }
  return {
    material,
    /** Brings the wall to time `t` of the whole job. */
    work(t: number) {
      marks.work(t)
      uniforms.clock.value = [t - STARTS[5], t - STARTS[6]]
    },
    destroy() {
      marks.destroy()
      damage.dispose()
      material.dispose()
    },
  }
}
