'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { SmartLink } from '@/components/ui/SmartLink'
import { range } from '@/content/about'
import { onDwell } from '@/lib/dwell'

function Picture({ item, sizes }: { item: (typeof range)[number]; sizes: string }) {
  if (item.img) return <Photo name={item.img} alt="" sizes={sizes} />
  if (item.art === 'court')
    return (
      <svg className="court" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice">
        <path d="M40-20V500M360-20V500M40 240H360M140 500V380H260V500M140-20V100H260V-20" />
        <circle cx="200" cy="240" r="58" />
        <path d="M140 380A60 60 0 0 1 260 380M140 100A60 60 0 0 0 260 100" />
      </svg>
    )
  return (
    <svg className="concrete" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice">
      <path d="M-20 90Q120 20 240 96T440 60M-20 210Q90 150 210 214T440 180M-20 330Q130 270 250 340T440 300M-20 440Q100 390 230 446T440 420" />
      <path d="M-20 150Q160 90 280 160T440 120M-20 390Q110 330 220 396T440 360" />
    </svg>
  )
}

/** Everything the company takes on. The row being pointed at is painted, and its picture is wiped in. */
export function Range() {
  const section = useRef<HTMLElement>(null)
  const [now, setNow] = useState(0)

  useEffect(
    () =>
      onDwell(section.current!, () => {
        if (!section.current!.querySelector('a:focus-visible')) setNow((i) => (i + 1) % range.length)
      }),
    [],
  )

  return (
    <section className="au-range ink" ref={section}>
      <div className="wrap">
        <SectionTag n={6}>What We Do</SectionTag>
        <RiseHeading before="One team for the" strong="whole job" />
        <div className="au-range-in">
          <ul>
            {range.map((item, i) => (
              <li key={item.t} data-now={i === now || undefined}>
                <SmartLink href={item.href} onPointerEnter={() => setNow(i)} onFocus={() => setNow(i)}>
                  <i aria-hidden="true">
                    <Picture item={item} sizes="128px" />
                  </i>
                  <span>{item.t}</span>
                  <Icon name="arrow" />
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className="au-frame" aria-hidden="true" data-scene>
            {range.map((item, i) => (
              <div key={item.t} data-now={i === now || undefined}>
                <Picture item={item} sizes="(max-width: 1000px) 1px, 45vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
