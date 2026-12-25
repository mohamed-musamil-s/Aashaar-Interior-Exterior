import { page } from '@/lib/routes'
import { ButtonLink } from '@/components/ui/Button'
import { Definitions } from '@/components/ui/Definitions'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { paints } from '@/content/services'

export function PaintTypes() {
  return (
    <section className="s-paint" id="types-of-paints">
      <div className="wrap">
        <SectionTag n={2}>Types of Paints and Painting</SectionTag>
        <div className="two">
          <RiseHeading before="Water-based or" strong="oil-based?" />
          <div data-rise>
            <p>
              Painting is an excellent way to revitalise your home, but choosing the right type of paint is crucial. Two
              categories dominate the market, each with its own characteristics, applications and considerations.
            </p>
          </div>
        </div>
        <div className="duel">
          {(['water', 'oil'] as const).map((kind) => (
            <article className={kind} key={kind} data-rise>
              <h3>{paints[kind].t}</h3>
              <p>{paints[kind].d}</p>
              <Definitions items={paints[kind].p} />
            </article>
          ))}
        </div>
        <div className="chart">
          <figure data-rise>
            <Photo
              name="paint-types"
              sizes="(max-width: 1000px) 100vw, 55vw"
              alt="Chart of interior wall paints. Water based: cement paint, dry distemper, oil bound distemper, acrylic distemper, emulsion paint, plastic emulsion paint. Oil based: oil paint, luster paint, enamel paint, synthetic enamel paint."
            />
          </figure>
          <div data-rise>
            <h3>Still uncertain?</h3>
            <p>
              Both have their own advantages. The choice depends on the needs of your project, the surface you’re painting and
              your personal preferences. Our experts can guide you to the ideal paint for your project.
            </p>
            <ButtonLink href={page('/contact#quote')}>Ask an Expert</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
