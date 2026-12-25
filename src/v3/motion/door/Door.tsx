'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { photoUrl } from '@/lib/images'
import { Pic } from '../../ui/Pic'
import type { DoorScene } from './scene'
import { useStill } from '../use-still'

/** Loads the 3D door when the contact section is near, and draws it only while it is on screen. */
export function Door({
  answers,
  open,
  className = '',
  children,
}: {
  answers: number
  open: boolean
  className?: string
  /** Shown over the door, not over the fallback photo */ children?: ReactNode
}) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<DoorScene>(null)
  const state = useRef({ answers, open })
  const redraw = useRef<() => void>(() => {})
  const still = useStill()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    state.current = { answers, open }
    scene.current?.setAnswers(answers)
    scene.current?.setOpen(open)
    redraw.current()
  }, [answers, open])

  useEffect(() => {
    const box = host.current
    if (!box) return
    let gone = false
    let loading = false
    let near = false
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
        const { createDoorScene } = await import('./scene')
        if (gone) return
        const made = createDoorScene(box, { light: touch, photo: photoUrl('interior', 800), onPhoto: () => redraw.current() })
        made.setAnswers(state.current.answers)
        made.setOpen(state.current.open)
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
    const resize = new ResizeObserver(size)
    ahead.observe(box)
    seen.observe(box)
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
      resize.disconnect()
      window.removeEventListener('pointermove', move)
      scene.current?.dispose()
      scene.current = null
    }
  }, [still])

  return (
    <div ref={host} aria-hidden className={`overflow-hidden ${className}`}>
      {failed && <Pic name="door-after" alt="" sizes="60vw" />}
      {!failed && children}
    </div>
  )
}
