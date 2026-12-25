'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { QUALITY } from '@/lib/images'
import { whenIdle } from '@/lib/when-idle'
import paperFans from '../../assets/paper-fans.webp'
import paperLeaves from '../../assets/paper-leaves.webp'
import paperStripes from '../../assets/paper-stripes.webp'
import roomRaw from '../../assets/room-raw.webp'
import roomWalls from '../../assets/room-walls.webp'
import { service } from '../../services'
import { Controls } from './Controls'
import { createHero, type Hero } from './engine'
import { PAINTING, SCENES, SWEEP } from './scenes'
import { GUIDES, LINES, VIEW } from './trace'
import { useLifted } from '../use-enter'
import { useStill } from '../use-still'

/*
 * One living room that acts out five of the services, with the terrace above it:
 *   Interior Works    a drawing of the room lifts to show it finished
 *   Painting Service  colours sweep across the walls
 *   Wallpaper         rolls of wallpaper drop down the walls
 *   Wood Polishing    polish spreads over raw wood
 *   Water Proofing    the view rises through the ceiling to a coated terrace in the rain
 * The scenes follow each other until the visitor pauses or picks one, and each has one thing to play with (Controls.tsx).
 * With a mouse, a lens shows the drawing behind the finished room. All the movement is in engine.ts.
 */
const tabs = SCENES.map((s) => service(s.service))
const papers = [paperStripes, paperLeaves, paperFans]
const PHOTO_SIZE = '(min-width: 1024px) max(62vw, 135vh), max(108vw, 48rem)'

/** The room is a little larger than the frame, so it can move sideways without showing an edge. */
const room =
  'absolute top-1/2 left-1/2 aspect-[1600/1067] w-[max(108cqw,164cqh)] origin-[72%_62%] [translate:-50%_-50%] will-change-transform'
const wallMask = { maskImage: `url(${roomWalls.src})`, maskSize: '100% 100%' }

function Drawing({ animated = false }: { animated?: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink">
      <div data-room className={room}>
        <svg viewBox={VIEW} fill="none" strokeLinecap="round" strokeLinejoin="round" className="size-full overflow-visible">
          <g className="stroke-ink-500" strokeWidth="1.5" opacity="0.4">
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} d={`M${i * 90 - 240} -300V1400M-300 ${i * 90 - 300}H1900`} />
            ))}
          </g>
          <g className="stroke-amber" strokeWidth="2" strokeDasharray="14 12" opacity="0.3">
            {GUIDES.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g className="stroke-amber max-sm:[stroke-width:5]" strokeWidth="3.2">
            {LINES.map((d) => (
              <path key={d} data-line={animated ? '' : undefined} d={d} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null)
  const hero = useRef<Hero>(null)
  const still = useStill()
  const lifted = useLifted()
  const [scene, setScene] = useState(0)
  const [paused, setPaused] = useState(false)
  const [colour, setColour] = useState(0)
  const [paper, setPaper] = useState(0)

  useEffect(() => {
    if (!lifted) return
    const made = createHero(root.current!, still, { scene: setScene, paused: setPaused, colour: setColour, paper: setPaper })
    hero.current = made
    const wait = whenIdle(made.fetchPapers)
    return () => {
      wait()
      made.dispose()
    }
  }, [still, lifted])

  const pause = !still && (
    <button
      type="button"
      onClick={() => hero.current?.toggle()}
      className="shrink-0 cursor-pointer py-2 text-sm leading-5 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
    >
      {paused ? 'Play' : 'Pause'}
    </button>
  )
  const controls = <Controls key={scene} scene={scene} colour={colour} paper={paper} hero={() => hero.current} />
  const curve = 'rounded-tl-[8.75rem] sm:rounded-tl-[12.5rem] lg:rounded-tl-[20rem]'

  return (
    <div ref={root} className="relative flex flex-col lg:h-full">
      <div
        data-outline
        aria-hidden
        className={`absolute -top-3 -left-3 h-96 w-full border-t border-l border-amber sm:-top-5 sm:-left-5 lg:h-full ${curve}`}
      />
      <div
        data-frame
        className={`relative h-88 overflow-hidden bg-ink [container-type:size] sm:h-[30rem] lg:h-auto lg:min-h-0 lg:flex-1 ${curve}`}
      >
        <div data-floor className="absolute inset-0 overflow-hidden will-change-transform">
          <div data-room className={room}>
            <Photo
              name="interior"
              alt="Bright living room with white painted walls, plants and wooden furniture"
              sizes={PHOTO_SIZE}
              loading="eager"
              fetchPriority="high"
              className="size-full"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 [&>*]:absolute [&>*]:inset-0">
              {SWEEP.map((c) => (
                <div key={c} data-sweep className="invisible mix-blend-multiply" style={{ ...wallMask, background: c }} />
              ))}
              <div
                data-coat
                className="invisible mix-blend-multiply"
                style={{
                  maskImage: `url(${roomWalls.src}), radial-gradient(circle farthest-corner at var(--cx, 50%) var(--cy, 50%), transparent var(--cut, 0%), #000 var(--cut, 0%))`,
                  maskSize: '100% 100%',
                  maskComposite: 'intersect',
                }}
              />
              <div data-coat className="invisible mix-blend-multiply" style={wallMask} />
              <div className="mix-blend-multiply" style={wallMask}>
                {papers.map((p) => (
                  <div
                    key={p.src}
                    data-paper={`url(${p.src})`}
                    className="invisible absolute inset-0 bg-[length:100%_100%]"
                    style={{ zIndex: 1 }}
                  />
                ))}
                {/* What is left on the roll, at the end of each strip */}
                {Array.from({ length: 9 }, (_, i) => (
                  <span
                    key={i}
                    data-roll
                    className="invisible absolute z-1000 h-[3.4%] w-[11.2%] -translate-y-1/3 rounded-[2px] bg-[linear-gradient(#6f83a3,#eef2f7_28%,#ffffff_45%,#a9b7cc_80%,#5b6f92)]"
                    style={{ left: `${(i / 9) * 100}%` }}
                  />
                ))}
              </div>
              <div data-raw className="invisible">
                <Image src={roomRaw} alt="" sizes={PHOTO_SIZE} quality={QUALITY} className="size-full" />
              </div>
              <div
                data-shine
                className="opacity-0 mix-blend-soft-light"
                style={{ maskImage: `url(${roomRaw.src})`, maskSize: '100% 100%' }}
              >
                <span className="absolute inset-0 bg-[linear-gradient(102deg,transparent_calc(var(--at)-16%),#fff_var(--at),transparent_calc(var(--at)+5%))]" />
              </div>
            </div>
            {/* The walls can be touched too. With a keyboard, the same colours are in the control bar. */}
            {scene === PAINTING && (
              <svg viewBox={VIEW} aria-hidden className="absolute inset-0 size-full">
                <path
                  d="M0 50L274 184H1417L1600 78V240H1400L1360 620H1290V590H860V757H766V256H521V700H180L0 840Z"
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={(e) => {
                    const box = e.currentTarget.ownerSVGElement!.getBoundingClientRect()
                    const at = [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height]
                    hero.current?.wall(colour, at[0] * 100, at[1] * 100)
                  }}
                />
              </svg>
            )}
          </div>
        </div>

        {/* The terrace above, and the slab between the two floors */}
        <div data-terrace aria-hidden className="invisible absolute inset-0 overflow-hidden will-change-transform">
          <Photo name="terrace-after" alt="" sizes={PHOTO_SIZE} className="size-full object-cover object-[88%_50%]" />
          <span className="absolute inset-0 bg-ink/10 mix-blend-multiply" />
          <span className="absolute inset-0 bg-linear-to-b from-ink/15 to-transparent to-50%" />
          <canvas data-rain className="absolute inset-0 size-full" />
        </div>
        <div
          data-slab
          aria-hidden
          className="invisible absolute inset-x-0 -top-[8%] h-[8%] border-y-2 border-amber bg-ink bg-[repeating-linear-gradient(135deg,transparent_0_9px,rgb(255_255_255/0.14)_9px_10px)]"
        />

        <div data-plan aria-hidden className="absolute inset-0">
          <Drawing animated />
        </div>
        <span data-edge aria-hidden className="absolute inset-x-0 h-0.5 bg-amber opacity-0" />
        <div
          data-lens
          aria-hidden
          className="pointer-events-none invisible absolute inset-0 [mask-image:radial-gradient(circle_var(--r)_at_var(--x)_var(--y),#000_98%,transparent)]"
        >
          <Drawing />
        </div>
        <div className="on-dark absolute right-0 bottom-0 hidden min-h-14 items-center rounded-tl-panel bg-ink px-5 text-white lg:flex">
          {controls}
        </div>
        <span
          data-ring
          aria-hidden
          className="pointer-events-none invisible absolute top-0 left-0 rounded-full border border-amber"
        />
      </div>

      {/* Desktop: one tab for each scene, on a navy bar that runs out past the photo */}
      <div className="on-dark relative z-10 hidden items-stretch bg-ink text-white lg:-ml-16 lg:flex 2xl:-ml-24">
        <ul className="grid flex-1 grid-cols-5">
          {tabs.map((t, i) => (
            <li key={t.slug} className="relative border-l border-ink-500 first:border-l-0">
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 overflow-hidden">
                <span data-bar={i} className="block size-full origin-left scale-x-0 bg-amber" />
              </span>
              <button
                type="button"
                aria-pressed={i === scene}
                onClick={() => hero.current?.choose(i)}
                className={`block w-full cursor-pointer px-3 pt-5 pb-1 text-left text-sm leading-5 font-semibold transition-colors xl:px-5 xl:text-[0.9375rem] ${i === scene ? 'text-white' : 'text-mist hover:text-white'}`}
              >
                {t.name}
              </button>
              <Link
                href={t.href}
                tabIndex={i === scene ? 0 : -1}
                aria-hidden={i !== scene}
                className={`mb-4 inline-block px-3 py-1 text-sm leading-5 font-medium whitespace-nowrap text-amber underline-offset-4 transition-opacity duration-300 hover:underline xl:px-5 ${i === scene ? '' : 'pointer-events-none opacity-0'}`}
              >
                See more <span className="sr-only">about {t.name}</span>
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
        {pause && <div className="grid w-18 place-items-center border-l border-ink-500 xl:w-24">{pause}</div>}
      </div>

      {/* Phones and tablets: short progress lines and the current scene's name */}
      <div className="on-dark bg-ink px-5 pt-1 pb-4 text-white lg:hidden">
        <ul className="flex gap-1.5">
          {tabs.map((t, i) => (
            <li key={t.slug} className="flex-1">
              <button
                type="button"
                aria-pressed={i === scene}
                aria-label={t.name}
                onClick={() => hero.current?.choose(i)}
                className="block h-9 w-full cursor-pointer"
              >
                <span aria-hidden className="block h-0.5 overflow-hidden bg-ink-500">
                  <span data-bar={i} className="block size-full origin-left scale-x-0 bg-amber" />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-5">
          <Link href={tabs[scene].href} className="py-1.5 text-lg leading-7 font-semibold">
            {tabs[scene].name}{' '}
            <span aria-hidden className="text-amber">
              →
            </span>
          </Link>
          {pause}
        </div>
        <div className="mt-2 flex min-h-11 items-center border-t border-ink-500 pt-2">{controls}</div>
      </div>
    </div>
  )
}
