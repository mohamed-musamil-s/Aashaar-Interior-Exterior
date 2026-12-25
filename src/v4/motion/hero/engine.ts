import { animate, createTimeline, stagger, svg } from 'animejs'
import { follow } from '@/lib/motion'
import { createRain } from './rain'
import { COLOURS, INTERIOR, PAPERS, PAINTING, SCENES, SWEEP, WALLPAPER, WATER, WOOD, type Look } from './scenes'

const DROPS = 9 // strips of wallpaper across the walls
const HORIZON = 0.44 // where the floor starts in the terrace photo
const clamp = (v: number, from = 0, to = 1) => Math.min(Math.max(v, from), to)

type Running = { cancel: () => unknown }
export type Hero = ReturnType<typeof createHero>

/**
 * Moves the hero. HeroStage.tsx lays out the parts, marked with data attributes; everything here writes to their styles.
 * `still` is for visitors who asked for less movement: every change is shown at once.
 */
export function createHero(
  page: HTMLElement,
  still: boolean,
  tell: { scene: (i: number) => void; paused: (on: boolean) => void; colour: (i: number) => void; paper: (i: number) => void },
) {
  const frame = page.querySelector<HTMLElement>('[data-frame]')!
  const one = <T extends HTMLElement>(name: string) => frame.querySelector<T>(`[data-${name}]`)!
  const all = (name: string) => [...page.querySelectorAll<HTMLElement>(`[data-${name}]`)]
  const section = page.closest('section')!
  const [rooms, sweeps, papers, rolls, bars] = [all('room'), all('sweep'), all('paper'), all('roll'), all('bar')]
  const [coat, wet] = all('coat') // the visitor's own colour, and the one being painted over it
  const [floor0, terrace, slab] = [one('floor'), one('terrace'), one('slab')]
  const [plan, edge, lens, ring] = [one('plan'), one('edge'), one('lens'), one('ring')]
  const [raw, shine, outline] = [one('raw'), one('shine'), page.querySelector<HTMLElement>('[data-outline]')!]
  const rain = createRain(one<HTMLCanvasElement>('rain'))
  const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches

  const look: Look = { ...SCENES[INTERIOR].look, plan: still ? 0 : 1 }
  // Brush edges, 0 to 1: one for each colour, and a last one that wipes the walls white again
  const brush: Record<string, number> = { c0: 0, c1: 0, c2: 0, c3: 0 }
  const hung: Record<string, number> = { p0: 0, p1: 0, p2: 0 } // how far each wallpaper has been unrolled
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, lens: 0, on: 0, px: 0, py: 0 }
  const running = new Set<Running>()
  let current = INTERIOR
  let spent = 0
  let paused = false
  let frozen = false // the Pause button also stops the rain; picking a scene does not
  let last = 0
  let raf = 0
  let visible = true
  let [top, wide, tall] = [0, 0, 0] // where the frame is on the page, and its size
  let touched = [55, 45]

  /** The lower edge of a wallpaper: each strip hangs a little further than the next. */
  const hang = (value: number) => Array.from({ length: DROPS }, (_, i) => clamp(value * 2 - (i / (DROPS - 1)) * 1))
  const newest = () => papers.reduce((a, p, i) => (Number(p.style.zIndex) > Number(papers[a].style.zIndex) ? i : a), 0)

  /** Writes a style only when it has changed, so the browser has nothing to do while the picture stands still */
  const written = new Map<HTMLElement, Record<string, string>>()
  const put = (el: HTMLElement, name: string, value: string) => {
    let known = written.get(el)
    if (!known) written.set(el, (known = {}))
    if (known[name] === value) return
    known[name] = value
    el.style.setProperty(name, value)
  }

  const apply = (gap: number) => {
    // 0 until the photo nears the top of the screen, 1 once it has scrolled away
    const scrolled = clamp((Math.min(top, 120) - top + scrollY) / Math.max(tall, 1))
    const x = -mouse.x * 9 - look.zoom * wide * 0.1
    const y = -mouse.y * 5 + scrolled * 40 - look.zoom * tall * 0.1
    const move = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(1 + look.zoom * 0.34 + scrolled * 0.03).toFixed(4)})`
    rooms.forEach((r) => put(r, 'transform', move))
    put(outline, 'transform', `translate3d(${(mouse.x * 8).toFixed(2)}px,${(mouse.y * 6 - scrolled * 60).toFixed(2)}px,0)`)
    // The whole frame leans a little towards the mouse
    if (!touch)
      put(
        frame,
        'transform',
        `perspective(1500px) rotateY(${(mouse.x * 2.2).toFixed(2)}deg) rotateX(${(-mouse.y * 1.4).toFixed(2)}deg)`,
      )

    // The room sinks and the terrace above it comes into view, with the slab between them
    put(floor0, 'transform', `translate3d(0,${(look.rise * 108).toFixed(2)}%,0)`)
    put(slab, 'transform', `translate3d(0,${(look.rise * 1350).toFixed(1)}%,0)`)
    put(terrace, 'transform', `translate3d(0,${((look.rise - 1) * 108).toFixed(2)}%,0)`)
    put(terrace, 'visibility', look.rise > 0.001 ? 'visible' : 'hidden')
    put(slab, 'visibility', look.rise > 0.001 ? 'visible' : 'hidden')
    if (look.rise > 0.001) rain.draw(look.rain, HORIZON, gap)

    put(plan, 'visibility', look.plan > 0.001 ? 'visible' : 'hidden')
    put(plan, 'clip-path', `inset(0 0 ${((1 - look.plan) * 100).toFixed(2)}% 0)`)
    put(edge, 'opacity', look.plan > 0.002 && look.plan < 0.998 ? '1' : '0')
    put(edge, 'top', `${look.plan * 100}%`)

    put(raw, 'opacity', look.raw.toFixed(3))
    put(raw, 'visibility', look.raw > 0.001 && look.polish < 0.999 ? 'visible' : 'hidden')
    const wiped = look.polish * 130
    put(raw, 'clip-path', `polygon(${wiped}% 0%,100% 0%,100% 100%,${wiped - 28}% 100%)`)
    // Light runs over the wood just behind the polish
    put(shine, 'opacity', (look.raw * Math.sin(clamp(look.polish) * Math.PI)).toFixed(3))
    put(shine, '--at', `${(wiped - 22).toFixed(2)}%`)

    sweeps.forEach((s, i) => {
      // Each colour shows between its own brush edge and the next one's
      const [a, b] = [brush[`c${i + 1}`] * 125, brush[`c${i}`] * 125]
      put(s, 'visibility', b > a ? 'visible' : 'hidden')
      put(s, 'clip-path', `polygon(${a}% 0%,${b}% 0%,${b - 22}% 100%,${a - 22}% 100%)`)
    })
    const front = newest()
    papers.forEach((p, i) => {
      const ends = hang(hung[`p${i}`])
      put(p, 'visibility', ends[0] > 0 ? 'visible' : 'hidden')
      const points = ends.flatMap((end, n) =>
        [n, n + 1].map((side) => `${((side / DROPS) * 100).toFixed(2)}% ${(end * 82).toFixed(2)}%`),
      )
      put(p, 'clip-path', `polygon(0% 0%,${points.join(',')},100% 0%)`)
      if (i === front)
        rolls.forEach((roll, n) => {
          put(roll, 'visibility', ends[n] > 0.01 && ends[n] < 0.99 ? 'visible' : 'hidden')
          put(roll, 'top', `${(ends[n] * 82).toFixed(2)}%`)
        })
    })

    const looking = mouse.lens > 1 && look.plan < 0.5 ? 'visible' : 'hidden'
    put(lens, 'visibility', looking)
    put(ring, 'visibility', looking)
    if (looking === 'hidden') return
    put(ring, 'width', `${(mouse.lens * 2).toFixed(1)}px`)
    put(ring, 'height', `${(mouse.lens * 2).toFixed(1)}px`)
    put(ring, 'transform', `translate3d(${(mouse.px - mouse.lens).toFixed(1)}px,${(mouse.py - mouse.lens).toFixed(1)}px,0)`)
    put(lens, '--r', `${mouse.lens.toFixed(1)}px`)
    put(lens, '--x', `${mouse.px.toFixed(1)}px`)
    put(lens, '--y', `${mouse.py.toFixed(1)}px`)
  }

  const run = <T extends Running>(a: T) => (running.add(a), a)
  const stop = () => {
    running.forEach((a) => a.cancel())
    running.clear()
  }
  const pause = (on: boolean) => {
    paused = on
    tell.paused(on)
  }
  const fill = (share: number) =>
    bars.forEach((b) => put(b, 'scale', `${Number(b.dataset.bar) === current ? share.toFixed(2) : 0} 1`))
  /** The visitor has taken over: stop the cycle and whatever is still moving. */
  const hold = () => {
    pause(true)
    stop()
    fill(1)
  }
  const drawLines = (delay: number) =>
    run(
      animate(svg.createDrawable(plan.querySelectorAll('[data-line]')), {
        draw: ['0 0', '0 1'],
        duration: 900,
        ease: 'inOutQuad',
        delay: stagger(28, { start: delay }),
      }),
    )
  /** Changes part of the look, at once for visitors who asked for less movement. */
  const change = (to: Partial<Look>, duration = 350) => {
    if (!still) return void run(animate(look, { ...to, duration, ease: 'outQuad' }))
    Object.assign(look, to)
    apply(0)
  }

  // ---- Paint
  const clean = () => Object.assign(brush, { c0: 0, c1: 0, c2: 0, c3: 0 })
  const stripCoat = () => {
    tell.colour(0)
    section.style.removeProperty('--headline')
    for (const layer of [coat, wet]) layer.style.visibility = 'hidden'
  }
  const paint = (i: number, at = [55, 45]) => {
    hold()
    touched = at
    const colour = COLOURS[i]
    tell.colour(i)
    section.style.setProperty('--headline', colour.text)
    // A coat that was still spreading counts as finished, and so does the automatic brush
    const under =
      wet.style.visibility === 'visible' ? wet.style.background : SWEEP[[2, 1, 0].find((k) => brush[`c${k}`] > 0.5) ?? -1]
    if (under) {
      coat.style.background = under
      coat.style.visibility = 'visible'
    }
    coat.style.setProperty('--cut', '0%')
    clean()
    const done = () => {
      coat.style.background = colour.wall || '#fff'
      coat.style.visibility = colour.wall ? 'visible' : 'hidden'
      coat.style.setProperty('--cut', '0%')
      wet.style.visibility = 'hidden'
    }
    if (still) {
      done()
      return apply(0)
    }
    // It spreads from where the wall was touched. White shows the bare wall, so the old coat is cut away with the same circle.
    const [x, y] = touched
    const spread = { r: 0 }
    wet.style.background = colour.wall || '#fff'
    wet.style.visibility = 'visible'
    coat.style.setProperty('--cx', `${x}%`)
    coat.style.setProperty('--cy', `${y}%`)
    run(
      animate(spread, {
        r: 130,
        duration: 1300,
        ease: 'inOutQuart',
        onUpdate: () => {
          wet.style.clipPath = `circle(${spread.r}% at ${x}% ${y}%)`
          coat.style.setProperty('--cut', `${spread.r}%`)
        },
        onComplete: done,
      }),
    )
  }

  // ---- Wallpaper
  let layer = 1
  const paper = (i: number, delay = 0) => {
    tell.paper(i)
    papers[i].style.zIndex = String(++layer)
    papers[i].style.backgroundImage ||= papers[i].dataset.paper!
    const others = Object.fromEntries(PAPERS.flatMap((_, k) => (k === i ? [] : [[`p${k}`, 0]])))
    hung[`p${i}`] = still ? 1 : 0
    if (still) return void Object.assign(hung, others)
    run(
      animate(hung, {
        [`p${i}`]: [0, 1],
        duration: 2400,
        delay,
        ease: 'inOutSine',
        onComplete: () => void Object.assign(hung, others),
      }),
    )
  }
  const bare = () => {
    if (still) Object.assign(hung, { p0: 0, p1: 0, p2: 0 })
    else run(animate(hung, { p0: 0, p1: 0, p2: 0, duration: 900, ease: 'inOutSine' }))
  }

  // ---- Scenes
  const go = (i: number, first = false) => {
    current = i
    spent = 0
    tell.scene(i)
    const to = SCENES[i].look
    if (i !== PAINTING) stripCoat()
    if (still) {
      Object.assign(look, to)
      clean()
      bare()
      if (i === PAINTING) brush.c0 = 1
      if (i === WALLPAPER) paper(0)
      return apply(0)
    }
    stop()
    const change = createTimeline({ defaults: { ease: 'inOutCubic' } })
    change.add(look, { zoom: to.zoom, duration: 2400, ease: 'inOutQuart' }, 0)
    change.add(look, { rise: to.rise, duration: 2200, ease: 'inOutQuart' }, 0)
    change.add(look, { rain: to.rain, duration: 1600, ease: 'linear' }, i === WATER ? 1500 : 0)
    if (i === INTERIOR) {
      // The drawing comes down, is finished line by line, and lifts to show the room
      if (!first) change.add(look, { plan: 1, duration: 1100, ease: 'inOutQuart' }, 0)
      change.add(look, { plan: 0, duration: 1900, ease: 'inOutQuart' }, first ? 2100 : 3000)
      drawLines(first ? 100 : 700)
    } else change.add(look, { plan: 0, duration: 900, ease: 'inOutQuart' }, 0)
    if (i === WOOD) {
      change.add(look, { raw: [0, 1], polish: [0, 0], duration: 700, ease: 'linear' }, 300)
      change.add(look, { polish: 1, duration: 3200, ease: 'inOutSine' }, 1900)
    } else change.add(look, { raw: 0, duration: 500, ease: 'linear' }, 0)
    run(change)

    if (i === PAINTING) {
      clean()
      const strokes = createTimeline({ defaults: { duration: 1400, ease: 'inOutSine' } })
      SWEEP.forEach((_, k) => strokes.add(brush, { [`c${k}`]: [0, 1] }, 300 + k * 2000))
      run(strokes)
    } else if (brush.c0) run(animate(brush, { c3: 1, duration: 1100, ease: 'inOutSine', onComplete: clean }))
    if (i === WALLPAPER) {
      paper(1, 700)
      const later = { t: 0 }
      run(animate(later, { t: 1, duration: 4300, onComplete: () => paper(2) }))
    } else if (Object.values(hung).some(Boolean)) bare()
  }

  const tick = (now: number) => {
    raf = visible ? requestAnimationFrame(tick) : 0
    const gap = Math.min(now - last, 100)
    last = now
    const near = follow(0.06, gap)
    mouse.x += (mouse.tx - mouse.x) * near
    mouse.y += (mouse.ty - mouse.y) * near
    mouse.lens += (mouse.on * Math.min(wide * 0.17, 130) - mouse.lens) * follow(0.12, gap)
    if (!paused) {
      spent += gap / 1000
      const done = Math.min(spent / SCENES[current].seconds, 1)
      fill(done)
      if (done === 1) go((current + 1) % SCENES.length)
    }
    apply(frozen ? 0 : gap / 1000)
  }

  const size = () => {
    top = page.getBoundingClientRect().top + scrollY
    ;[wide, tall] = [frame.clientWidth, frame.clientHeight]
    rain.resize(wide, tall)
    if (still) apply(0.016)
  }
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    mouse.tx = (e.clientX / innerWidth) * 2 - 1
    mouse.ty = (e.clientY / innerHeight) * 2 - 1
    const box = frame.getBoundingClientRect()
    mouse.px = e.clientX - box.left
    mouse.py = e.clientY - box.top
    const inside = mouse.px > 0 && mouse.py > 0 && mouse.px < box.width && mouse.py < box.height
    mouse.on = current === INTERIOR && inside && frame.contains(e.target as Node) ? 1 : 0
  }
  const leave = () => void (mouse.on = 0)
  const watch = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting && !still
    if (visible && !raf) {
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
  })
  const resize = new ResizeObserver(size)
  size()
  apply(0)
  resize.observe(frame)
  if (!still) {
    go(INTERIOR, true)
    watch.observe(frame)
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
  }

  return {
    /** The wallpapers are fetched only once nothing else needs the connection. */
    fetchPapers: () => papers.forEach((p) => (p.style.backgroundImage ||= p.dataset.paper!)),
    choose: (i: number) => {
      frozen = false
      pause(true)
      go(i)
      fill(1)
    },
    toggle: () => {
      frozen = !paused
      pause(!paused)
    },
    plan: (v: number) => {
      hold()
      plan.querySelectorAll<SVGElement>('[data-line]').forEach((line) => line.removeAttribute('stroke-dasharray'))
      change({ plan: v })
    },
    paint: (i: number) => paint(i),
    /** A touch on the wall itself, in percent of the photo: the next colour spreads from there. */
    wall: (now: number, x: number, y: number) => paint((now % (COLOURS.length - 1)) + 1, [x, y]),
    paper: (i: number) => {
      hold()
      paper(i)
      if (still) apply(0)
    },
    polish: (v: number) => {
      hold()
      look.raw = 1
      change({ polish: v })
    },
    rain: (v: number) => {
      hold()
      look.rise = 1
      change({ rain: 0.12 + v * 0.88 })
    },
    dispose: () => {
      cancelAnimationFrame(raf)
      raf = -1
      stop()
      watch.disconnect()
      resize.disconnect()
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    },
  }
}
