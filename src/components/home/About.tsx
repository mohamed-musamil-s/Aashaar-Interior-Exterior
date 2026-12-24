'use client'

import { scroll } from 'motion'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { aboutStory, wallColours } from '@/content/home'
import { yearsOfExperience } from '@/content/site'
import { images } from '@/lib/images'
import { prefersStill } from '@/lib/motion'
import type { RoomScene } from './room-scene'

const stats = [
  ['200+', 'Projects'],
  ['180+', 'Clients'],
  [String(yearsOfExperience), 'Years of experience'],
]
/** Must match the media query in scenes.css that pins the stage. */
const PINNED = '(prefers-reduced-motion: no-preference) and (min-width: 641px) and (min-height: 600px)'
/** Where each chapter begins, as a share of the scroll. */
const STARTS = [0, 0.38, 0.8]

/** The company's story, told by a 3D room that is painted and furnished as the page scrolls. */
export function About() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLOListElement>(null)
  const scene = useRef<RoomScene | null>(null)
  const place = useRef(0)
  const chosen = useRef<string>(wallColours[0].value)
  const [chapter, setChapter] = useState(0)
  const [wall, setWall] = useState<string>(wallColours[0].value)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = section.current!
    const still = prefersStill()
    const pinned = matchMedia(PINNED).matches
    const move = (value: number) => {
      place.current = value
      el.style.setProperty('--p', value.toFixed(4))
      setChapter(STARTS.findLastIndex((start) => value >= start))
      scene.current?.progress(value)
    }
    let stop = () => {}
    if (still) place.current = 1
    else if (pinned) stop = scroll(move, { target: el, offset: ['start start', 'end end'] })
    // Otherwise the chapters scroll past the room, which keeps up with them
    else stop = scroll(move, { target: story.current!, offset: ['start 62%', 'end 92%'] })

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
            doorBefore: images['door-before'].src,
            doorAfter: images['door-after'].src,
            frames: [images['salon'].src, images['wardrobe'].src, images['hero-interior'].src],
          }
          const room = await createRoom(stage.current!, photos, chosen.current)
          if (cancelled) return room.destroy()
          scene.current = room
          room.progress(place.current)
          setReady(true)
        } catch {}
      },
      { rootMargin: '900px' },
    )
    near.observe(el)
    return () => {
      cancelled = true
      stop()
      near.disconnect()
      scene.current?.destroy()
      scene.current = null
    }
  }, [])

  const paintWall = (value: string) => {
    if (value === chosen.current) return
    chosen.current = value
    setWall(value)
    scene.current?.colour(value)
  }

  return (
    <section className="about paper" id="about" ref={section}>
      <div className="a-stage">
        <div className="wrap a-in">
          <div className="a-copy">
            <SectionTag n={2}>About Us</SectionTag>
            <RiseHeading before="Painting first, and now" strong="complete interiors" />
            <ol className="a-story" ref={story}>
              {aboutStory.map(({ when, text }, i) => (
                <li key={when} data-on={i === chapter || undefined}>
                  <b>{when}</b>
                  <p>{text}</p>
                  {i === aboutStory.length - 1 && (
                    <>
                      <dl>
                        {stats.map(([value, label]) => (
                          <div key={label}>
                            <dd>{value}</dd>
                            <dt>{label}</dt>
                          </div>
                        ))}
                      </dl>
                      <ButtonLink href="/works">See Our Works</ButtonLink>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <div className="a-room" data-ready={ready || undefined}>
            <div className="a-canvas" ref={stage} data-cursor="Turn">
              <Photo
                name="room-shelves"
                alt="Pink wall with wooden box shelves, plants and hanging lamps"
                sizes="(max-width: 1000px) 100vw, 60vw"
              />
            </div>
            <div className="a-tools" role="group" aria-label="Wall colour">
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
        <div className="a-line" aria-hidden="true" />
      </div>
    </section>
  )
}
