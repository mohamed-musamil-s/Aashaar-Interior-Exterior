'use client'

import { animate, inView } from 'motion'
import { useEffect, useId, useRef } from 'react'
import type { ImageName } from '@/lib/images'
import { prefersStill } from '@/lib/motion'
import { Photo } from './Photo'

type Side = { name: ImageName; alt: string }

/** Before and after slider. A real range input sits on top, so it works by mouse, touch and keyboard. */
export function Compare({ before, after, ratio, sizes }: { before: Side; after: Side; ratio: string; sizes?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const set = (value: number | string) => box.current?.style.setProperty('--x', `${value}%`)

  useEffect(() => {
    const el = box.current
    const range = input.current
    if (!el || !range || prefersStill()) return
    let hint: ReturnType<typeof animate> | undefined
    // A small sweep the first time it is seen, to show that it moves
    const stop = inView(
      el,
      () => {
        hint = animate(50, [82, 28, 50], {
          duration: 2,
          delay: 0.3,
          ease: 'easeInOut',
          onUpdate: (v: number) => {
            if (document.activeElement === range) return
            el.style.setProperty('--x', `${v}%`)
            range.value = String(v)
          },
        })
      },
      { amount: 0.5 },
    )
    const cancel = () => hint?.stop()
    range.addEventListener('pointerdown', cancel)
    return () => {
      stop()
      cancel()
      range.removeEventListener('pointerdown', cancel)
    }
  }, [])

  return (
    <div className="compare" ref={box} style={{ aspectRatio: ratio }} data-cursor="Drag">
      <Photo name={after.name} alt={after.alt} sizes={sizes} className="after" />
      <div className="clip">
        <Photo name={before.name} alt={before.alt} sizes={sizes} />
      </div>
      <span className="lab l">Before</span>
      <span className="lab r">After</span>
      <i className="line" />
      <label className="sr" htmlFor={id}>
        Compare before and after
      </label>
      <input ref={input} id={id} type="range" min="0" max="100" defaultValue="50" onInput={(e) => set(e.currentTarget.value)} />
    </div>
  )
}
