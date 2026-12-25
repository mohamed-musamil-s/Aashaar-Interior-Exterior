import { page } from '@/lib/routes'
import { ButtonLink } from '@/components/ui/Button'
import { HeroTitle, PaintStroke } from '@/components/ui/PageHero'
import { Photo } from '@/components/ui/Photo'
import { yearsOfExperience } from '@/content/site'

const numbers = [
  ['200+', 'Projects'],
  ['180+', 'Clients'],
  [String(yearsOfExperience), 'Years of experience'],
]

/** Real work seen through the peaks of the logo, which rise from the bottom of the screen. */
export function AboutHero() {
  return (
    <section className="mini au-hero">
      <PaintStroke corner="tl" />
      <div className="wrap au-hero-in">
        <div>
          <HeroTitle line="We Are Aashaar," paint="Painters First" />
          <p className="lede" data-in>
            Aashaar Trading and Services paints, polishes and waterproofs homes and shops in Coimbatore, and designs their
            interiors too.
          </p>
          <div data-in>
            <ButtonLink href={page('/contact#quote')}>Get a Quote</ButtonLink>
          </div>
          <ul className="proof" data-in>
            {numbers.map(([value, label]) => (
              <li key={label}>
                <b>{value}</b>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="au-peaks">
          <i />
          <div>
            <Photo name="green-room" alt="Hall painted green and cream by Aashaar" parallax loading="eager" focus="60% 50%" />
          </div>
          <div>
            <Photo
              name="carved-after"
              alt="Carved wooden door polished by Aashaar"
              parallax
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1000px) 80vw, 45vw"
            />
          </div>
          <i />
          <div>
            <Photo name="salon" alt="Black and white salon interior completed by Aashaar" parallax loading="eager" />
          </div>
        </div>
      </div>
    </section>
  )
}
