import { page } from '@/lib/routes'
import { ButtonLink } from '@/components/ui/Button'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { ServiceCards } from './ServiceCards'

export function Services() {
  return (
    <section className="serv" id="services">
      <div className="wrap split">
        <div className="stick">
          <SectionTag n={5}>Services Offered</SectionTag>
          <RiseHeading before="Everything a wall, floor or door" strong="could need" />
          <p data-rise>Painting, polishing, waterproofing, wallpaper and interiors, all from one company.</p>
          <div data-rise>
            <ButtonLink href={page('/services')} look="soft">
              Explore Services
            </ButtonLink>
          </div>
        </div>
        <ServiceCards />
      </div>
    </section>
  )
}
