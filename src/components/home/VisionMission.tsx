'use client'

import { animate, inView } from 'motion'
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { story } from '@/content/home'
import { EASE, prefersStill } from '@/lib/motion'

const SCENE_MS = 4400
const scenes = story.flatMap((chapter, c) => chapter.scenes.map((scene) => ({ ...scene, chapter: c })))
const firstOf = (chapter: number) => scenes.findIndex((scene) => scene.chapter === chapter)

/** How each new photo enters its frame. */
const ENTRANCES = [
  ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'],
  ['circle(0% at 50% 100%)', 'circle(150% at 50% 100%)'],
  ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
  ['polygon(0 0, 0 0, -60% 100%, -60% 100%)', 'polygon(0 0, 160% 0, 100% 100%, -60% 100%)'],
]

/** Vision and Mission as a short film in two chapters. It plays by itself and can be tapped, swiped or paused. */
export function VisionMission() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const stage = useRef<HTMLDivElement>(null)
  const frames = useRef<(HTMLDivElement | null)[]>([])
  const bars = useRef<(HTMLElement | null)[]>([])
  const live = useRef({ current: 0, elapsed: 0, playing: true, layer: 1 })

  const show = useCallback((index: number) => {
    const state = live.current
    const next = (index + scenes.length) % scenes.length
    if (next === state.current) return
    const turned = scenes[next].chapter !== scenes[state.current].chapter
    const forward = index > state.current
    state.current = next
    state.elapsed = 0
    setCurrent(next)
    bars.current.forEach((bar, i) => bar?.style.setProperty('--p', i < next ? '1' : '0'))
    const frame = frames.current[next]!
    frame.style.zIndex = String(++state.layer) // the new photo is always laid over the last one
    if (prefersStill()) return
    animate(frame, { clipPath: ENTRANCES[next % ENTRANCES.length] }, { duration: 1.1, ease: EASE })
    animate(frame.firstElementChild!, { scale: [1.25, 1] }, { duration: 1.8, ease: EASE })
    // A new chapter swings in like a door
    if (turned) {
      const from = forward ? 24 : -24
      const swing = [`perspective(1600px) rotateY(${from}deg)`, 'perspective(1600px) rotateY(0deg)']
      stage.current!.style.transformOrigin = forward ? '100% 50%' : '0% 50%'
      animate(stage.current!, { transform: swing }, { duration: 1.2, ease: EASE }).then(() => {
        if (stage.current) stage.current.style.transform = ''
      })
    }
  }, [])

  const play = useCallback((value: boolean) => {
    live.current.playing = value
    setPlaying(value)
  }, [])

  // The film runs only while it is on screen
  useEffect(() => {
    const state = live.current
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      const step = Math.min(now - last, 100)
      last = now
      if (state.playing) {
        state.elapsed += step
        bars.current[state.current]?.style.setProperty('--p', String(Math.min(1, state.elapsed / SCENE_MS)))
        if (state.elapsed > SCENE_MS) show(state.current + 1)
      }
      frame = requestAnimationFrame(tick)
    }
    const still = prefersStill() ? setTimeout(() => play(false)) : undefined
    const stop = inView(
      stage.current!,
      () => {
        last = performance.now()
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
      },
      { amount: 0.45 },
    )
    return () => {
      clearTimeout(still)
      stop()
      cancelAnimationFrame(frame)
    }
  }, [play, show])

  // A swipe goes either way. A tap goes back on the left third and on everywhere else.
  const start = useRef<{ x: number; y: number } | null>(null)
  const release = (e: PointerEvent<HTMLDivElement>) => {
    const from = start.current
    start.current = null
    if (!from || (e.target as Element).closest('button')) return
    const dx = e.clientX - from.x
    if (Math.abs(e.clientY - from.y) > 40) return
    const box = e.currentTarget.getBoundingClientRect()
    if (Math.abs(dx) > 40) show(live.current.current + (dx < 0 ? 1 : -1))
    else if (Math.abs(dx) < 8) show(live.current.current + (e.clientX - box.left < box.width / 3 ? -1 : 1))
  }

  const chapter = scenes[current].chapter
  return (
    <section className="vm">
      <div className="wrap">
        <div className="vm-head">
          <div>
            <SectionTag n={3}>Vision and Mission</SectionTag>
            <RiseHeading before="What we" strong="work towards" />
          </div>
          <div className="vm-chapters" role="group" aria-label="Chapters">
            {story.map(({ title }, i) => (
              <button key={title} aria-pressed={i === chapter} onClick={() => show(firstOf(i))}>
                {title}
              </button>
            ))}
          </div>
        </div>
        <div
          className="film"
          ref={stage}
          data-chapter={chapter}
          data-cursor="Next"
          onPointerDown={(e) => (start.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={release}
        >
          {scenes.map((scene, i) => (
            <div
              key={scene.img}
              className="film-frame"
              data-frame={i}
              data-on={i === current || undefined}
              ref={(el) => void (frames.current[i] = el)}
            >
              <Photo name={scene.img} alt={scene.alt} sizes="(max-width: 640px) 130vw, 75vw" />
            </div>
          ))}
          {story.map(({ title, scenes: phrases }, c) => (
            <article key={title} className="film-text" data-on={c === chapter || undefined}>
              <h3>{title}</h3>
              <p>
                {phrases.map(({ text }, i) => (
                  <span key={text} data-on={firstOf(c) + i === current || undefined}>
                    {text}{' '}
                  </span>
                ))}
              </p>
            </article>
          ))}
          <div className="film-bar">
            <div className="film-marks" aria-hidden="true">
              {scenes.map((scene, i) => (
                <i
                  key={scene.img}
                  data-new={(i > 0 && scene.chapter !== scenes[i - 1].chapter) || undefined}
                  ref={(el) => void (bars.current[i] = el)}
                />
              ))}
            </div>
            <button aria-label="Previous scene" onClick={() => show(current - 1)}>
              <Icon name="left" />
            </button>
            <button aria-label={playing ? 'Pause the story' : 'Play the story'} onClick={() => play(!playing)}>
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <button aria-label="Next scene" onClick={() => show(current + 1)}>
              <Icon name="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
