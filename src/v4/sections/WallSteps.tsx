'use client'

import { inView } from 'motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { WallJob } from '@/components/about/wall/job'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { wallSteps } from '@/content/about'
import { prefersStill } from '@/lib/motion'
import { whenIdle } from '@/lib/when-idle'
import { Heading } from '../ui/Heading'

const LAST = wallSteps.length - 1
type State = 'waiting' | 'playing' | 'paused' | 'done'

/** A damaged wall that is repaired and painted in 3D, by itself or one step at a time. */
export function WallSteps() {
  const stage = useRef<HTMLDivElement>(null)
  const job = useRef<WallJob | null>(null)
  const [step, setStep] = useState(LAST) // finished for anyone without script or motion
  const [state, setState] = useState<State>('waiting')

  const run = useCallback((from: number, to: number) => {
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
          const { createJob } = await import('@/components/about/wall/job')
          if (cancelled) return
          const made = await createJob(el, { step: setStep, done: () => setState('done') })
          if (cancelled) return made.destroy()
          job.current = made
          el.dataset.ready = ''
          if (still) return
          setState('done')
          stop = inView(el, () => run(-1, LAST), { amount: 0.5 }) // plays once, when it is first seen
        } catch {}
      },
      { rootMargin: '2500px' }, // early, so that building it never interrupts someone scrolling
    )
    const cancelWait = whenIdle(() => near.observe(el))
    return () => {
      cancelled = true
      cancelWait()
      near.disconnect()
      stop()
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
    <section id="how-we-work" aria-labelledby="wall-title" className="bg-paper py-14 sm:py-18 lg:py-24">
      <div className="wrap">
        <Heading
          id="wall-title"
          label="How we work"
          lead="The same applies to exterior walls, with a water wash if needed. Wood finishes have their own process, depending on the type of wood."
        >
          Seven steps to one good wall
        </Heading>
        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-12">
          <div className="under-header relative aspect-[1.3] overflow-hidden rounded-panel max-lg:sticky max-lg:top-(--nav-offset) max-lg:z-10 sm:aspect-[900/620] lg:aspect-auto lg:min-h-[34rem]">
            <div ref={stage} className="wall-stage absolute inset-0">
              <Photo name="wall-done" alt="" sizes="(max-width: 1024px) 100vw, 60vw" />
            </div>
            {state !== 'waiting' && (
              <button
                type="button"
                onClick={control}
                className="on-dark absolute top-4 left-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-btn bg-ink pr-5 pl-3.5 text-sm leading-5 font-semibold text-white transition-colors hover:bg-amber hover:text-ink [&>svg]:size-5"
              >
                <Icon name={({ playing: 'pause', paused: 'play', done: 'again' } as const)[state]} />
                {{ playing: 'Pause', paused: 'Continue', done: 'Watch again' }[state]}
              </button>
            )}
          </div>
          <ol className="grid border-t border-line">
            {wallSteps.map(([title, text], i) => (
              <li key={title} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={i === step}
                  onClick={() => pick(i)}
                  className={`group relative flex size-full cursor-pointer items-center gap-5 py-3 pr-2 pl-4 text-left transition-colors ${i === step ? 'bg-white' : 'hover:bg-white/60'}`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-1 origin-top bg-amber transition-transform duration-500 ease-soft ${i <= step ? '' : 'scale-y-0'}`}
                  />
                  <span aria-hidden className="numeral w-7 shrink-0 text-2xl! leading-8!">
                    {i + 1}
                  </span>
                  <span className="text-[0.9375rem] leading-6">
                    <span className="block text-lg leading-7 font-semibold text-ink">{title}</span>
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
