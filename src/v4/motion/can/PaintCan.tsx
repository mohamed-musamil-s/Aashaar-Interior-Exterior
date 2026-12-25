'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { publicFile } from '@/lib/public-file'
import { Pic } from '../../ui/Pic'
import type { CanScene } from './scene'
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
    let loading = false
    let near = false
    let shown = false
    let raf = 0
    const touch = window.matchMedia('(pointer: coarse)').matches
    const frame = (t: number) => {
      raf = near && !still ? requestAnimationFrame(frame) : 0
      scene.current?.render(t)
    }
    const start = () => {
      if (near && !raf && !still && scene.current) raf = requestAnimationFrame(frame)
    }
    redraw.current = () => {
      if (still) scene.current?.render(0, true)
    }
    const size = () => {
      if (!box.clientWidth || !box.clientHeight) return
      scene.current?.resize(box.clientWidth, box.clientHeight)
      redraw.current()
    }
    const load = async () => {
      if (loading) return
      loading = true
      try {
        const { createCanScene } = await import('./scene')
        if (gone) return
        const made = createCanScene(box, {
          light: touch,
          logo: publicFile('/brand/aashaar_new.png'),
          onLogo: () => redraw.current(),
        })
        made.setAnswers(state.current.answers)
        made.setClosed(state.current.closed)
        if (shown || still) made.begin()
        scene.current = made
        size()
        start()
      } catch {
        if (!gone) setFailed(true)
      }
    }
    const ahead = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: '900px 0px' })
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting
      start()
    })
    // The first pour waits until most of the can can be seen
    const enough = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        shown = true
        scene.current?.begin()
        enough.disconnect()
      },
      { threshold: 0.4 },
    )
    const resize = new ResizeObserver(size)
    ahead.observe(box)
    seen.observe(box)
    enough.observe(box)
    resize.observe(box)
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse')
        scene.current?.setPointer((e.clientX / window.innerWidth - 0.5) * 2, (e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      gone = true
      near = false
      cancelAnimationFrame(raf)
      ahead.disconnect()
      seen.disconnect()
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
