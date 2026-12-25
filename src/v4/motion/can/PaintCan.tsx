'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { publicFile } from '@/lib/public-file'
import { Pic } from '../../ui/Pic'
import type { CanScene } from './scene'
import { createLoop, prepare } from '../loop'
import { useStill } from '../use-still'

/** Loads the 3D can of paint when the contact section is near, and draws it only while it is on screen. */
export function PaintCan({
  answers,
  closed,
  className = '',
  children,
}: {
  answers: number
  closed: boolean
  className?: string
  /** Shown over the can, not over the fallback photo */ children?: ReactNode
}) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<CanScene>(null)
  const state = useRef({ answers, closed })
  const redraw = useRef<() => void>(() => {})
  const still = useStill()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    state.current = { answers, closed }
    scene.current?.setAnswers(answers)
    scene.current?.setClosed(closed)
    redraw.current()
  }, [answers, closed])

  useEffect(() => {
    const box = host.current
    if (!box) return
    let gone = false
    let shown = false
    const touch = window.matchMedia('(pointer: coarse)').matches
    const loop = createLoop(box, (gap) => (!still && scene.current?.render(gap)) || false)
    redraw.current = () => {
      if (still) scene.current?.render(0, true)
      else loop.wake()
    }
    const size = () => {
      if (!box.clientWidth || !box.clientHeight || !scene.current) return
      scene.current.resize(box.clientWidth, box.clientHeight)
      scene.current.render(still ? 0 : 16, still)
      loop.wake()
    }
    const load = async () => {
      try {
        const { createCanScene } = await import('./scene')
        if (gone) return
        const made = await createCanScene(box, {
          light: touch,
          logo: publicFile('/brand/aashaar_new.png'),
          onLogo: () => redraw.current(),
        })
        await made.ready()
        if (gone) return made.dispose()
        made.setAnswers(state.current.answers)
        made.setClosed(state.current.closed)
        if (shown || still) made.begin()
        scene.current = made
        size()
      } catch {
        if (!gone) setFailed(true)
      }
    }
    const cancelWait = prepare(box, () => void load())
    // The first pour waits until most of the can can be seen
    const enough = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        shown = true
        scene.current?.begin()
        loop.wake()
        enough.disconnect()
      },
      { threshold: 0.4 },
    )
    const resize = new ResizeObserver(size)
    enough.observe(box)
    resize.observe(box)
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      scene.current?.setPointer((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2)
      loop.wake()
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      gone = true
      cancelWait()
      loop.stop()
      enough.disconnect()
      resize.disconnect()
      window.removeEventListener('pointermove', move)
      scene.current?.dispose()
      scene.current = null
    }
  }, [still])

  return (
    <div ref={host} aria-hidden className={`overflow-hidden ${className}`}>
      {failed && <Pic name="painter" alt="" sizes="60vw" />}
      {!failed && children}
    </div>
  )
}
