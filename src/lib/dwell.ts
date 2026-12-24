/** How long a visitor stays on a section before its effect starts. */
const WAIT = 5000

type Play = (time: number) => void

/** A section can have more than one effect: the shared one and one of its own. */
const watched = new Map<Element, { plays: Set<Play>; times: number }>()
const inView = new Set<Element>()
let hovered: Element[] = []
let sight: IntersectionObserver | undefined
let events: AbortController | undefined
let timer: ReturnType<typeof setTimeout> | undefined
let pressed = false

/** Nothing moves by itself while someone is typing, holding something, selecting text or looking at a pop-up. */
const busy = () =>
  pressed ||
  document.hidden ||
  document.documentElement.classList.contains('intro-on') ||
  !getSelection()?.isCollapsed ||
  !!document.querySelector('dialog[open], :is(input:not([type="range"]), textarea, select):focus')

const here = () => new Set([...inView, ...hovered])

function restart() {
  clearTimeout(timer)
  if (inView.size || hovered.length) timer = setTimeout(fire, WAIT)
}

function fire() {
  if (!busy()) {
    here().forEach((el) => {
      const entry = watched.get(el)
      if (!entry) return
      const time = entry.times++
      entry.plays.forEach((play) => play(time))
    })
  }
  restart()
}

/** The count starts again for a section that has been left. */
function forget(el: Element) {
  const entry = watched.get(el)
  if (entry && !here().has(el)) entry.times = 0
}

function begin() {
  // A section counts as "on screen" when it crosses the middle of the window
  sight = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inView.add(target)
        else inView.delete(target)
        forget(target)
      }
      restart()
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  events = new AbortController()
  const on = { signal: events.signal, passive: true }
  addEventListener('scroll', restart, on)
  addEventListener('pointerdown', () => ((pressed = true), restart()), on)
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => (pressed = false), on)
  document.addEventListener(
    'pointerover',
    (e) => {
      if (e.pointerType !== 'mouse') return
      const now = [...watched.keys()].filter((el) => el.contains(e.target as Node))
      if (now.length === hovered.length && now.every((el) => hovered.includes(el))) return
      const before = hovered
      hovered = now
      before.forEach(forget)
      restart()
    },
    on,
  )
}

/**
 * Runs `play` once the visitor has stayed on `el` for five seconds, with the page still and either `el` in the middle of
 * the window or the mouse over it. It runs again every five seconds while they stay; `time` counts from 0.
 */
export function onDwell(el: Element, play: Play) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (!watched.size) begin()
  const entry = watched.get(el) ?? { plays: new Set<Play>(), times: 0 }
  entry.plays.add(play)
  watched.set(el, entry)
  sight!.observe(el)
  return () => {
    entry.plays.delete(play)
    if (entry.plays.size) return
    sight?.unobserve(el)
    watched.delete(el)
    inView.delete(el)
    hovered = hovered.filter((other) => other !== el)
    if (watched.size) return
    sight?.disconnect()
    events?.abort()
    clearTimeout(timer)
    pressed = false
  }
}
