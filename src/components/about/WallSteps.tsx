'use client'

import { inView } from 'motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { wallSteps } from '@/content/about'
import { onDwell } from '@/lib/dwell'
import { prefersStill } from '@/lib/motion'
import { whenIdle } from '@/lib/when-idle'
import type { WallJob } from './wall/job'

const LAST = wallSteps.length - 1
type State = 'waiting' | 'playing' | 'paused' | 'done'

/** A damaged wall that is repaired and painted in 3D, by itself or one step at a time. */
export function WallSteps() {
  const stage = useRef<HTMLDivElement>(null)
  const job = useRef<WallJob | null>(null)
  const chosen = useRef(false)
  const running = useRef(false)
  const [step, setStep] = useState(LAST) // finished for anyone without script or motion
  const [state, setState] = useState<State>('waiting')

  const run = useCallback((from: number, to: number) => {
    chosen.current = from === to
    running.current = true
    setStep(from)
    setState('playing')
    job.current?.play(from, to)
  }, [])

  useEffect(() => {
    const el = stage.current!
    const still = prefersStill()
    let cancelled = false
    let stop = () => {}
    // Three.js and the scene load as the section comes near. Without WebGL the picture of the finished wall stays.
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        try {
          const { createJob } = await import('./wall/job')
          if (cancelled) return
          const made = await createJob(el, {
            step: setStep,
            done: () => {
              running.current = false
              setState('done')
            },
          })
          if (cancelled) return made.destroy()
          job.current = made
          el.dataset.ready = ''
          if (still) return
          setState('done')
          stop = inView(el, () => void (chosen.current || running.current || run(-1, LAST)), { amount: 0.5 })
        } catch {}
      },
      { rootMargin: '3000px' }, // early, so that building it never interrupts someone scrolling
    )
    const cancelWait = whenIdle(() => near.observe(el))
    // It starts again for someone who stays, but not while it runs or while they are looking at a step
    const leave = onDwell(el, () => {
      if (job.current && !chosen.current && !running.current) run(-1, LAST)
    })
    return () => {
      cancelled = true
      cancelWait()
      near.disconnect()
      stop()
      leave()
      job.current?.destroy()
      job.current = null
    }
  }, [run])

  const pick = (i: number) => {
    if (prefersStill() || !job.current) {
      setStep(i)
      job.current?.show(i)
    } else run(i, i)
  }
  const control = () => {
    if (state === 'done') return run(-1, LAST)
    if (state === 'playing') job.current?.pause()
    else job.current?.resume()
    setState(state === 'playing' ? 'paused' : 'playing')
  }

  return (
    <section className="au-wall" id="how-we-work">
      <div className="wrap">
        <div className="au-wall-head">
          <div>
            <SectionTag n={4}>How We Work</SectionTag>
            <RiseHeading before="Seven steps to" strong="one good wall" />
          </div>
          <p data-rise>
            The same applies to exterior walls, with a water wash if needed. Wood finishes have their own process, depending on
            the type of wood.
          </p>
        </div>
        <div className="au-wall-in">
          <div className="au-scene" data-step={step} data-scene>
            <div ref={stage}>
              <Photo name="wall-done" alt="" sizes="(max-width: 1000px) 100vw, 60vw" />
            </div>
            {state !== 'waiting' && (
              <button onClick={control}>
                <Icon name={({ playing: 'pause', paused: 'play', done: 'again' } as const)[state]} />
                {{ playing: 'Pause', paused: 'Continue', done: 'Watch again' }[state]}
              </button>
            )}
          </div>
          <ol className="au-steps">
            {wallSteps.map(([title, text], i) => (
              <li key={title}>
                <button aria-pressed={i === step} data-past={i < step || undefined} onClick={() => pick(i)}>
                  <b>{i + 1}</b>
                  <span>
                    <strong>{title}</strong>
                    {text}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
