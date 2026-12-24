'use client'

import { animate } from 'motion'
import { useEffect, useRef } from 'react'
import { follow, hasMouse, prefersStill } from '@/lib/motion'
import { createPaintTrail, LOGO_COLOURS } from './paint-trail'

const TARGETS = '[data-cursor],a,button,summary,label,input,textarea,video,img'
const TEXT_FIELDS = 'textarea,input:not([type=range],[type=checkbox],[type=radio]),video'
/** Parts with a drag of their own. The brush stays thin here so it does not cover them. */
const DRAG_CONTROLS = '[data-cursor=Drag],[data-cursor=Turn],[data-cursor=Spin],[data-cursor=Polish],input,textarea,video'
/** Which tool each label brings out. Anything else keeps the brush. */
const TOOLS: Record<string, string> = {
  Drag: 'grip',
  Turn: 'grip',
  Spin: 'grip',
  Polish: 'cloth',
  View: 'loupe',
  Open: 'loupe',
  Next: 'next',
  Play: 'play',
}

/** Details people copy. Elsewhere a drag paints, and a double click still selects text. */
const COPYABLE = 'address,dd,.f-con'

/** Colour of the photo right under the pointer, read from a small copy of it. */
const copies = new WeakMap<HTMLImageElement, CanvasRenderingContext2D | 'loading'>()
function colourAt(img: HTMLImageElement, clientX: number, clientY: number) {
  if (!img.complete || !img.naturalWidth) return
  const copy = copies.get(img)
  if (copy === 'loading') return
  if (!copy) {
    // The smallest size on offer, because unpacking the large one here would make the page stutter
    const small = new Image()
    copies.set(img, 'loading')
    small.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 80
      canvas.height = Math.max(1, Math.round((80 * img.naturalHeight) / img.naturalWidth))
      const pixels = canvas.getContext('2d', { willReadFrequently: true })!
      pixels.drawImage(small, 0, 0, canvas.width, canvas.height)
      copies.set(img, pixels)
    }
    small.src = img.srcset.split(' ')[0] || img.src
    return
  }
  const box = img.getBoundingClientRect()
  const { width, height } = copy.canvas
  const [px, py] = getComputedStyle(img)
    .objectPosition.split(' ')
    .map((v) => parseFloat(v) / 100)
  const zoom = Math.max(box.width / width, box.height / height) // object-fit: cover
  const x = (clientX - box.left - (box.width - width * zoom) * px) / zoom
  const y = (clientY - box.top - (box.height - height * zoom) * py) / zoom
  const [red, green, blue] = copy.getImageData(Math.floor(x), Math.floor(y), 1, 1).data
  return `rgb(${red} ${green} ${blue})`
}

/** Every tool the cursor can be. Only one shows at a time, and each has its working point at 0,0. */
function Tools() {
  return (
    <svg className="tools" width="1" height="1" stroke="none">
      <defs>
        <clipPath id="bristles">
          <path d="M0 0C5 6 9 11 9 23H-9C-9 13-6 7 0 0Z" />
        </clipPath>
      </defs>
      <circle className="ring" r="15" />
      <g data-tool="brush">
        <g transform="rotate(-42)">
          <path
            d="M0 0C5 6 9 11 9 23V31L5.5 37 4 66a4 4 0 0 1-8 0L-5.5 37-9 31V23C-9 13-6 7 0 0Z"
            fill="#fff"
            stroke="#fff"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <g clipPath="url(#bristles)">
            {LOGO_COLOURS.map((colour, i) => (
              <rect key={colour} x={-9 + i * 3} width="3.2" height="24" fill={colour} />
            ))}
          </g>
          <path d="M-9 23H9v8L5.5 37h-11L-9 31Z" fill="#f5a930" />
          <path d="M-5.5 37h11L4 66a4 4 0 0 1-8 0Z" fill="#2a62ab" />
        </g>
      </g>
      <g data-tool="roller">
        <path d="M17 0h7v13H0v9" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        <path d="M17 0h7v13H0v9" fill="none" stroke="#11284b" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="-18.5" y="-7.5" width="37" height="15" rx="4" fill="#fff" />
        {LOGO_COLOURS.map((colour, i) => (
          <rect key={colour} x={-17 + i * 5.67} y="-6" width="5.7" height="12" fill={colour} />
        ))}
        <rect x="-4" y="21" width="8" height="21" rx="3.5" fill="#2a62ab" stroke="#fff" strokeWidth="1.5" />
      </g>
      <g data-tool="grip">
        <circle r="17" fill="#fff" />
        <circle r="17" fill="none" stroke="#11284b" strokeOpacity=".16" />
        <path d="M-4-5-9 0l5 5M4-5 9 0 4 5" fill="none" stroke="#11284b" strokeWidth="2.2" />
      </g>
      <g data-tool="cloth">
        <circle r="19" fill="#f5a930" fillOpacity=".25" stroke="#fff" strokeWidth="2.5" />
        <path d="M-7 3C-3-6 3 8 8-3" fill="none" stroke="#fff" strokeWidth="2.5" />
      </g>
      <g data-tool="loupe">
        <path d="m10 10 11 11" stroke="#fff" strokeWidth="9" />
        <path d="m10 10 11 11" stroke="#2a62ab" strokeWidth="5" />
        <circle r="13" fill="#fff" fillOpacity=".22" stroke="#fff" strokeWidth="5" />
        <circle r="13" fill="none" stroke="#11284b" strokeWidth="2.2" />
        <path d="M0-5V5M-5 0H5" stroke="#fff" strokeWidth="2.2" />
      </g>
      <g data-tool="next">
        <circle r="18" fill="#f5a930" />
        <path d="M-6 0H6M1-5 6 0 1 5" fill="none" stroke="#11284b" strokeWidth="2.2" />
      </g>
      <g data-tool="play">
        <circle r="18" fill="#f5a930" />
        <path d="M-4-7v14L8 0Z" fill="#11284b" />
      </g>
      <g data-tool="dropper">
        <circle className="sample" cx="0" cy="-23" r="11" stroke="#fff" strokeWidth="3" />
        <g transform="rotate(-45)">
          <path d="M0 0-2.5 6V20H2.5V6Z" fill="#fff" stroke="#11284b" strokeWidth="1.5" />
          <rect x="-5.5" y="19" width="11" height="4" rx="1.5" fill="#11284b" />
          <rect x="-3.5" y="23" width="7" height="11" rx="3.5" fill="#2a62ab" />
        </g>
      </g>
    </svg>
  )
}

/**
 * A painter's tool that changes with the job: a brush while moving, a roller while painting, a ring of paint on
 * links, an eyedropper on photos, and grips, cloths and lenses where [data-cursor] asks for them. Moving leaves a
 * thin line of paint, dragging a broad one, and a click flicks a few drops. Mouse only; touch is untouched.
 */
export function Cursor() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = layer.current
    if (!box || !hasMouse()) return
    const root = document.documentElement
    const cursor = box.querySelector<HTMLElement>('.cursor')!
    const shape = box.querySelector<SVGElement>('.tools')!
    const label = box.querySelector('span')!
    const sample = box.querySelector<SVGElement>('.sample')!
    const still = prefersStill()
    const trail = still ? null : createPaintTrail(box.querySelector('canvas')!)
    const events = new AbortController()
    const on = { signal: events.signal, passive: true }
    let magnet: HTMLElement | null = null
    let press: { x: number; y: number; control: boolean; moved: boolean } | null = null
    let lastPress = 0
    let lastX = 0
    let lean = 0
    let lastY = 0
    let hover = 'brush'

    /** Picks the tool and label for whatever is under the pointer. */
    const read = (under: Element, x: number, y: number) => {
      const target = under.closest<HTMLElement>(TARGETS)
      const isText = !!target?.matches(TEXT_FIELDS)
      // The range input inside a slider reports itself, so its label is on the parent. Buttons speak for themselves.
      const named = target?.matches('a,button,summary') ? target : target?.closest<HTMLElement>('[data-cursor]')
      const word = named?.dataset.cursor
      const photo = under instanceof HTMLImageElement && !word && !target?.closest('a,button') ? under : null
      if (word) label.textContent = word
      if (photo) sample.style.fill = colourAt(photo, x, y) ?? ''
      hover = word ? (TOOLS[word] ?? 'brush') : photo ? 'dropper' : target && !isText ? 'link' : 'brush'
      cursor.dataset.tool = hover
      cursor.classList.toggle('word', !!word)
      return { isText }
    }
    let frame = 0

    const release = () => {
      if (magnet) animate(magnet, { x: 0, y: 0 }, { type: 'spring', stiffness: 220, damping: 14 })
      magnet = null
    }
    const pull = (e: PointerEvent, target: Element) => {
      const el = target.closest<HTMLElement>('[data-magnetic]')
      if (el !== magnet) release()
      if (!el) return
      magnet = el
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22
      const y = (e.clientY - rect.top - rect.height / 2) * 0.32
      animate(el, { x, y }, { duration: 0.4, ease: 'easeOut' })
    }

    // The handle leans away from the movement, then settles
    let last = 0
    const settle = (now: number) => {
      lean *= 1 - follow(0.14, now - last)
      last = now
      shape.style.transform = `rotate(${lean}deg)`
      frame = Math.abs(lean) > 0.1 ? requestAnimationFrame(settle) : 0
    }

    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || !(e.target instanceof Element)) return
        root.classList.add('has-cursor')
        cursor.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`

        const { isText } = read(e.target, e.clientX, e.clientY)
        const wide = !!press && !press.control && (e.buttons & 1) === 1
        cursor.dataset.tool = wide && !still ? 'roller' : hover
        if (wide) cursor.classList.remove('word')
        cursor.classList.toggle('text', isText && !press)
        cursor.classList.remove('gone')
        lastY = e.clientY

        // An open dialog sits above everything, so the brush has to move inside it
        const home = document.querySelector('dialog[open]') ?? document.body
        if (box.parentElement !== home) home.append(box)

        if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) press.moved = true
        if (still) {
          lastX = e.clientX
          return
        }
        pull(e, e.target)
        lean = Math.max(-22, Math.min(22, lean + (e.clientX - lastX) * 0.2))
        lastX = e.clientX
        if (!frame) {
          last = performance.now()
          frame = requestAnimationFrame(settle)
        }
        if (isText && !press) return
        const steps = e.getCoalescedEvents?.() ?? []
        for (const point of steps.length ? steps : [e]) trail!.paint(point.clientX, point.clientY, wide)
      },
      on,
    )

    addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || !(e.target instanceof Element)) return
        press = { x: e.clientX, y: e.clientY, control: !!e.target.closest(DRAG_CONTROLS), moved: false }
        cursor.classList.add('down')
        if (!e.target.closest(TEXT_FIELDS)) trail?.splash(e.clientX, e.clientY)
        const again = e.timeStamp - lastPress < 400
        lastPress = e.timeStamp
        if (again || press.control || e.target.closest(COPYABLE)) return
        getSelection()?.empty()
        root.classList.add('painting')
      },
      on,
    )
    const lift = () => {
      cursor.classList.remove('down')
      cursor.dataset.tool = hover
      root.classList.remove('painting')
      // A brush stroke that ends on a link is not a click
      if (press?.moved && !press.control) {
        const swallow = (e: MouseEvent) => {
          e.preventDefault()
          e.stopPropagation()
        }
        addEventListener('click', swallow, { capture: true, once: true })
        setTimeout(() => removeEventListener('click', swallow, { capture: true }), 0)
      }
      press = null
    }
    addEventListener('pointerup', lift, on)
    addEventListener('pointercancel', lift, on)
    // Browsers would otherwise pick up links and photos and end the stroke
    addEventListener('dragstart', (e) => e.target instanceof Element && e.target.closest('a,img') && e.preventDefault(), {
      signal: events.signal,
    })

    // Scrolling moves the page under a resting pointer
    let settled: ReturnType<typeof setTimeout>
    addEventListener(
      'scroll',
      () => {
        clearTimeout(settled)
        if (press || !root.classList.contains('has-cursor')) return
        cursor.classList.remove('word')
        settled = setTimeout(() => {
          const under = document.elementFromPoint(lastX, lastY)
          if (under) read(under, lastX, lastY)
        }, 90)
      },
      on,
    )

    const hide = () => {
      cursor.classList.add('gone')
      release()
    }
    document.addEventListener('pointerleave', hide, on)
    // Embedded maps show their own pointer
    document.addEventListener('pointerover', (e) => e.target instanceof HTMLIFrameElement && setTimeout(hide), on)

    return () => {
      events.abort()
      clearTimeout(settled)
      cancelAnimationFrame(frame)
      trail?.destroy()
      root.classList.remove('has-cursor', 'painting')
    }
  }, [])

  return (
    <div className="brush" ref={layer} aria-hidden="true">
      <canvas />
      <div className="cursor" data-tool="brush">
        <Tools />
        <span />
      </div>
    </div>
  )
}
