'use client'

import { scroll } from 'motion'
import { useEffect, useRef, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { visionMission, wallColours } from '@/content/home'
import { onDwell } from '@/lib/dwell'
import { photoUrl } from '@/lib/images'
import { prefersStill } from '@/lib/motion'
import { whenIdle } from '@/lib/when-idle'
import type { RoomScene } from './room-scene'

/** Must match the media query in scenes.css that pins the stage. */
const PINNED = '(prefers-reduced-motion: no-preference) and (min-width: 641px) and (min-height: 600px)'
const phrases = visionMission.flatMap(({ phrases }, chapter) => phrases.map((text) => ({ text, chapter })))
const firstOf = (chapter: number) => phrases.findIndex((phrase) => phrase.chapter === chapter)
/** Where a phrase lights up, as a share of the scroll. The last one leaves time to look at the finished room. */
const startOf = (phrase: number) => (phrase / phrases.length) * 0.97

/** Vision, then Mission, phrase by phrase, while a bare 3D room is painted, furnished and lit by scrolling. */
export function VisionMission() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const scene = useRef<RoomScene | null>(null)
  const place = useRef(0)
  const chosen = useRef<string>(wallColours[0].value)
  const [phrase, setPhrase] = useState(0)
  const [wall, setWall] = useState<string>(wallColours[0].value)
  const [ready, setReady] = useState(false)

  const paintWall = (value: string) => {
    if (value === chosen.current) return
    chosen.current = value
    setWall(value)
    scene.current?.colour(value)
  }

  useEffect(() => {
    const el = section.current!
    const move = (value: number) => {
      place.current = value
      el.style.setProperty('--p', value.toFixed(4))
      setPhrase(phrases.findLastIndex((_, i) => value >= startOf(i)))
      scene.current?.progress(value)
    }
    let stop = () => {}
    const still = prefersStill() ? setTimeout(() => move(1)) : undefined
    if (still) place.current = 1
    else if (matchMedia(PINNED).matches) stop = scroll(move, { target: el, offset: ['start start', 'end end'] })
    // Otherwise the words scroll past the room, which keeps up with them
    else stop = scroll(move, { target: words.current!, offset: ['start 62%', 'end 88%'] })

    // Three.js and the room load as the section comes near. Without WebGL the photo stays.
    let cancelled = false
    const near = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        try {
          const { createRoom } = await import('./room-scene')
          if (cancelled) return
          const photos = {
            doorBefore: photoUrl('door-before', 800),
            doorAfter: photoUrl('door-after', 800),
            frames: [photoUrl('salon', 640), photoUrl('wardrobe', 640), photoUrl('hero-interior', 640)],
          }
          const room = await createRoom(stage.current!, photos, chosen.current)
          if (cancelled) return room.destroy()
          scene.current = room
          room.progress(place.current)
          setReady(true)
        } catch {}
      },
      { rootMargin: '2600px' }, // early, so that building it never interrupts someone scrolling through About Us
    )
    const cancelWait = whenIdle(() => near.observe(el)) // the top of the page always comes first
    // Staying here sends the roller round again in the next colour, once the walls have been painted
    const leave = onDwell(el, () => {
      if (!scene.current || place.current < 0.4) return
      const now = wallColours.findIndex(({ value }) => value === chosen.current)
      paintWall(wallColours[(now + 1) % wallColours.length].value)
    })
    return () => {
      cancelled = true
      cancelWait()
      clearTimeout(still)
      stop()
      leave()
      near.disconnect()
      scene.current?.destroy()
      scene.current = null
    }
  }, [])

  const goTo = (chapter: number) => {
    const el = section.current!
    const top = el.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + (el.offsetHeight - innerHeight) * (startOf(firstOf(chapter)) + 0.02) })
  }

  const chapter = phrases[phrase]?.chapter ?? 0
  return (
    <section className="vm paper" ref={section}>
      <div className="vm-stage">
        <div className="wrap vm-in">
          <div className="vm-copy">
            <SectionTag n={3}>Vision and Mission</SectionTag>
            <RiseHeading before="What we" strong="work towards" />
            <div className="vm-chapters" role="group" aria-label="Chapters">
              {visionMission.map(({ title }, i) => (
                <button key={title} aria-pressed={i === chapter} onClick={() => goTo(i)}>
                  {title}
                </button>
              ))}
            </div>
            <div className="vm-words" ref={words}>
              {visionMission.map(({ title, phrases: own }, c) => (
                <article key={title} data-on={c === chapter || undefined}>
                  <h3>{title}</h3>
                  <p>
                    {own.map((text, i) => (
                      <span key={text} data-lit={firstOf(c) + i <= phrase || undefined}>
                        {text}{' '}
                      </span>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div className="vm-room" data-ready={ready || undefined}>
            <div className="vm-canvas" ref={stage} data-cursor="Turn">
              <Photo
                name="room-shelves"
                alt="Pink wall with wooden box shelves, plants and hanging lamps"
                sizes="(max-width: 1200px) 100vw, 60vw"
              />
            </div>
            <div className="vm-tools" role="group" aria-label="Wall colour">
              <span>Paint the walls</span>
              {wallColours.map(({ name, value }) => (
                <button
                  key={value}
                  aria-label={name}
                  aria-pressed={value === wall}
                  style={{ background: value }}
                  onClick={() => paintWall(value)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="vm-line" aria-hidden="true" />
      </div>
    </section>
  )
}
