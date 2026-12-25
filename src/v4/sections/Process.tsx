'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { process } from '@/content/services'
import { follow } from '@/lib/motion'
import { Heading } from '../ui/Heading'
import { useStill } from '../motion/use-still'

/**
 * How a job runs, as a folded plan. It arrives folded up and lying at an angle; scrolling lifts it and unfolds one
 * panel for each step. A single amber line runs through the whole sheet and turns into each step's picture: a talk,
 * a measured plan, a roller at work, the finished home.
 *
 * Large screens: the section is pinned and the panels unfold sideways in 3D.
 * Phones, tablets and short windows: the panels hang under each other and swing down one by one.
 * Reduced motion: the sheet lies open.
 */
const ART: { line: string; details: ReactNode }[] = [
  {
    line: 'M0 240H84L92 203C58 194 36 172 36 142C36 104 82 76 142 76C202 76 248 104 248 142C248 180 202 208 142 208C134 208 126 207.5 119 206.5L84 240H300',
    details: (
      <>
        <path d="M92 128H192M92 152H164" />
        <circle cx="222" cy="60" r="26" className="fill-amber" />
        <path d="M214 54C214 44 230 44 230 54C230 60 222 60 222 66M222 73V73.5" />
      </>
    ),
  },
  {
    line: 'M0 240H52V72H248V240H300',
    details: (
      <>
        <path d="M52 152H118M150 152H182V72M182 152V178M182 210V240" />
        <path d="M118 152A32 32 0 0 1 150 184V152" className="fill-amber" />
        <path d="M52 50H248M52 42V58M248 42V58M274 72V240M266 72H282" strokeWidth="2" />
        <path d="M76 96H128V126H76ZM204 96H228V130H204Z" />
      </>
    ),
  },
  {
    line: 'M0 240H40V52H200V122H128V160H120V240H300',
    details: (
      <>
        <path d="M40 52H200V122H40Z" className="fill-amber" />
        <path d="M54 34H186V70H54Z" className="fill-white" />
        <path d="M186 52H226V104H168V128" />
        <path d="M160 128H176V184H160Z" className="fill-white" />
        <path d="M214 240V214H262V240M214 214H262M226 214Q238 188 250 214" />
        <path d="M62 146V176M84 138V160M106 146V190" strokeWidth="2" />
      </>
    ),
  },
  {
    line: 'M0 240H58V138H32L150 46L268 138H242V240H300',
    details: (
      <>
        <path d="M128 240V174H172V240" />
        <path d="M78 156H112V190H78ZM188 156H222V190H188ZM134 102H166V132H134Z" className="fill-amber" />
        <path d="M204 68V44H222V100" />
        <path d="M272 240C262 214 270 200 280 188C290 200 298 214 288 240" />
      </>
    ),
  },
]

const N = process.length
/** The share of the scroll given to each panel */
const STEP = 0.95 / N
const PINNED = '(width >= 64rem) and (height >= 40rem)' // same as `sheet:` in v4.css
/** How far each panel stays turned when the sheet is open, so it stands like a folding screen. */
const REST = 8

const clamp = (v: number) => Math.min(Math.max(v, 0), 1)
const ramp = (v: number, from: number, to: number) => clamp((v - from) / (to - from))
const smooth = (t: number) => t * t * (3 - 2 * t)
const rad = Math.PI / 180

export function Process() {
  const still = useStill()
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = section.current
    if (!el) return
    const sheet = el.querySelector<HTMLElement>('[data-sheet]')!
    const shadow = el.querySelector<HTMLElement>('[data-shadow]')!
    const panels = [...el.querySelectorAll<HTMLElement>('[data-panel]')].map((li) => ({
      li,
      face: li.querySelector<HTMLElement>('[data-face]')!,
      shade: li.querySelector<HTMLElement>('[data-shade]')!,
      line: li.querySelector<SVGPathElement>('[data-line]')!,
      details: li.querySelector<SVGGElement>('[data-details]')!,
      text: li.querySelector<HTMLElement>('[data-text]')!,
      now: still ? 1 : 0,
    }))
    const wide = window.matchMedia(PINNED)
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let now = still ? 1 : 0
    let raf = 0
    let near = false

    const picture = (p: (typeof panels)[number], t: number) => {
      p.line.style.strokeDashoffset = String(1 - ramp(t, 0, 0.75))
      const d = smooth(ramp(t, 0.5, 1))
      p.details.style.opacity = String(d)
      p.details.style.transform = `translateY(${(1 - d) * 14}px)`
      const words = smooth(ramp(t, 0.15, 0.6))
      p.text.style.opacity = String(words)
      p.text.style.transform = `translateY(${(1 - words) * 18}px)`
    }

    /** Large screens. Every panel hangs on the right edge of the one before it. */
    const unfold = (v: number) => {
      const room = sheet.parentElement!.clientHeight
      const w = panels[0].li.offsetWidth
      let angle = 0
      let x = 0
      let z = 0
      let right = 0
      panels.forEach((p, i) => {
        // A closed panel is turned right round, behind the one before it.
        const open = i ? smooth(ramp(v, STEP * i - 0.05, STEP * i + 0.11)) : 1
        angle += (1 - open) * 179
        const a = angle + (i % 2 ? -REST : REST)
        p.li.style.transform = `translate3d(${x}px,0,${z - (1 - open) * 3}px) rotateY(${a}deg)`
        x += w * Math.cos(a * rad)
        z -= w * Math.sin(a * rad)
        right = Math.max(right, x)
        // Light comes from the left: panels turned away from it are darker.
        p.shade.style.opacity = String(Math.min(Math.abs(Math.sin(angle * rad)) * 0.5 + (i % 2 ? 0.05 : 0), 0.5))
        picture(p, i ? ramp(v, STEP * i + 0.02, STEP * (i + 1)) : ramp(v, 0.02, 0.17))
      })
      const lift = smooth(ramp(v, 0, 0.13))
      // As large as the window allows for the panels that are open.
      const size = Math.min((window.innerWidth * 0.86) / Math.max(right, w), (room - 40) / sheet.offsetHeight, 1.4)
      sheet.style.transform =
        `rotateX(${(1 - lift) * 52 + mouse.y * -3}deg) rotateZ(${(1 - lift) * -16}deg) rotateY(${(1 - lift) * 18 + mouse.x * 5}deg) ` +
        `scale(${size}) translate3d(${((N * w) / 2 - right / 2).toFixed(1)}px,0,0)`
      shadow.style.transform = `translateX(-50%) scaleX(${(right * size) / (N * w)})`
    }

    /** Small screens. Each panel swings down from its top edge as it scrolls into view. */
    const hang = (ease: number) => {
      const vh = window.innerHeight
      for (const p of panels) {
        const top = p.li.getBoundingClientRect().top / vh
        const to = still ? 1 : clamp((0.98 - top) / 0.55)
        p.now += (to - p.now) * ease
        const a = (1 - smooth(ramp(p.now, 0, 0.6))) * -78
        p.face.style.transform = a ? `rotateX(${a.toFixed(2)}deg)` : ''
        p.shade.style.opacity = String(Math.abs(a) / 160)
        picture(p, ramp(p.now, 0.25, 1))
      }
    }

    const reset = () => {
      sheet.style.transform = ''
      for (const p of panels) p.li.style.transform = p.face.style.transform = ''
      shadow.style.opacity = wide.matches ? '' : '0'
      now = still ? 1 : now
      tick(1)
    }
    const tick = (ease: number) => {
      if (!wide.matches) return hang(ease)
      const r = el.getBoundingClientRect()
      // Starts a little before the section pins, so it never arrives dead still.
      const lead = window.innerHeight * 0.25
      const to = still ? 1 : clamp((lead - r.top) / (r.height - window.innerHeight + lead))
      now += (to - now) * ease
      mouse.x += (mouse.tx - mouse.x) * ease * 0.5
      mouse.y += (mouse.ty - mouse.y) * ease * 0.5
      unfold(now)
    }
    let last = 0
    const frame = (time: number) => {
      raf = near ? requestAnimationFrame(frame) : 0
      tick(follow(0.12, time - last))
      last = time
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting
      if (near && !raf && !still) raf = requestAnimationFrame(frame)
    })
    reset()
    io.observe(el)
    if (!still) el.addEventListener('pointermove', move)
    const resize = new ResizeObserver(reset)
    resize.observe(el)
    return () => {
      near = false
      cancelAnimationFrame(raf)
      io.disconnect()
      resize.disconnect()
      el.removeEventListener('pointermove', move)
    }
  }, [still])

  return (
    <section
      ref={section}
      id="process"
      aria-labelledby="process-title"
      className={`relative bg-paper py-14 sm:py-18 ${still ? '' : 'sheet:h-[420svh] sheet:py-0'}`}
    >
      <div
        className={
          still
            ? 'overflow-x-clip'
            : 'sheet:sticky sheet:top-0 sheet:flex sheet:h-svh sheet:flex-col sheet:overflow-clip sheet:pt-24'
        }
      >
        <div className="wrap">
          <Heading id="process-title" label="How we work">
            From the first call to the finished room
          </Heading>
        </div>
        <div className="relative mt-10 sheet:mt-0 sheet:grid sheet:min-h-[30rem] sheet:flex-1 sheet:place-items-center sheet:perspective-[2400px]">
          <span
            data-shadow
            aria-hidden
            className="absolute bottom-[6%] left-1/2 h-10 w-[86vw] max-w-[90rem] rounded-[50%] bg-ink/25 blur-2xl max-lg:hidden"
          />
          <ol
            data-sheet
            className="relative mx-auto w-full max-w-3xl px-5 sm:px-10 sheet:h-[max(27.5rem,calc(var(--panel)*0.875+14.25rem))] sheet:w-[calc(var(--panel)*4)] sheet:max-w-none sheet:px-0 sheet:transform-3d"
          >
            {process.map((step, i) => (
              <li
                key={step.t}
                data-panel
                className="max-sheet:perspective-[1200px] sheet:absolute sheet:top-0 sheet:left-0 sheet:h-full sheet:w-(--panel) sheet:origin-left sheet:transform-3d"
              >
                <div
                  data-face
                  className={`paper relative grid h-full origin-top grid-cols-[38%_1fr] items-center gap-x-5 p-5 sm:gap-x-10 sm:p-8 sheet:block sheet:p-5 sheet:backface-hidden ${i ? 'border-t border-dashed border-line sheet:border-t-0 sheet:border-l' : ''}`}
                >
                  <svg
                    viewBox="0 0 300 262"
                    aria-hidden
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-full overflow-visible sheet:-mx-5 sheet:w-(--panel) sheet:max-w-none"
                  >
                    <g data-details className="stroke-ink" strokeWidth="3">
                      {ART[i]?.details}
                    </g>
                    <path
                      data-line
                      d={ART[i]?.line}
                      pathLength="1"
                      strokeDasharray="1"
                      strokeWidth="5"
                      strokeLinecap="butt"
                      className="stroke-amber"
                    />
                  </svg>
                  <div data-text className="sheet:mt-4">
                    <span aria-hidden className="numeral block">
                      {i + 1}
                    </span>
                    <h3 className="mt-1 text-lg leading-[1.625rem] font-semibold text-ink">{step.t}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-6 text-pretty text-body">{step.d}</p>
                  </div>
                  <span data-shade aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
                </div>
                {/* The back of the paper */}
                <span aria-hidden className="paper-back absolute inset-0 hidden rotate-y-180 backface-hidden sheet:block" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
