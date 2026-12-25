'use client'

import { createTimeline, svg, type Timeline } from 'animejs'
import { useEffect, useRef, type ReactNode } from 'react'
import type { ServiceName } from '@/lib/routes'

/*
 * One small moving drawing per service, shown on the open blade of the services wall
 * (sections/Services.tsx). Each tells its own story with its own movement and its own card colour.
 * The markup is the finished picture, so it is also what reduced motion shows.
 */
type Art = { card: string; art: ReactNode; play: (t: Timeline, q: (s: string) => SVGElement[]) => void }

const draw = (els: SVGElement[]) => svg.createDrawable(els as unknown as string)
const DRAW = { draw: ['0 0', '0 1'], ease: 'inOutQuad' }

const arts: Record<ServiceName, Art> = {
  // A roller covers the card in three passes
  'Painting Service': {
    card: '#f5f4ef',
    art: (
      <>
        {['#a9c3e6', '#f5a930', '#6d97cf'].map((c, i) => (
          <path
            key={c}
            data-a="band"
            d={i % 2 ? `M240 ${40 + i * 80}H0` : `M0 ${40 + i * 80}H240`}
            stroke={c}
            strokeWidth="81"
            strokeLinecap="butt"
          />
        ))}
        <g data-a="roller">
          <rect x="100" y="2" width="28" height="76" rx="5" fill="#2a62ab" />
          <path d="M114 10V0M114 0H152V46H180" strokeWidth="5" />
          <path d="M180 46H224" strokeWidth="13" />
        </g>
      </>
    ),
    play: (t, q) => {
      const [roller] = q('[data-a=roller]')
      const bands = q('[data-a=band]')
      bands.forEach((b, i) => {
        t.add(draw([b]), { draw: ['0 0', '0 1'], duration: 1000, ease: 'inOutSine' }, i * 1150)
        t.add(
          roller,
          { translateX: i % 2 ? [126, -114] : [-114, 126], translateY: i * 80, duration: 1000, ease: 'inOutSine' },
          i * 1150,
        )
      })
      t.add(roller, { translateX: 0, duration: 900, ease: 'outBack(1.2)' }, 3400)
    },
  },
  // A cloth rubs polish into a raw board, and the grain comes up
  'Wood Polishing': {
    card: '#e4ecf7',
    art: (
      <>
        <g transform="rotate(-8 120 120)">
          <rect x="18" y="62" width="204" height="124" rx="6" fill="#ecd9b8" />
          <g data-a="done">
            <rect x="18" y="62" width="204" height="124" rx="6" fill="#a8622a" stroke="none" />
            <path
              d="M18 84H222M18 104Q70 96 96 108T160 104T222 106M18 128Q60 132 88 124Q120 108 150 126T222 128M18 150Q80 158 120 150T222 152M18 170H222"
              stroke="#6b3a14"
              strokeWidth="2.5"
            />
            <path d="M104 126Q122 116 138 127Q122 138 104 126Z" stroke="#6b3a14" strokeWidth="2.5" />
            <path d="M34 78L60 74M34 90L48 88" stroke="#fff" strokeWidth="4" />
          </g>
          <rect x="18" y="62" width="204" height="124" rx="6" />
        </g>
        <g data-a="cloth">
          <path
            d="M150 128Q140 104 166 102Q176 86 196 96Q220 94 218 118Q230 140 206 146Q190 160 172 148Q150 152 150 128Z"
            fill="#f5a930"
          />
          <path d="M164 122Q178 112 190 122M174 136Q188 128 202 134" strokeWidth="2.5" />
        </g>
        <g data-a="spark" stroke="#f5a930">
          <path d="M52 34V54M42 44H62M196 196V212M188 204H204" strokeWidth="4" />
        </g>
      </>
    ),
    play: (t, q) => {
      const [done] = q('[data-a=done]')
      const [cloth] = q('[data-a=cloth]')
      const at = { v: 0 }
      const x = [-150, -140, -70, -84, -10, -20, 34]
      const y = [-30, 34, -28, 36, -26, 34, 0]
      done.style.clipPath = 'inset(0 100% 0 0)'
      t.add(
        cloth,
        { translateX: x, translateY: y, rotate: [-20, 12, -16, 14, -12, 10, 0], duration: 3400, ease: 'inOutSine' },
        200,
      )
        .add(
          at,
          {
            v: [0, 100],
            duration: 3200,
            ease: 'inOutSine',
            onUpdate: () => void (done.style.clipPath = `inset(0 ${100 - at.v}% 0 0)`),
          },
          350,
        )
        .add(q('[data-a=spark]'), { opacity: [0, 1], scale: [0.3, 1], duration: 700, ease: 'outBack(3)' }, 3400)
    },
  },
  // Rain falls on a coated roof and runs off; the room below stays dry
  'Water Proofing': {
    card: '#a9c3e6',
    art: (
      <>
        <g data-a="rain" stroke="#2a62ab" strokeWidth="4">
          {[34, 66, 98, 130, 162, 194].map((x, i) => (
            <path key={x} data-a="drop" d={`M${x + 8} ${18 + (i % 3) * 10}V${38 + (i % 3) * 10}`} />
          ))}
        </g>
        <path d="M44 122V212H196V122" fill="#fff" />
        <path d="M24 100H216V124H24Z" fill="#f5f4ef" />
        <path data-a="coat" d="M20 97H220" stroke="#2a62ab" strokeWidth="10" />
        <g data-a="off" stroke="#2a62ab" strokeWidth="4">
          <path d="M14 112V132M14 146V158M226 118V138M226 152V162" />
        </g>
        <g>
          <path d="M120 124V146" strokeWidth="2" />
          <path d="M106 162Q108 146 120 146Q132 146 134 162Z" fill="#f5a930" />
          <path d="M66 212V186Q66 178 74 178H100Q108 178 108 186V212M66 196H108" fill="#a9c3e6" />
          <path d="M158 212V190M158 198Q144 196 142 182Q156 182 158 198ZM158 192Q170 188 172 174Q158 176 158 192Z" />
        </g>
        <path d="M10 212H230" />
      </>
    ),
    play: (t, q) => {
      t.add(draw(q('[data-a=coat]')), { ...DRAW, duration: 1100 })
      q('[data-a=drop]').forEach((d, i) =>
        t.add(
          d,
          { translateY: [-60, 52 - (i % 3) * 10], opacity: [0, 1, 1, 0], duration: 620, ease: 'inQuad', loop: 6, loopDelay: 260 },
          900 + i * 130,
        ),
      )
      t.add(q('[data-a=off]'), { translateY: [-16, 14], opacity: [0, 1, 0.2], duration: 800, loop: 5, ease: 'inQuad' }, 1500)
        .set(q('[data-a=rain]'), { opacity: 1 }, 5600)
        .add(q('[data-a=drop]'), { translateY: 0, opacity: 1, duration: 400 }, 6300)
        .add(q('[data-a=off]'), { translateY: 0, opacity: 1, duration: 400 }, 6300)
    },
  },
  // An empty room fills with furniture, and the lamp goes on
  'Interior Works': {
    card: '#f9d490',
    art: (
      <>
        <path data-a="light" d="M176 74L120 206H232Z" fill="#fff6dd" stroke="none" />
        <path d="M18 206H222" />
        <g data-a="art">
          <path d="M64 22V40" strokeWidth="1.5" />
          <rect x="38" y="40" width="54" height="44" fill="#fff" />
          <path d="M44 78L58 60L68 70L76 62L86 78" />
        </g>
        <g data-a="lamp">
          <path d="M176 0V50" />
          <path d="M154 74Q156 50 176 50Q196 50 198 74Z" fill="#11284b" />
        </g>
        <g data-a="sofa">
          <path d="M44 150V128Q44 116 56 116H132Q144 116 144 128V150" fill="#fff" />
          <path d="M28 196V154Q28 142 40 142Q52 142 52 154V166H136V154Q136 142 148 142Q160 142 160 154V196Z" fill="#2a62ab" />
          <path d="M42 196V206M146 196V206" />
        </g>
        <g data-a="plant">
          <path d="M186 206L182 178H210L206 206Z" fill="#fff" />
          <path
            d="M196 178V142M196 160Q178 158 176 138Q194 138 196 160ZM196 152Q212 148 216 128Q198 130 196 152Z"
            fill="#a9c3e6"
          />
        </g>
      </>
    ),
    play: (t, q) =>
      t
        .add(q('[data-a=sofa]'), { translateX: [-190, 0], duration: 1000, ease: 'outBack(1.2)' })
        .add(q('[data-a=art]'), { translateY: [-110, 0], duration: 600, ease: 'outQuad' }, 350)
        .add(q('[data-a=art]'), { rotate: [14, -9, 5, -2, 0], duration: 1500, ease: 'inOutSine' }, 900)
        .add(q('[data-a=plant]'), { scaleY: [0, 1], duration: 900, ease: 'outElastic(1,.6)' }, 700)
        .add(q('[data-a=lamp]'), { translateY: [-90, 0], duration: 700, ease: 'outCubic' }, 800)
        .add(q('[data-a=light]'), { opacity: [0, 1, 0.2, 1], duration: 600, ease: 'linear' }, 1500),
  },
  // Two lengths of wallpaper roll down the wall and are smoothed flat
  Wallpaper: {
    card: '#f5f4ef',
    art: (
      <>
        {[0, 1].map((n) => (
          <g key={n} transform={`translate(${34 + n * 86} 0)`}>
            <g data-a="strip">
              <rect width="86" height="206" y="-4" fill={n ? '#cfdcf0' : '#a9c3e6'} />
              {[0, 1, 2, 3].map((r) => (
                <path
                  key={r}
                  d={`M43 ${20 + r * 50}V${54 + r * 50}M43 ${46 + r * 50}Q24 ${42 + r * 50} 22 ${24 + r * 50}Q42 ${26 + r * 50} 43 ${46 + r * 50}ZM43 ${40 + r * 50}Q62 ${36 + r * 50} 64 ${18 + r * 50}Q44 ${20 + r * 50} 43 ${40 + r * 50}Z`}
                  fill="#2a62ab"
                  stroke="#2a62ab"
                  strokeWidth="2"
                />
              ))}
            </g>
            <g data-a="roll" opacity="0">
              <rect x="-5" y="-11" width="96" height="22" rx="11" fill="#fff" />
              <path d="M-13 0H-5M91 0H99" strokeWidth="6" />
            </g>
          </g>
        ))}
        <path d="M14 222H226" />
        <g data-a="brush">
          <path d="M168 150H214V166H168Z" fill="#f5a930" />
          <path d="M170 166V184M178 166V186M186 166V187M194 166V187M202 166V186M212 166V184M191 150V122" />
        </g>
      </>
    ),
    play: (t, q) => {
      const strips = q('[data-a=strip]')
      const rolls = q('[data-a=roll]')
      strips.forEach((s, i) => {
        const at = { v: 0 }
        s.style.clipPath = 'inset(0 0 100% 0)'
        t.add(
          at,
          {
            v: [0, 1],
            duration: 1300,
            ease: 'inOutSine',
            onUpdate: () => {
              s.style.clipPath = `inset(0 0 ${(1 - at.v) * 100}% 0)`
              rolls[i].style.transform = `translateY(${at.v * 206 - 4}px)`
              rolls[i].setAttribute('opacity', at.v > 0 && at.v < 1 ? '1' : '0')
            },
          },
          200 + i * 1200,
        )
      })
      t.add(
        q('[data-a=brush]'),
        { translateX: [70, -120, 10, -110, 0], translateY: [-110, -100, -40, -20, 0], duration: 2600, ease: 'inOutSine' },
        2700,
      )
    },
  },
  // A saw cuts through a board, and the end drops off
  'Carpenter Work': {
    card: '#f9d490',
    art: (
      <>
        <path d="M46 150L30 222M78 150L94 222M36 196H88M40 150H84" />
        <path d="M14 122H146V150H14Z" fill="#fff" />
        <path d="M14 132Q60 126 90 134T146 132" strokeWidth="2" />
        <g data-a="cut">
          <path d="M152 122H222V150H152Z" fill="#fff" />
          <path d="M152 134Q190 128 222 136" strokeWidth="2" />
        </g>
        <g data-a="dust" fill="#11284b" stroke="none">
          <circle cx="140" cy="172" r="3" />
          <circle cx="152" cy="184" r="3" />
          <circle cx="146" cy="200" r="3" />
          <circle cx="158" cy="166" r="2.5" />
        </g>
        <g data-a="saw">
          <path d="M92 92L196 30L208 50L110 122L104 112L100 116L98 104L92 106Z" fill="#e4ecf7" />
          <path
            d="M190 24Q214 -2 232 18Q240 40 214 60Q206 46 190 24ZM208 26Q220 16 224 28Q224 38 214 42Z"
            fill="#2a62ab"
            fillRule="evenodd"
          />
        </g>
        <path d="M10 222H230" />
      </>
    ),
    play: (t, q) => {
      const strokes = [0, 1, 2, 3, 4, 5, 6, 7]
      t.add(
        q('[data-a=saw]'),
        {
          translateX: [40, ...strokes.map((i) => (i % 2 ? 44 : 4)), 0],
          translateY: [-40, ...strokes.map((i) => (i % 2 ? -26 : 0) + i * 4 - 14), 0],
          duration: 3000,
          ease: 'inOutSine',
        },
        100,
      )
        .add(q('[data-a=dust]'), { translateY: [-30, 20], opacity: [0, 1, 0], duration: 600, loop: 4, ease: 'inQuad' }, 500)
        .add(
          q('[data-a=cut]'),
          { translateY: [0, 72], translateX: [0, 6], rotate: [0, 12, 0], duration: 800, ease: 'outBounce' },
          3000,
        )
        .add(q('[data-a=dust]'), { translateY: 0, opacity: 1, duration: 300 }, 3300)
    },
  },
}

/** The drawing on its floating card. Plays from the start whenever `on` turns true. */
export function ServiceArt({ name, on, still }: { name: ServiceName; on: boolean; still: boolean }) {
  const root = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const el = root.current
    if (!on || still || !el) return
    const t = createTimeline({ defaults: { ease: 'outQuad' } })
    arts[name].play(t, (s) => [...el.querySelectorAll<SVGElement>(s)])
    return () => void t.revert()
  }, [name, on, still])
  return (
    <div aria-hidden className="blade-art" style={{ background: arts[name].card }}>
      <svg
        ref={root}
        viewBox="0 0 240 240"
        fill="none"
        stroke="#11284b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full [&_g]:[transform-box:fill-box] [&_path]:[transform-box:fill-box] [&_[data-a=art]]:origin-top [&_[data-a=plant]]:origin-bottom [&_[data-a=rays]]:origin-center [&_[data-a=ring]]:origin-center [&_[data-a=ring]]:[transform-box:fill-box] [&_[data-a=rope]]:origin-top [&_[data-a=stream]]:origin-top"
      >
        {arts[name].art}
      </svg>
    </div>
  )
}
