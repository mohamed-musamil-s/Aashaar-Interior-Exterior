import Link from 'next/link'
import { Compare } from '@/components/ui/Compare'
import { to } from '@/lib/routes'
import { ButtonLink } from '../ui/Button'
import { Rule } from '../ui/Heading'
import { Reveal } from '../ui/Reveal'

const facts = [
  ['Type', 'Wood surface'],
  ['Before', 'Pale raw wood'],
  ['After', 'Deep teak polish'],
  ['Warranty', '1 year on the work'],
]
const others = [
  ['Open terrace', 'A pale protective coating over worn tiles', 'Waterproofing', 'water'],
  ['Flat roof', 'A white waterproof coating over dark stains', 'Waterproofing', 'water'],
  ['Men’s salon', 'A complete black and white interior', 'Interior design', 'interior'],
]

/** One finished job shown large, as a before and after that can be dragged, with more as rows underneath. */
export function FeaturedWork() {
  return (
    <section id="works" aria-labelledby="work-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] xl:grid-cols-[1fr_2.4fr_1fr] xl:gap-12">
        <Reveal className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-4">
            <span className="eyebrow">Featured work</span>
            <Rule className="w-10!" />
          </p>
          <h2 id="work-title" className="text-h2 text-ink">
            Panelled front door
          </h2>
          <p className="leading-[1.625rem]">One of our own jobs. Drag the photo to see the door before and after polishing.</p>
        </Reveal>

        <Compare
          ratio="1.12"
          before={{ name: 'door-before', alt: 'Front door in pale raw wood' }}
          after={{ name: 'door-after', alt: 'The same door polished to a deep teak finish' }}
          sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 60vw, 100vw"
        />

        <Reveal from="right" className="flex flex-col justify-between gap-8 lg:col-span-2 xl:col-span-1">
          <dl className="grid grid-cols-2 gap-x-6 lg:grid-cols-4 xl:grid-cols-1">
            {facts.map(([label, value]) => (
              <div key={label} className="border-b border-line py-4">
                <dt className="text-xs leading-4 font-semibold tracking-[0.08em] uppercase">{label}</dt>
                <dd className="mt-1 font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={to('/works')} arrow="↗" className="self-start">
            See all our works
          </ButtonLink>
        </Reveal>
      </div>

      <ul aria-label="More works" className="mt-12 border-t border-line">
        {others.map(([title, text, type, filter]) => (
          <li key={title} className="border-b border-line">
            <Link
              href={`${to('/works')}#${filter}`}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 transition-colors hover:text-blue sm:grid-cols-[1fr_2fr_1fr_auto]"
            >
              <span className="text-lg leading-7 font-medium text-ink group-hover:text-blue">{title}</span>
              <span className="text-[0.9375rem] max-sm:col-start-1">{text}</span>
              <span className="hidden text-[0.9375rem] sm:block">{type}</span>
              <span className="text-sm font-semibold text-blue max-sm:col-start-2 max-sm:row-start-1">
                View <span aria-hidden>↗</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
