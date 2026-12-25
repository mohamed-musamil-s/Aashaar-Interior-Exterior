import { benefits, why } from '@/content/home'
import { Heading } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { Questions } from '../ui/Questions'
import { PhotoReveal } from '../ui/Reveal'
import { RuledGrid } from '../ui/RuledGrid'

/** Security, quality and efficiency, each beside a photo of the work behind it. */
export function NeverSkip() {
  return (
    <section aria-labelledby="skip-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
      <Heading id="skip-title" label="How we stand out">
        Three things we never skip
      </Heading>
      <div className="mt-10 grid gap-14 lg:mt-14 lg:gap-22">
        {why.map(({ t, img, alt, lead, points }, i) => (
          <article key={t} className="grid items-start gap-7 lg:grid-cols-2 lg:gap-16">
            <PhotoReveal className={`aspect-[4/3] bg-paper ${i % 2 ? 'lg:order-last' : ''}`}>
              <Pic name={img} alt={alt} sizes="(min-width: 1024px) 60vw, 125vw" />
            </PhotoReveal>
            <div>
              <h3 className="text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-ink">{t}</h3>
              <p className="mt-3 mb-4 text-lg leading-7 text-pretty">{lead}</p>
              <Questions items={points} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
      <Heading id="benefits-title" label="Benefits of professional services">
        The difference a professional makes
      </Heading>
      <div className="mt-10 lg:mt-12">
        <RuledGrid items={Object.values(benefits)} />
      </div>
    </section>
  )
}
