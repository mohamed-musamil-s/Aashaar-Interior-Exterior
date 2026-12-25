import { Compare } from '@/components/ui/Compare'
import type { ImageName } from '@/lib/images'

const jobs: { title: string; type: string; before: [ImageName, string]; after: [ImageName, string] }[] = [
  {
    title: 'Carved flower door',
    type: 'Wood surface',
    before: ['carved-before', 'Carved door in pale raw wood'],
    after: ['carved-after', 'The carved door after polishing'],
  },
  {
    title: 'Open terrace',
    type: 'Waterproofing',
    before: ['terrace-before', 'Terrace with worn red tiles'],
    after: ['terrace-after', 'The terrace after a pale protective coating'],
  },
  {
    title: 'Flat roof',
    type: 'Waterproofing',
    before: ['roof-before', 'Roof covered in dark stains'],
    after: ['roof-after', 'The roof after white waterproof coating'],
  },
]

/** One tall photo beside two wide ones, each with a line to drag. */
export function BeforeAfter() {
  return (
    <section
      aria-label="Before and after"
      className="wrap grid gap-8 pb-14 sm:pb-18 lg:grid-cols-[1fr_1.25fr] lg:gap-10 lg:pb-24"
    >
      {jobs.map(({ title, type, before, after }, i) => (
        <figure key={title} className={i ? '' : 'lg:row-span-2'}>
          <Compare
            first={!i}
            ratio={i ? '2/1' : '4/5'}
            sizes={i ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 45vw, 100vw'}
            before={{ name: before[0], alt: before[1] }}
            after={{ name: after[0], alt: after[1] }}
          />
          <figcaption className="mt-3 flex justify-between gap-4 border-b border-line pb-3 text-[0.9375rem] leading-6">
            <span className="text-lg font-semibold text-ink">{title}</span>
            {type}
          </figcaption>
        </figure>
      ))}
    </section>
  )
}
