'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { follow } from '@/lib/motion'
import type { ServiceName } from '@/lib/routes'
import type { HouseScene } from '../motion/house/scene'
import { service } from '../services'
import { Pic } from '../ui/Pic'
import { useStill } from '../motion/use-still'

/**
 * Bare walls turn into a finished home in 3D while the visitor scrolls. Each stage is Aashaar's own work, with the
 * service's own description, so nothing extra is claimed. Captioned as an illustration, not a project.
 */
const STAGES: { title: string; names: ServiceName[] }[] = [
  { title: 'A dry roof', names: ['Water Proofing'] },
  { title: 'The woodwork', names: ['Carpenter Work'] },
  { title: 'The rooms', names: ['Interior Works', 'Wallpaper'] },
  { title: 'The polish', names: ['Wood Polishing'] },
  { title: 'The final coat', names: ['Painting Service'] },
]
/** The build starts while the section is still rising into view: this share of the screen before it pins. */
const LEAD = 0.45
const stages = STAGES.map((s) => ({ ...s, services: s.names.map(service) }))

function StageText({ stage }: { stage: (typeof stages)[number] }) {
  return (
    <>
      <p className="leading-[1.625rem] text-pretty text-mist">{stage.services.map((s) => s.text).join(' ')}</p>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {stage.services.map((s) => (
          <Link
            key={s.slug}
            href={s.href}
            className="py-1 text-sm leading-5 font-semibold text-amber underline decoration-amber/40 underline-offset-4 transition-colors hover:decoration-amber"
          >
            {s.name}
          </Link>
        ))}
      </p>
    </>
  )
}

export function BuildStory() {
  const still = useStill()
  const section = useRef<HTMLElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = section.current
    const box = host.current
    if (!el || !box) return
    let scene: HouseScene | null = null
    let gone = false
    let loading = false
    let near = false
    let raf = 0
    let now = -1
    let last = 0
    const phone = window.matchMedia('(width < 64rem)')
    const short = window.matchMedia('(height < 30rem) and (width >= 36rem)') // same as `short:` in v3.css
    const touch = window.matchMedia('(pointer: coarse)').matches

    const progress = () => {
      if (still) return 1
      const r = el.getBoundingClientRect()
      const lead = window.innerHeight * LEAD
      return Math.min(Math.max((lead - r.top) / (r.height - window.innerHeight + lead), 0), 1)
    }
    const size = () => {
      const { clientWidth: w, clientHeight: h } = box
      if (!scene || !w || !h) return
      // Room for the text: beside the house on desktop and on a phone held sideways, else under it.
      const beside = !still && (!phone.matches || short.matches)
      const textEnd = text.current ? text.current.getBoundingClientRect().right : 0
      scene.resize(w, h, beside ? textEnd : 0, beside ? 0.03 : still ? 0.02 : -0.06)
      if (still) scene.render(0)
    }
    const frame = (time: number) => {
      raf = near && !still ? requestAnimationFrame(frame) : 0
      const p = progress()
      // Ease towards the scroll position, so a mouse wheel does not make the build jump.
      const next = now < 0 ? p : now + (p - now) * follow(0.11, time - last)
      last = time
      const moved = Math.abs(next - now) > 0.00005
      now = moved ? next : now
      if (moved) {
        scene?.setProgress(now)
        setActive(Math.min(Math.floor(now * stages.length), stages.length - 1))
        bar.current?.style.setProperty('scale', `1 ${now}`)
      }
      // Touch devices only redraw while something changes, to spare the battery.
      if (scene && (moved || !touch || scene.busy())) scene.render(time)
    }
    const start = () => {
      if (!raf && !gone) raf = requestAnimationFrame(frame)
    }
    const load = async () => {
      if (loading) return
      loading = true
      try {
        const { createHouseScene } = await import('../motion/house/scene')
        if (gone) return
        scene = createHouseScene(box, { light: touch })
        size()
        now = -1
        if (still) {
          scene.setProgress(1)
          scene.render(0)
        } else start()
        box.style.opacity = '1'
      } catch {
        // No WebGL: the photo behind the canvas stays.
        setFailed(true)
      }
    }
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting
        if (!near) return
        void load()
        if (!still) start()
      },
      { rootMargin: '60% 0px' },
    )
    const ro = new ResizeObserver(() => {
      size()
      now = now < 0 ? now : now + 0.0002 // redraw once on touch devices
    })
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'mouse')
        scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    }
    io.observe(el)
    ro.observe(box)
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      gone = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      scene?.dispose()
    }
  }, [still])

  const goTo = (i: number) => {
    const el = section.current
    if (!el) return
    const lead = window.innerHeight * LEAD
    const top = el.getBoundingClientRect().top + window.scrollY - lead
    window.scrollTo({
      top: top + ((i + 0.8) / stages.length) * (el.offsetHeight - window.innerHeight + lead),
      behavior: 'smooth',
    })
  }

  const canvas = (
    <>
      {failed && <Pic name="interior" sizes="100vw" alt="" className="absolute inset-0 opacity-40" />}
      <div ref={host} aria-hidden className="absolute inset-0 opacity-0 transition-opacity duration-700" />
    </>
  )
  const note = <p className="text-[0.8125rem] leading-[1.125rem] text-mist">Illustration, not a real project.</p>
  const title = (
    <div className="flex flex-col items-start gap-4 short:flex-row short:items-center">
      <h2 id="build-title" className="text-h2 max-w-[22rem] text-balance text-white short:text-xl short:leading-7">
        From bare walls to finished home
      </h2>
    </div>
  )

  // Reduced motion: the finished home as a still picture, and every stage as plain text.
  if (still)
    return (
      <section ref={section} id="build" aria-labelledby="build-title" className="on-dark bg-ink text-white">
        <div className="relative h-[60svh] overflow-hidden">{canvas}</div>
        <div className="wrap pb-14 lg:pb-24">
          {title}
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((s) => (
              <li key={s.title}>
                <h3 className="mb-2 text-xl leading-7 font-semibold">{s.title}</h3>
                <StageText stage={s} />
              </li>
            ))}
          </ol>
          <div className="mt-8">{note}</div>
        </div>
      </section>
    )

  return (
    <section
      ref={section}
      id="build"
      aria-labelledby="build-title"
      className="on-dark relative h-[480svh] bg-ink text-white lg:h-[560svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {canvas}
        {/* Keeps the text readable over the scene */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink from-55% to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[max(46%,calc(50vw-5rem))] lg:bg-linear-to-r short:inset-y-0 short:right-auto short:h-auto short:w-3/5 short:bg-linear-to-r"
        />

        <div className="wrap pointer-events-none relative flex h-full flex-col pt-20 pb-6 short:pt-6 short:pb-3 lg:justify-center lg:gap-[min(3rem,5vh)] lg:pt-24 lg:pb-16 lg:[@media(height<44rem)]:pt-16 lg:[@media(height<44rem)]:pb-8 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          {title}

          <div ref={text} className="mt-auto short:max-w-[45%] lg:mt-0 lg:flex lg:max-w-[25rem] lg:gap-7">
            {/* Phones and tablets: five short lines, one per stage */}
            <div aria-hidden className="mb-3 flex gap-1.5 lg:hidden">
              {stages.map((s, i) => (
                <span
                  key={s.title}
                  className={`h-0.5 flex-1 transition-colors duration-500 ${i <= active ? 'bg-amber' : 'bg-ink-500'}`}
                />
              ))}
            </div>
            {/* Progress line: beside the list on desktop */}
            <div aria-hidden className="hidden w-0.5 shrink-0 bg-ink-500 lg:block">
              <span ref={bar} className="block size-full origin-top scale-y-0 bg-amber" />
            </div>
            <ol className="grid max-lg:min-h-48 short:min-h-0! lg:block">
              {stages.map((s, i) => {
                const open = i === active
                return (
                  <li
                    key={s.title}
                    className={`col-start-1 row-start-1 transition-opacity duration-500 ease-soft lg:opacity-100 ${open ? 'opacity-100' : 'pointer-events-none opacity-0 lg:pointer-events-auto'}`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={open ? 'step' : undefined}
                        tabIndex={0}
                        className={`flex items-baseline gap-4 py-2 text-left font-semibold transition-colors duration-300 ${
                          open ? 'text-[1.625rem] leading-8 text-white' : 'text-lg leading-7 text-mist/70 hover:text-white'
                        }`}
                      >
                        <span aria-hidden className="w-7 text-base text-amber">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {s.title}
                      </button>
                    </h3>
                    <div
                      inert={!open}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-soft lg:pl-11 ${open ? 'grid-rows-[1fr] opacity-100' : 'opacity-0 lg:grid-rows-[0fr]'}`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-1 pb-4">
                          <StageText stage={s} />
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="flex items-center justify-between gap-6 lg:absolute lg:inset-x-16 lg:bottom-8 lg:justify-end">
            {note}
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('about')?.scrollIntoView({ block: 'start' })
              }}
              className="shrink-0 py-2 text-sm leading-5 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              Skip
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
