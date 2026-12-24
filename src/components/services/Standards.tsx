'use client'

import { useEffect, useRef, useState } from 'react'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { SmartLink } from '@/components/ui/SmartLink'
import { standards } from '@/content/services'
import { onDwell } from '@/lib/dwell'

/** Three cards. A coat of navy paint runs down whichever one is being read. */
export function Standards() {
  const section = useRef<HTMLElement>(null)
  const [now, setNow] = useState(1)

  useEffect(() => onDwell(section.current!, () => setNow((i) => (i + 1) % standards.length)), [])

  return (
    <section className="s-standards" ref={section}>
      <div className="wrap">
        <div className="two">
          <div>
            <SectionTag n={7}>Our Standards</SectionTag>
            <RiseHeading before="The care behind" strong="every finish" />
          </div>
          <p data-rise>Good paint is only part of the job. This is what goes in before it, and who puts it on.</p>
        </div>
        <ul data-scene>
          {standards.map(({ t, d, link, href, icon }, i) => (
            <li key={t} data-now={i === now || undefined} onPointerEnter={() => setNow(i)} onFocus={() => setNow(i)}>
              <svg className="drips" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0H400V18Q392 40 380 18 366 6 350 22 338 58 324 22 300 4 276 14 262 34 248 14 220 2 190 18 176 52 160 18 130 4 100 12 84 38 70 12 46 2 26 16 14 30 0 10Z" />
              </svg>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon} />
              </svg>
              <h3>{t}</h3>
              <p>{d}</p>
              <SmartLink href={href}>{link}</SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
