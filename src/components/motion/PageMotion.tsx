'use client'

import { animate, inView, scroll, type AnimationOptions, type DOMKeyframesDefinition } from 'motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { onDwell } from '@/lib/dwell'
import { EASE, EASE_CSS, hasMouse, prefersStill } from '@/lib/motion'

/**
 * Runs a page's scroll motion. Sections stay server-rendered and only mark what should move:
 *
 *   data-lines     heading words rise (RiseHeading)    data-wipe      photo is wiped open
 *   data-parallax  photo drifts while scrolling        data-count     number counts up
 *   data-tilt      card tilts towards the mouse         data-rise      block fades up into place
 *
 * Staying on any section for five seconds plays `replay`. Scenes with an effect of their own call onDwell themselves.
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
            run(
              words,
              { transform: ['translateY(115%)', 'translateY(0%)'] },
              { duration: 0.95, ease: EASE, delay: (i: number) => i * 0.045 },
            )
          },
          { amount: 0.4 },
        ),
      )
    }

    // Blocks that come into view together follow one another. The footer is outside this page but rises with it.
    const risers = new IntersectionObserver(
      (entries) => {
        let order = 0
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const passed = boundingClientRect.bottom < 0
          if (!isIntersecting && !passed) continue
          risers.unobserve(target)
          target.removeAttribute('data-rise') // a class could be lost when React redraws the block
          if (passed) continue
          const from = { opacity: 0, transform: 'translateY(32px)' }
          const delay = Math.min(order++, 6) * 70
          // The browser runs this by itself, so it stays smooth while other code is busy
          target.animate([from, { opacity: 1, transform: 'none' }], { duration: 850, delay, easing: EASE_CSS, fill: 'backwards' })
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    const blocks = [...document.querySelectorAll<HTMLElement>('[data-rise]')]
    blocks.forEach((el) => risers.observe(el))
    undo.push(() => risers.disconnect())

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
      const drift = animate(el, { transform: ['translateY(-6%)', 'translateY(6%)'] }, { ease: 'linear' })
      undo.push(scroll(drift, { target: el.parentElement!, offset: ['start end', 'end start'] }))
    }

    const counters = new Map<Element, () => void>()
    for (const el of all('[data-count]')) {
      const [, end, tail] = el.textContent.match(/(\d+)(.*)/)!
      const onUpdate = (v: number) => (el.textContent = Math.round(v) + tail)
      const count = () => void track(animate(0, Number(end), { duration: 1.4, ease: EASE, onUpdate }))
      counters.set(el, count)
      undo.push(inView(el, count, { amount: 1 }), () => (el.textContent = end + tail))
    }

    /** The section comes alive again: titles are repainted, blocks ripple, photos breathe and numbers recount. */
    const replay = (section: Element) => {
      const onScreen = (el: Element) => {
        const { top, bottom, width } = el.getBoundingClientRect()
        return width > 0 && bottom > 90 && top < innerHeight - 20
      }
      const own = <T extends Element = HTMLElement>(selector: string) =>
        [...section.querySelectorAll<T>(selector)].filter((el) => onScreen(el) && !el.closest('[data-scene]'))
      const wave = (els: Element[], lift: string, gap: number) =>
        els.forEach((el, i) =>
          el.animate([{ translate: '0 0' }, { translate: `0 ${lift}`, offset: 0.35 }, { translate: '0 0' }], {
            duration: 800,
            delay: Math.min(i, 12) * gap,
            easing: 'ease-in-out',
          }),
        )
      for (const title of own('.swash,.paint>span'))
        title.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], {
          duration: 1000,
          easing: EASE_CSS,
          pseudoElement: '::before',
        })
      for (const stroke of own('.stroke'))
        stroke.animate([{ maskSize: '0 100%' }, { maskSize: '100% 100%' }], { duration: 1200, easing: EASE_CSS })
      wave(own('.wd>span,.ln>span'), '-0.12em', 60)
      wave(
        blocks.filter((el) => section.contains(el) && onScreen(el) && !el.closest('[data-scene]')),
        '-0.75rem',
        80,
      )
      for (const photo of own<HTMLImageElement>('img')) {
        if (photo.matches('.stroke') || getComputedStyle(photo.parentElement!).overflow === 'visible') continue
        const size = parseFloat(getComputedStyle(photo).scale) || 1
        photo.animate([{ scale: size }, { scale: size * 1.08, offset: 0.5 }, { scale: size }], {
          duration: 3200,
          easing: 'ease-in-out',
        })
      }
      own('[data-count]').forEach((el) => counters.get(el)?.())
    }
    for (const section of [...all('section'), ...document.querySelectorAll('body > footer')])
      undo.push(onDwell(section, (time) => time || replay(section)))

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
