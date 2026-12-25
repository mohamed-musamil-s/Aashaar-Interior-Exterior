'use client'

import { animate, stagger } from 'animejs'

import { useEffect, useRef } from 'react'
import { useLifted } from './use-enter'
import { useStill } from './use-still'

/**
 * Heading text whose words rise out of a mask, one after another.
 * `paint` is a phrase inside `text` that is then painted blue, word by word, like a brush stroke.
 * Reduced motion: plain text, already painted.
 */
export function RiseText({
  text,
  paint,
  delay = 0,
  onLoad = false,
}: {
  text: string
  paint?: string
  delay?: number
  onLoad?: boolean
}) {
  const root = useRef<HTMLSpanElement>(null)
  const still = useStill()
  const waiting = !useLifted() && onLoad
  const from = paint ? text.indexOf(paint) : -1
  // Words keep their place in the text, so we know which ones are painted.
  const words = [...text.matchAll(/\S+/g)].map((m) => ({
    word: m[0],
    painted: from >= 0 && m.index >= from && m.index < from + paint!.length,
  }))

  useEffect(() => {
    const el = root.current
    if (!el || still || waiting) return
    const running: { cancel: () => unknown }[] = []
    const play = () => {
      running.push(
        animate(el.querySelectorAll('[data-word]'), {
          translateY: ['110%', '0%'],
          duration: 900,
          ease: 'outExpo',
          delay: stagger(55, { start: delay }),
        }),
      )
      const strokes = el.querySelectorAll('[data-paint]')
      if (strokes.length)
        running.push(
          animate(strokes, {
            '--paint': ['-20%', '100%'],
            duration: 520,
            ease: 'inOutSine',
            delay: stagger(300, { start: delay + 1150 }),
          }),
        )
    }
    if (onLoad) {
      play()
      return () => running.forEach((a) => a.cancel())
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        play()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      running.forEach((a) => a.cancel())
    }
  }, [still, waiting, delay, onLoad, text])

  if (still)
    return (
      <span ref={root}>
        {words.map(({ word, painted }, i) => (
          <span key={i} className={painted ? 'text-blue' : undefined}>
            {word}{' '}
          </span>
        ))}
      </span>
    )
  return (
    <span ref={root} className="block">
      {words.map(({ word, painted }, i) => (
        <span key={i}>
          {/* The mask is a little taller than the line, so letters like g and y are not cut */}
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
            <span
              data-word
              data-paint={painted ? '' : undefined}
              className={`inline-block ${painted ? 'paint-stroke' : ''}`}
              style={{ transform: 'translateY(110%)' }}
            >
              {word}
            </span>
          </span>{' '}
        </span>
      ))}
    </span>
  )
}
