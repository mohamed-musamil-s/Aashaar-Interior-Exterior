import { animate } from 'motion'
import {
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from 'three'
import { hasMouse } from '@/lib/motion'

const vertexShader = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'

const fragmentShader = /* glsl */ `
varying vec2 v;
uniform sampler2D a, b;          // current photo, next photo
uniform float p, box, pic;       // progress, stage ratio, photo ratio
uniform vec2 m;                  // mouse, for a slight depth shift
float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); return mix(h(i), h(i + 1.), f * f * (3. - 2. * f)); }
vec2 fit(vec2 q) { vec2 s = box > pic ? vec2(1., pic / box) : vec2(box / pic, 1.); return (q - .5) * s * .95 + .5; }
void main() {
  // four roller passes, alternating direction, each with a ragged wet edge
  float rows = 4., y = (1. - v.y) * rows, wob = (n1(v.x * 9.) - .5) * .12, row = clamp(floor(y + wob), 0., rows - 1.);
  float x = mod(row, 2.) < .5 ? v.x : 1. - v.x;
  float k = p * (rows + .9) - row * 1.02;
  float bristle = (n1(v.y * 210.) - .5) * .16 + (n1(v.y * 46. + row * 9.) - .5) * .13;
  float d = k * 1.35 - .12 - x + bristle;
  float on = smoothstep(0., .012, d);
  float wet = on * (1. - smoothstep(0., .42, d)) * step(.001, p) * step(p, .999);
  vec2 q = fit(v) + m * .018;
  vec3 A = texture2D(a, q).rgb, B = texture2D(b, q + vec2(bristle * wet * .05, 0.)).rgb;
  B = B * (1. - wet * .16) + wet * pow(n1(v.y * 120.), 3.) * .22;
  gl_FragColor = vec4(mix(A, B, on), 1.);
}`

export type RollerPaint = { roll: (from: number, to: number) => Promise<void>; destroy: () => void }

/** Draws the hero photos with WebGL, so each new photo can be rolled on like paint. */
export async function createRollerPaint(stage: HTMLElement, photos: HTMLImageElement[]): Promise<RollerPaint> {
  const loader = new TextureLoader()
  const textures = await Promise.all(photos.map((photo) => loader.loadAsync(photo.currentSrc || photo.src)))
  textures.forEach((texture) => {
    texture.minFilter = LinearFilter
    texture.generateMipmaps = false
  })

  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const uniforms = {
    a: { value: textures[0] },
    b: { value: textures[0] },
    p: { value: 0 },
    m: { value: new Vector2() },
    box: { value: 1 },
    pic: { value: photos[0].naturalWidth / photos[0].naturalHeight },
  }
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const geometry = new PlaneGeometry(2, 2)
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader })
  scene.add(new Mesh(geometry, material))
  const draw = () => renderer.render(scene, camera)

  const fitStage = () => {
    const { clientWidth, clientHeight } = stage
    if (!clientWidth || !clientHeight) return
    renderer.setSize(clientWidth, clientHeight, false)
    uniforms.box.value = clientWidth / clientHeight
    draw()
  }
  stage.append(canvas)
  fitStage()
  stage.classList.add('gl')
  const resize = new ResizeObserver(fitStage)
  resize.observe(stage)

  // The photo shifts slightly with the mouse. The loop only runs while there is distance left to cover.
  const target = new Vector2()
  const mouse = new AbortController()
  let frame = 0
  const drift = () => {
    uniforms.m.value.lerp(target, 0.07)
    draw()
    frame = uniforms.m.value.distanceTo(target) > 0.002 ? requestAnimationFrame(drift) : 0
  }
  if (hasMouse()) {
    const area = stage.closest<HTMLElement>('.hero') ?? stage
    area.addEventListener(
      'pointermove',
      (e) => {
        target.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight)
        if (!frame) frame = requestAnimationFrame(drift)
      },
      { signal: mouse.signal, passive: true },
    )
  }

  let rolling: ReturnType<typeof animate> | undefined
  return {
    async roll(from, to) {
      uniforms.a.value = textures[from]
      uniforms.b.value = textures[to]
      rolling = animate(0, 1, {
        duration: 1.7,
        ease: [0.45, 0, 0.3, 1],
        onUpdate: (v: number) => {
          uniforms.p.value = v
          draw()
        },
      })
      await rolling
      uniforms.a.value = textures[to]
      uniforms.p.value = 0
      draw()
    },
    destroy() {
      rolling?.stop()
      cancelAnimationFrame(frame)
      mouse.abort()
      resize.disconnect()
      textures.forEach((texture) => texture.dispose())
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      canvas.remove()
      stage.classList.remove('gl')
    },
  }
}
