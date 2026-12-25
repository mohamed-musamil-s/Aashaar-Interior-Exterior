'use client'

import { page } from '@/lib/routes'
import { animate, inView, scroll } from 'motion'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { aboutStory, yearCoats } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { EASE, EASE_CSS, prefersStill } from '@/lib/motion'

const stats = [
  ['200+', 'Projects'],
  ['180+', 'Clients'],
]

/** How much larger than usual everything is on this screen (see base.css). */
const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16

/** The route the roller takes: behind the first photo, down to the second, up to the third and off the page. */
function route(area: HTMLElement, photos: HTMLElement[]) {
  const box = area.getBoundingClientRect()
  const [a, b, c] = photos.map((photo) => {
    const { left, right, top, height } = photo.getBoundingClientRect()
    return { left: left - box.left, right: right - box.left, y: top - box.top + height / 2 }
  })
  // One column: straight down the side
  if (Math.abs(a.left - b.left) < 4) return `M${a.left / 2} 0V${box.height}`
  const [g1, g2] = [(a.right + b.left) / 2, (b.right + c.left) / 2]
  const r = Math.min((b.left - a.right) / 2, 60 * rem())
  const edge = (innerWidth - box.width) / 2 + 80
  return `M${-edge} ${a.y}H${g1 - r}Q${g1} ${a.y} ${g1} ${a.y + r}V${b.y - r}Q${g1} ${b.y} ${g1 + r} ${b.y}H${g2 - r}Q${g2} ${b.y} ${g2} ${b.y - r}V${c.y + r}Q${g2} ${c.y} ${g2 + r} ${c.y}H${box.width + edge}`
}

/** The years as a number painted in thick brush strokes, then the company's story along a line of fresh paint. */
export function About({ years: total }: { years: number }) {
  const digits = useRef<HTMLDivElement>(null)
  const years = useRef<HTMLSpanElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const line = useRef<SVGPathElement>(null)
  const wet = useRef<SVGPathElement>(null)
  const roller = useRef<SVGGElement>(null)
  const [seen, setSeen] = useState(false)

  // The number counts up while paint is brushed across it. Staying on it brings on the next coat.
  useEffect(() => {
    if (prefersStill()) return
    const box = digits.current!
    const number = years.current!
    let running: ReturnType<typeof animate> | undefined
    let coat = 0
    let layer = 1
    const count = () => {
      running?.stop()
      running = animate(1, total, {
        duration: 1.7,
        ease: EASE,
        onUpdate: (v: number) => (number.textContent = twoDigits(Math.round(v))),
      })
    }
    const fill = (img: Element | undefined) => {
      if (!(img instanceof HTMLElement)) return
      img.style.zIndex = String(++layer)
      img.style.visibility = 'visible'
      img.animate(
        [
          { clipPath: 'polygon(0 0, 0 0, -30% 100%, -30% 100%)', scale: '1.12' },
          { clipPath: 'polygon(0 0, 130% 0, 100% 100%, -30% 100%)', scale: '1' },
        ],
        { duration: 1700, easing: EASE_CSS },
      )
    }
    const stop = inView(
      box,
      () => {
        setSeen(true)
        box.dataset.on = ''
        fill(box.querySelectorAll('img')[0])
        count()
      },
      { amount: 0.4 },
    )
    const leave = onDwell(box, () => {
      const coats = box.querySelectorAll('img')
      coat = (coat + 1) % coats.length
      fill(coats[coat])
      count()
    })
    return () => {
      stop()
      leave()
      running?.stop()
      number.textContent = String(total)
    }
  }, [total])

  // The line is rolled on by scrolling, and each stop appears as the roller gets to it
  useEffect(() => {
    const el = area.current!
    const path = line.current!
    const coats = [path, wet.current!]
    const tool = roller.current!
    const stops = [...el.querySelectorAll<HTMLElement>('li')]
    const photos = stops.map((stop) => stop.querySelector<HTMLElement>('.ab-pic')!)
    const still = prefersStill()
    let length = 0
    let size = 1
    let arrivals: number[] = []
    let progress = still ? 1 : 0

    const draw = () => {
      if (!length) return
      const at = length * progress
      for (const coat of coats) coat.style.strokeDasharray = `${at} ${length + 9}`
      const [back, here, ahead] = [at - 1, at, at + 1].map((d) => path.getPointAtLength(d))
      const angle = (Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI
      tool.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle}) scale(${size})`)
      stops.forEach((stop, i) => progress >= arrivals[i] && (stop.dataset.on = ''))
    }
    const measure = () => {
      const d = route(el, photos)
      for (const coat of coats) coat.setAttribute('d', d)
      length = path.getTotalLength()
      size = rem()
      const box = el.getBoundingClientRect()
      arrivals = photos.map((photo) => {
        const { left, top, height } = photo.getBoundingClientRect()
        for (let share = 0; share < 1; share += 0.01) {
          const { x, y } = path.getPointAtLength(length * share)
          const [px, py] = [x + box.left, y + box.top]
          if (py >= top && (px >= left || path.getBBox().width < 1) && py <= top + height) return share
        }
        return 0.9
      })
      draw()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(el)
    const stop = still
      ? () => {}
      : scroll(
          (value: number) => {
            progress = value
            draw()
          },
          { target: el, offset: ['start 78%', 'end 72%'] },
        )
    return () => {
      resize.disconnect()
      stop()
    }
  }, [])

  return (
    <section className="about" id="about">
      <div className="wrap ab-top">
        <div className="ab-years">
          <div className="ab-digits" ref={digits} data-scene>
            {yearCoats.slice(0, seen ? undefined : 1).map((name) => (
              <Photo key={name} name={name} alt="" sizes="(max-width: 640px) 120vw, 50vw" />
            ))}
            <span ref={years}>{total}</span>
          </div>
          <p>Years of experience</p>
        </div>
        <div className="ab-head">
          <SectionTag n={2}>About Us</SectionTag>
          <RiseHeading before="Painting first, and now" strong="complete interiors" />
          <dl data-rise>
            {stats.map(([value, label]) => (
              <div key={label}>
                <dd data-count>{value}</dd>
                <dt>{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap">
        <div className="ab-story" ref={area}>
          <svg className="ab-line" aria-hidden="true">
            <path ref={line} />
            <path ref={wet} className="wet" />
            <g ref={roller}>
              <path d="M0-40V-50H34V0H52" />
              <rect x="50" y="-7" width="54" height="14" rx="7" />
              <rect className="drum" x="-13" y="-38" width="26" height="76" rx="7" />
            </g>
          </svg>
          <ol>
            {aboutStory.map(({ when, text, img, alt }, i) => (
              <li key={when}>
                <div className="ab-pic">
                  <Photo name={img} alt={alt} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 45vw, 32vw" />
                </div>
                <div className="ab-text">
                  <h3>{when}</h3>
                  {text.map((sentence) => (
                    <p key={sentence}>{sentence}</p>
                  ))}
                  {i === aboutStory.length - 1 && <ButtonLink href={page('/works')}>See Our Works</ButtonLink>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
