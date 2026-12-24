'use client'

import { animate, inView } from 'motion'
import { useEffect, useId, useRef } from 'react'
import { onDwell } from '@/lib/dwell'
import type { ImageName } from '@/lib/images'
import { prefersStill } from '@/lib/motion'
import { Photo } from './Photo'

type Side = { name: ImageName; alt: string }

type Props = {
  before: Side
  after: Side
  ratio: string
  sizes?: string
  /** Near the top of its page, so its photos load straight away */ first?: boolean
}

/** Before and after slider. A real range input sits on top, so it works by mouse, touch and keyboard. */
export function Compare({ before, after, ratio, sizes, first }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const loading = first ? ({ loading: 'eager', fetchPriority: 'high' } as const) : {}
  const set = (value: number | string) => box.current?.style.setProperty('--x', `${value}%`)

  useEffect(() => {
    const el = box.current
    const range = input.current
    if (!el || !range || prefersStill()) return
    let hint: ReturnType<typeof animate> | undefined
    const sweep = () => {
      hint?.stop()
      hint = animate(Number(range.value), [82, 18, 50], {
        duration: 2.4,
        delay: 0.3,
        ease: 'easeInOut',
        onUpdate: (v: number) => {
          if (document.activeElement === range) return
          el.style.setProperty('--x', `${v}%`)
          range.value = String(v)
        },
      })
    }
    // A sweep when it is first seen, to show that it moves, and another for anyone who stays
    const stop = inView(el, sweep, { amount: 0.5 })
    const leave = onDwell(el, (time) => time || sweep())
    const cancel = () => hint?.stop()
    range.addEventListener('pointerdown', cancel)
    return () => {
      stop()
      leave()
      cancel()
      range.removeEventListener('pointerdown', cancel)
    }
  }, [])

  return (
    <div className="compare" ref={box} style={{ aspectRatio: ratio }} data-cursor="Drag">
      <Photo name={after.name} alt={after.alt} sizes={sizes} className="after" {...loading} />
      <div className="clip">
        <Photo name={before.name} alt={before.alt} sizes={sizes} {...loading} />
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
