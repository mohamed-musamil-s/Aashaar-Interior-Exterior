'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect } from 'react'
import { whenIdle } from '@/lib/when-idle'

/**
 * Lets the browser skip the drawing of sections that are far off the screen, the largest cost while scrolling (`data-rest`
 * in v4.css). It starts once the page has loaded and every section has been laid out, because the browser then remembers
 * their real heights: the scrollbar and links to a section stay exact. A new page or window width is measured again.
 */
export function RestOffscreen() {
  const path = usePathname()
  useLayoutEffect(() => {
    const { body } = document
    let width = innerWidth
    let timer: ReturnType<typeof setTimeout> | undefined
    const rest = () => void (body.dataset.rest = '')
    const cancel = whenIdle(rest)
    const measure = () => {
      if (innerWidth === width) return // a phone's address bar only changes the height
      width = innerWidth
      delete body.dataset.rest
      clearTimeout(timer)
      timer = setTimeout(rest, 400)
    }
    addEventListener('resize', measure)
    return () => {
      cancel()
      clearTimeout(timer)
      removeEventListener('resize', measure)
      delete body.dataset.rest
    }
  }, [path])
  return null
}
