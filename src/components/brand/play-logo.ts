import { prefersStill } from '@/lib/motion'

/** Anime.js is fetched only for this. Calling it early makes the first hover instant. */
export const loadPlayer = () => import('animejs')

/**
 * Paints each A, shoots the arrow up and raises the letters.
 * `wave` is the hover: the arrow shoots off, comes back, and the letters ripple. Neither ever hides the logo for good.
 */
export async function playLogo(svg: SVGSVGElement, only?: 'wave') {
  if (prefersStill() || svg.dataset.play) return
  svg.dataset.play = 'soon'
  try {
    const { createTimeline, stagger } = await loadPlayer()
    const [arrow, first, second] = ['arrow', 'a1', 'a2'].map((name) => svg.querySelector(`[data-draw=${name}]`)!)
    const letters = svg.querySelectorAll('[data-letter]')
    svg.dataset.play = only ?? 'paint' // layout.css puts the masks on while this is set
    svg.dataset.painted = ''
    const timeline = createTimeline({ playbackRate: only ? 1 : 1.3, defaults: { ease: 'inOutCubic' } })
    if (only) {
      timeline
        .add(arrow, { strokeDashoffset: [0, -1], duration: 340, ease: 'inQuad' }, 0)
        .add(letters, { translateY: [0, -16, 0], duration: 460, ease: 'inOutSine', delay: stagger(45) }, 60)
        .add(arrow, { strokeDashoffset: [1, 0], duration: 700, ease: 'outQuart' }, 340)
    } else {
      timeline
        .add(first, { strokeDashoffset: [1, 0], duration: 850 }, 0)
        .add(second, { strokeDashoffset: [1, 0], duration: 800 }, 330)
        .add(arrow, { strokeDashoffset: [1, 0], duration: 800, ease: 'outQuart' }, 900)
        .add(letters, { translateY: [96, 0], duration: 760, ease: 'outExpo', delay: stagger(55) }, 760)
    }
    await timeline
  } finally {
    delete svg.dataset.play
  }
}
