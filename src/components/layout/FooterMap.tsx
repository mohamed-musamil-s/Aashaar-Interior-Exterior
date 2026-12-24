'use client'

import { useEffect, useRef } from 'react'
import { site } from '@/content/site'

/** Google's map runs a lot of code of its own, so it starts only when the footer is in view and scrolling has stopped. */
export function FooterMap() {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const map = frame.current!
    let rest: ReturnType<typeof setTimeout> | undefined
    const wait = () => {
      clearTimeout(rest)
      rest = setTimeout(() => {
        stop()
        map.src = site.mapEmbed
      }, 350)
    }
    const watcher = new IntersectionObserver(([entry]) => {
      removeEventListener('scroll', wait)
      clearTimeout(rest)
      if (!entry.isIntersecting) return
      addEventListener('scroll', wait, { passive: true })
      wait()
    })
    const stop = () => {
      watcher.disconnect()
      removeEventListener('scroll', wait)
      clearTimeout(rest)
    }
    watcher.observe(map)
    return stop
  }, [])

  return (
    <iframe
      ref={frame}
      title="Google map of Sukrawarpet, Coimbatore"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}
