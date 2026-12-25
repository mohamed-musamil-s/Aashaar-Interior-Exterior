import type { ReactNode } from 'react'
import type { Hero } from './engine'
import { COLOURS, INTERIOR, PAINTING, PAPERS, WALLPAPER, WOOD } from './scenes'

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div role="group" aria-label={label} className="flex w-full items-center gap-3 sm:gap-4 lg:w-auto">
    <span aria-hidden className="shrink-0 text-sm leading-5 font-medium text-mist">
      {label}
    </span>
    {children}
  </div>
)

const Slider = ({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) => (
  <input
    type="range"
    min={0}
    max={100}
    defaultValue={value}
    aria-label={label}
    onChange={(e) => onChange(Number(e.target.value) / 100)}
    className="thin-range h-11 w-full min-w-28 lg:w-44"
  />
)

/** The one thing a visitor can play with in each hero scene. */
export function Controls({
  scene,
  colour,
  paper,
  hero,
}: {
  scene: number
  colour: number
  paper: number
  hero: () => Hero | null
}) {
  switch (scene) {
    case INTERIOR:
      return (
        <Row label="Slide to build">
          <Slider
            key="plan"
            label="Slide from the drawing to the finished room"
            value={100}
            onChange={(v) => hero()?.plan(1 - v)}
          />
        </Row>
      )
    case PAINTING:
      return (
        <Row label="Paint the walls">
          <span className="flex flex-1 justify-between lg:gap-1">
            {COLOURS.map((c, i) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={c.name}
                aria-pressed={i === colour}
                onClick={() => hero()?.paint(i)}
                className="group grid h-11 w-9 cursor-pointer place-items-center lg:w-10"
              >
                <span
                  className={`block size-7 rounded-btn transition-[scale,box-shadow] duration-300 ease-soft group-hover:scale-110 ${i === colour ? 'shadow-[0_0_0_2px_var(--color-ink),0_0_0_4px_var(--color-amber)]' : 'shadow-[0_0_0_1px_rgb(255_255_255/0.45)]'}`}
                  style={{ background: c.wall || '#fff' }}
                />
              </button>
            ))}
          </span>
        </Row>
      )
    case WALLPAPER:
      return (
        <Row label="Hang a pattern">
          <span className="flex gap-0.5">
            {PAPERS.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={i === paper}
                onClick={() => hero()?.paper(i)}
                className={`min-h-9 cursor-pointer rounded-btn px-3 text-sm leading-5 font-semibold transition-colors ${i === paper ? 'bg-amber text-ink' : 'text-white hover:text-amber'}`}
              >
                {name}
              </button>
            ))}
          </span>
        </Row>
      )
    case WOOD:
      return (
        <Row label="Slide to polish">
          <Slider key="polish" label="Slide from raw to polished wood" value={100} onChange={(v) => hero()?.polish(v)} />
        </Row>
      )
    default:
      return (
        <Row label="Drizzle to downpour">
          <Slider key="rain" label="How hard it rains" value={55} onChange={(v) => hero()?.rain(v)} />
        </Row>
      )
  }
}
