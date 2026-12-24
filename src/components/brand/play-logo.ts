import { createTimeline, stagger } from 'animejs'
import { prefersStill } from '@/lib/motion'

/** Paints each A, shoots the arrow up and raises the letters. `arrow` replays only the arrow, used on hover. */
export async function playLogo(svg: SVGSVGElement, only?: 'arrow') {
  if (prefersStill() || svg.classList.contains('drawing')) return
  const [first, second, arrow] = svg.querySelectorAll<SVGPathElement>('[data-draw]')
  const letters = svg.querySelectorAll<SVGGElement>('[data-letter]')
  svg.classList.add('drawing')
  const timeline = createTimeline({ defaults: { ease: 'inOutCubic' } })
  if (only === 'arrow') {
    timeline
      .add(arrow, { strokeDashoffset: [0, -1], duration: 380, ease: 'inQuad' })
      .add(arrow, { strokeDashoffset: [1, 0], duration: 720, ease: 'outQuart' })
  } else {
    timeline
      .add(first, { strokeDashoffset: [1, 0], duration: 850 }, 0)
      .add(second, { strokeDashoffset: [1, 0], duration: 800 }, 330)
      .add(arrow, { strokeDashoffset: [1, 0], duration: 800, ease: 'outQuart' }, 900)
      .add(letters, { translateY: [96, 0], duration: 760, ease: 'outExpo', delay: stagger(55) }, 760)
  }
  await timeline
  svg.classList.remove('drawing') // the untouched original takes over
}
