import { page } from '@/lib/routes'
import { ButtonLink } from '@/components/ui/Button'
import { HeroTitle, PaintStroke } from '@/components/ui/PageHero'
import { yearsOfExperience } from '@/content/site'
import { HeroStage } from './HeroStage'

export function Hero() {
  return (
    <section className="hero">
      <div className="peaks" aria-hidden="true">
        <svg viewBox="0 0 1440 960" preserveAspectRatio="xMidYMin slice">
          <path d="M-160 1010 330 130Q400 10 470 130L960 1010H690L455 580Q400 490 345 580L110 1010Z" />
          <path d="M640 1010 1030 300Q1090 200 1150 300L1540 1010H1310L1140 690Q1090 610 1040 690L870 1010Z" />
        </svg>
      </div>
      <PaintStroke corner="tl" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="eyebrow" data-in>
            Painting, Interior and Exterior | Coimbatore
          </p>
          <HeroTitle line="Your Home, Painted" paint="with Precision" />
          <p className="lede" data-in>
            Top-tier painting and interior services, marked by impeccable quality and a seamless follow-up from first visit to
            finished room.
          </p>
          <div data-in>
            <ButtonLink href={page('/contact#quote')}>Start Your Project</ButtonLink>
          </div>
          <ul className="proof" data-in>
            <li>
              <b>200+</b>Projects
            </li>
            <li>
              <b>{yearsOfExperience}</b>Years of experience
            </li>
            <li>
              <b>1-year</b>Service warranty
            </li>
          </ul>
        </div>
        <HeroStage />
      </div>
    </section>
  )
}
