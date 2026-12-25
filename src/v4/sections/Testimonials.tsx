import { highlights } from '@/content/about'
import { testimonials } from '@/content/home'
import { Drift } from '../motion/Parallax'
import { Heading } from '../ui/Heading'
import { Reveal } from '../ui/Reveal'

/** All the reviews, word for word, with the key part in blue. Cards drift at slightly different speeds. */
export function Testimonials({ id }: { id?: string }) {
  return (
    <section id={id} aria-labelledby="testimonials-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
      <Heading id="testimonials-title" label="Client words">
        What our customers say
      </Heading>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-6">
        {testimonials.map(([quote, name, date], i) => {
          const [before, after] = quote.split(highlights[i])
          return (
            <Reveal
              as="li"
              key={quote}
              delay={(i % 3) * 0.08}
              className={i < 3 ? 'lg:col-span-2' : `lg:col-span-3 ${i === 4 ? 'md:max-lg:col-span-2' : ''}`}
            >
              <Drift distance={i < 3 ? 10 + i * 22 : 10 + (i - 3) * 22} className="h-full [&>div]:h-full">
                <figure className="flex h-full flex-col gap-6 border-t-2 border-amber bg-paper p-7">
                  <blockquote className="flex-1 text-lg leading-7 text-pretty text-ink">
                    “{before}
                    <mark className="bg-transparent font-semibold text-blue">{highlights[i]}</mark>
                    {after}”
                  </blockquote>
                  <figcaption>
                    <span className="block font-semibold text-ink">{name}</span>
                    <span className="block text-sm leading-6">{date}</span>
                  </figcaption>
                </figure>
              </Drift>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
