'use client'

import { inView } from 'motion'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { why } from '@/content/home'
import { onDwell } from '@/lib/dwell'

/** How many strips each scene needs: masking tape for Security, columns of paint for Efficiency. */
const STRIPS: Record<string, number> = { Security: 4, Efficiency: 5 }

/** Three painted boards. Opening one plays the work behind that strength: masked up, polished, or painted by a team. */
export function WhyUs() {
  const [open, setOpen] = useState(0)
  const [seen, setSeen] = useState(false)
  const boards = useRef<HTMLDivElement>(null)
  const touched = useRef(false)

  useEffect(() => {
    const el = boards.current!
    const stop = inView(el, () => setSeen(true), { amount: 0.3 })
    // Staying here plays the scene again. After 15 seconds the next board opens, until the visitor takes over.
    const leave = onDwell(el, (time) => {
      const wide = matchMedia('(min-width: 1001px)').matches // when stacked, opening one would move the page
      if (wide && time % 3 === 2 && !touched.current) return setOpen((now) => (now + 1) % why.length)
      if (time % 3) return
      for (const move of el.querySelector('[data-open] .board-pic')!.getAnimations({ subtree: true })) {
        move.currentTime = 0
        move.play()
      }
    })
    const take = () => (touched.current = true)
    el.addEventListener('pointerdown', take)
    el.addEventListener('keydown', take)
    return () => {
      stop()
      leave()
      el.removeEventListener('pointerdown', take)
      el.removeEventListener('keydown', take)
    }
  }, [])

  const pick = (i: number, button: HTMLElement) => {
    setOpen(i)
    // Stacked boards: closing the one above moves this one up, so keep its title in sight
    setTimeout(() => button.scrollIntoView({ block: 'nearest' }), 650)
  }

  return (
    <section className="why ink">
      <div className="wrap">
        <SectionTag n={4}>Why Choose Us</SectionTag>
        <RiseHeading before="Three things we" strong="never skip" />
        <div className="boards" ref={boards} data-scene data-seen={seen || undefined}>
          {why.map((reason, i) => (
            <article key={reason.t} className={`board ${reason.t.toLowerCase()}`} data-open={i === open || undefined}>
              <h3>
                <button aria-expanded={i === open} aria-controls={`why-${i}`} onClick={(e) => pick(i, e.currentTarget)}>
                  <small>{twoDigits(i + 1)}</small>
                  <span>{reason.t}</span>
                  <i />
                </button>
              </h3>
              <div className="board-in" id={`why-${i}`}>
                <div className="board-fit">
                  <div className="board-pic">
                    {reason.before && <Photo name={reason.before} alt="" sizes="(max-width: 1000px) 100vw, 45vw" />}
                    <Photo className="top" name={reason.img} alt={reason.alt} sizes="(max-width: 1000px) 120vw, 60vw" />
                    {Array.from({ length: STRIPS[reason.t] ?? 0 }, (_, n) => (
                      <i key={n} style={{ '--n': n } as CSSProperties} />
                    ))}
                  </div>
                  <div className="board-text">
                    <p>{reason.lead}</p>
                    {reason.points.map(([title, text], n) => (
                      <details key={title} name={`why-${i}`} open={n === 0}>
                        <summary>
                          <span>{title}</span>
                          <i />
                        </summary>
                        <p>{text}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
