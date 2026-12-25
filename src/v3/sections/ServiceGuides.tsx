import Link from 'next/link'
import { standards } from '@/content/services'
import type { ServiceName } from '@/lib/routes'
import { here, servicePage } from '../links'
import { service } from '../services'
import { Heading } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { PhotoReveal, Reveal } from '../ui/Reveal'

/** The five guides. `id` keeps links to the sections of the previous services page working. */
const guides: { id: string; name: ServiceName; title: string; text: string }[] = [
  {
    id: 'types-of-paints',
    name: 'Painting Service',
    title: 'Water-based or oil-based?',
    text: 'Two categories dominate the market, each with its own characteristics, applications and considerations. We compare them for you.',
  },
  {
    id: 'interior-exterior',
    name: 'Interior Works',
    title: 'Picking the ideal colour',
    text: 'It should blend with the whole room while enhancing the colours already there. See how a darker shade changes a room.',
  },
  {
    id: 'wooden-surface',
    name: 'Wood Polishing',
    title: 'Ten finishes for wood',
    text: 'From stain and varnish to wax, polyurethane and epoxy, with what each one does for the grain.',
  },
  {
    id: 'waterproofing',
    name: 'Water Proofing',
    title: 'Six ways to keep water out',
    text: 'Membranes, coatings and paints, and where each of them is used.',
  },
  {
    id: 'wallpaper',
    name: 'Wallpaper',
    title: 'Pattern, colour and texture',
    text: 'Paper, vinyl, grasscloth or fabric: what they cost, where they last and how they look.',
  },
]

export function Guides() {
  return (
    <section aria-labelledby="guides-title" className="bg-paper py-14 sm:py-18 lg:py-24">
      <div className="wrap">
        <Heading id="guides-title" label="Good to know">
          Help with choosing
        </Heading>
        <ul className="mt-10 border-t border-line lg:mt-12">
          {guides.map(({ id, name, title, text }) => {
            const s = service(name)
            return (
              <li key={id} id={id} className="scroll-mt-28 border-b border-line">
                <Link
                  href={servicePage(name)}
                  className="group grid grid-cols-[7rem_1fr] items-center gap-x-5 gap-y-2 py-5 sm:grid-cols-[11rem_1fr_auto] sm:gap-x-10"
                >
                  <PhotoReveal className="aspect-[4/3] bg-white">
                    <Pic name={s.img} alt="" sizes="16rem" />
                  </PhotoReveal>
                  <span>
                    <span className="block text-xl leading-7 font-semibold text-balance text-ink transition-colors group-hover:text-blue">
                      {title}
                    </span>
                    <span className="mt-1 block max-w-[36rem] text-[0.9375rem] leading-6 text-pretty">{text}</span>
                  </span>
                  <span className="text-sm font-semibold text-blue max-sm:col-start-2">
                    {name} <span aria-hidden>↗</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Standards() {
  return (
    <section aria-labelledby="standards-title" className="wrap py-14 sm:py-18 lg:py-24">
      <Heading
        id="standards-title"
        label="Our standards"
        lead="Good paint is only part of the job. This is what goes in before it, and who puts it on."
      >
        The care behind every finish
      </Heading>
      <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
        {standards.map(({ t, d, link, href }, i) => (
          <Reveal as="li" key={t} delay={i * 0.08} className="flex flex-col border-t-2 border-amber bg-paper p-7">
            <h3 className="text-xl leading-7 font-semibold text-ink">{t}</h3>
            <p className="mt-2 mb-5 text-[0.9375rem] leading-6 text-pretty">{d}</p>
            <Link
              href={here(href)}
              className="mt-auto self-start py-1 font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4 hover:text-blue"
            >
              {link}
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
