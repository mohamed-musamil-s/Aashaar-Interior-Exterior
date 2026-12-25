import { whenIdle } from '@/lib/when-idle'

/**
 * Draws only while there is something to draw. `draw` gets the time since the last frame and says whether anything still
 * moves; if not, the loop sleeps until the page scrolls or `wake` is called. It never runs while `el` is off the screen.
 * `least` is the shortest time between two frames, for movement that gains nothing from a 120 Hz screen.
 */
export function createLoop(el: Element, draw: (gap: number) => boolean, least = 0) {
  let raf = 0
  let last = 0
  let seen = false
  const frame = (time: number) => {
    raf = 0
    const gap = last ? time - last : 1000 / 60
    if (gap < least) raf = requestAnimationFrame(frame)
    else {
      last = time
      if (draw(gap)) raf ||= requestAnimationFrame(frame)
      else last = 0
    }
  }
  const wake = () => {
    if (seen && !raf) raf = requestAnimationFrame(frame)
  }
  const sleep = () => {
    cancelAnimationFrame(raf)
    raf = last = 0
  }
  const io = new IntersectionObserver((entries) => {
    seen = entries[entries.length - 1].isIntersecting
    if (seen) wake()
    else sleep()
  })
  io.observe(el)
  addEventListener('scroll', wake, { passive: true })
  return {
    wake,
    stop() {
      seen = false
      sleep()
      io.disconnect()
      removeEventListener('scroll', wake)
    },
  }
}

/** Lets the page draw and answer between two pieces of heavy work. */
export const breathe = () => new Promise<void>((done) => setTimeout(done))

/**
 * Runs heavy work, such as building a 3D scene, once: ahead of time, in a moment when the page is not being scrolled, or
 * at the latest when `el` is about to appear. Returns a way to cancel it.
 */
export function prepare(el: Element, work: () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined
  let cancelIdle = () => {}
  const wait = () => {
    clearTimeout(timer)
    cancelIdle()
    timer = setTimeout(() => (cancelIdle = whenIdle(go)), 200)
  }
  const ahead = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      ahead.disconnect()
      addEventListener('scroll', wait, { passive: true })
      wait()
    },
    { rootMargin: '500% 0px' },
  )
  const now = new IntersectionObserver(([e]) => e.isIntersecting && go(), { rootMargin: '10% 0px' })
  const cancel = () => {
    clearTimeout(timer)
    cancelIdle()
    ahead.disconnect()
    now.disconnect()
    removeEventListener('scroll', wait)
  }
  const go = () => {
    cancel()
    work()
  }
  // The section, because what is inside one that is not being drawn cannot be seen coming
  const section = el.closest('section') ?? el
  ahead.observe(section)
  now.observe(section)
  return cancel
}
