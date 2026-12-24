'use client'

import { animate, inView, scroll, type AnimationOptions, type DOMKeyframesDefinition } from 'motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { EASE, hasMouse, prefersStill } from '@/lib/motion'

/**
 * Runs a page's scroll motion. Sections stay server-rendered and only mark what should move:
 *
 *   data-lines     heading words rise (RiseHeading)    data-wipe      photo is wiped open
 *   data-parallax  photo drifts while scrolling        data-count     number counts up
 *   data-tilt      card tilts towards the mouse
 *
 * The entrance at the top of each page (title, paint strokes, data-in) is plain CSS in styles/motion.css.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const page = ref.current!
    const all = <T extends Element = HTMLElement>(selector: string) => [...page.querySelectorAll<T>(selector)]
    if (prefersStill()) {
      all('[data-wipe],[data-lines]').forEach((el) => el.classList.add('done'))
      return
    }

    const undo: (() => void)[] = []
    const track = (controls: ReturnType<typeof animate>) => {
      undo.push(() => controls.stop())
      return controls
    }
    const run = (target: Element | Element[], to: DOMKeyframesDefinition, options: AnimationOptions) =>
      track(animate(target, to, options))

    for (const heading of all('[data-lines]')) {
      undo.push(
        inView(
          heading,
          () => {
            const words = [...heading.querySelectorAll<HTMLElement>('.wd>span')]
            words.forEach((word) => (word.style.transform = 'translateY(115%)'))
            heading.classList.add('done')
            run(words, { y: ['115%', '0%'] }, { duration: 0.95, ease: EASE, delay: (i: number) => i * 0.045 })
          },
          { amount: 0.4 },
        ),
      )
    }

    // A fully clipped photo never counts as on screen, so its parent is watched instead
    for (const parent of new Set(all('[data-wipe]').map((el) => el.parentElement!))) {
      undo.push(
        inView(
          parent,
          () => {
            if (!parent.isConnected) return // the visitor has just left this page
            parent.querySelectorAll<HTMLElement>(':scope > [data-wipe]').forEach((el, i) => {
              const round = getComputedStyle(el).borderRadius
              const open = { clipPath: [`inset(0 100% 0 0 round ${round})`, `inset(0 0% 0 0 round ${round})`] }
              run(el, open, { duration: 1.15, delay: i * 0.12, ease: EASE }).then(() => {
                el.classList.add('done')
                el.style.clipPath = ''
              })
            })
          },
          { margin: '0px 0px -12% 0px' },
        ),
      )
    }

    for (const el of all('[data-parallax]')) {
      el.style.scale = '1.14'
      const drift = animate(el, { y: ['-6%', '6%'] }, { ease: 'linear' })
      undo.push(scroll(drift, { target: el.parentElement!, offset: ['start end', 'end start'] }))
    }

    for (const el of all('[data-count]')) {
      const [, end, tail] = el.textContent.match(/(\d+)(.*)/)!
      undo.push(
        inView(
          el,
          () =>
            void track(
              animate(0, Number(end), {
                duration: 1.4,
                ease: EASE,
                onUpdate: (v: number) => (el.textContent = Math.round(v) + tail),
              }),
            ),
          { amount: 1 },
        ),
        () => (el.textContent = end + tail),
      )
    }

    if (hasMouse()) {
      const tilt = (x: number, y: number) => `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`
      for (const el of all('[data-tilt]')) {
        const move = (e: PointerEvent) => {
          const box = el.getBoundingClientRect()
          const x = (e.clientX - box.left) / box.width - 0.5
          const y = (e.clientY - box.top) / box.height - 0.5
          animate(el, { transform: tilt(x * 9, -y * 7) }, { duration: 0.5, ease: 'easeOut' })
        }
        const leave = () => void animate(el, { transform: tilt(0, 0) }, { duration: 0.9, ease: EASE })
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        undo.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        })
      }
    }
    return () => undo.forEach((stop) => stop())
  }, [])

  return (
    <main id="main" ref={ref}>
      {children}
    </main>
  )
}
