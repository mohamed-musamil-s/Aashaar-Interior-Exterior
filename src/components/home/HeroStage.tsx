'use client'

import { animate } from 'motion'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { heroSlides, testimonials } from '@/content/home'
import { EASE, prefersStill } from '@/lib/motion'
import { whenIdle } from '@/lib/when-idle'
import type { RollerPaint } from './roller-paint'

const SLIDE_MS = 5200

export function HeroStage() {
  const [current, setCurrent] = useState(0)
  const [allPhotos, setAllPhotos] = useState(false)
  const [paused, setPaused] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const dots = useRef<(HTMLButtonElement | null)[]>([])
  // Read by the frame loop, which must not restart on every render
  const live = useRef({ current: 0, busy: false, elapsed: 0, paused: false, painter: null as RollerPaint | null })

  const show = useCallback(async (index: number) => {
    const state = live.current
    const next = (index + heroSlides.length) % heroSlides.length
    if (state.busy || next === state.current) return
    const previous = state.current
    state.busy = true
    state.current = next
    state.elapsed = 0
    dots.current.forEach((dot) => dot?.style.setProperty('--p', '0'))
    setAllPhotos(true)
    setCurrent(next)
    if (label.current && !prefersStill()) animate(label.current, { opacity: [0, 1], y: [10, 0] }, { duration: 0.5, ease: EASE })
    await state.painter?.roll(previous, next)
    state.busy = false
  }, [])

  const pause = useCallback((value: boolean) => {
    live.current.paused = value
    setPaused(value)
  }, [])

  // Slide timer: runs only while the hero is on screen
  useEffect(() => {
    const state = live.current
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      const step = Math.min(now - last, 100)
      last = now
      if (!state.paused && !state.busy && !document.documentElement.classList.contains('intro-on')) {
        state.elapsed += step
        dots.current[state.current]?.style.setProperty('--p', String(Math.min(1, state.elapsed / SLIDE_MS)))
        if (state.elapsed > SLIDE_MS) show(state.current + 1)
      }
      frame = requestAnimationFrame(tick)
    }
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    })
    // Reduced motion: the slides wait for the visitor
    const still = prefersStill() ? setTimeout(() => pause(true)) : undefined
    watcher.observe(stage.current!)
    return () => {
      clearTimeout(still)
      watcher.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [pause, show])

  // The first photo has the connection to itself. The others follow once the page has loaded.
  useEffect(() => whenIdle(() => setAllPhotos(true)), [])

  // Three.js is fetched after the page is usable. Without WebGL the photos simply cross-fade.
  useEffect(() => {
    if (!allPhotos || prefersStill()) return
    const state = live.current
    let cancelled = false
    const load = async () => {
      const photos = [...stage.current!.querySelectorAll('img')]
      await Promise.all(photos.map((photo) => photo.decode()))
      const { createRollerPaint } = await import('./roller-paint')
      if (cancelled) return
      const painter = await createRollerPaint(stage.current!, photos)
      if (cancelled) return painter.destroy()
      state.painter = painter
      if (state.current) await painter.roll(0, state.current)
    }
    const start = setTimeout(() => load().catch(() => {}), 600)
    return () => {
      cancelled = true
      clearTimeout(start)
      state.painter?.destroy()
      state.painter = null
      state.busy = false
    }
  }, [allPhotos])

  const slide = heroSlides[current]
  return (
    <div className="hero-pic">
      <div className="stage" ref={stage} data-cursor="Next" onClick={() => show(current + 1)}>
        {heroSlides.slice(0, allPhotos ? undefined : 1).map((s, i) => (
          <Photo
            key={s.img}
            name={s.img}
            alt={s.alt}
            className={i === current ? 'on' : ''}
            sizes="(max-width: 640px) 100vw, 40vw"
            {...(i === 0 ? { preload: true, fetchPriority: 'high' } : { loading: 'eager', fetchPriority: 'low' })}
          />
        ))}
      </div>
      <div className="trust">
        <strong>180+ clients</strong>
        <div>
          <ul aria-hidden="true">
            {testimonials.slice(0, 4).map(([, name], i) => (
              <li key={i}>{name[0]}</li>
            ))}
          </ul>
          <span>Happy customers and clients</span>
        </div>
      </div>
      <Link className="hero-label" href={slide.href}>
        <span ref={label}>{slide.label}</span>
        <i>
          <Icon name="arrow" />
        </i>
      </Link>
      <div className="hero-nav">
        {heroSlides.map((s, i) => (
          <button
            key={s.img}
            ref={(el) => void (dots.current[i] = el)}
            aria-label={`Show ${s.label}`}
            aria-current={i === current || undefined}
            onClick={() => show(i)}
          >
            <i />
          </button>
        ))}
        <button className="pause" aria-label={paused ? 'Play slides' : 'Pause slides'} onClick={() => pause(!paused)}>
          <Icon name={paused ? 'play' : 'pause'} />
        </button>
      </div>
    </div>
  )
}
