import { page } from '@/lib/routes'
import { ButtonLink } from '@/components/ui/Button'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { process } from '@/content/services'

/** From the first call to the finished room. Each line is painted across as its photo is wiped open. */
export function Process() {
  return (
    <section className="s-process ink" id="process">
      <div className="wrap">
        <div className="mid">
          <SectionTag n={8}>Our Process</SectionTag>
          <RiseHeading before="From the first call to" strong="the finished room" />
        </div>
        <ol>
          {process.map(({ t, d, img, alt }, i) => (
            <li key={t}>
              <div data-rise>
                <b>{twoDigits(i + 1)}</b>
                <h3>{t}</h3>
              </div>
              <p data-rise>{d}</p>
              <div className="pic" data-wipe>
                <Photo name={img} alt={alt} sizes="(max-width: 640px) 100vw, 40vw" />
              </div>
            </li>
          ))}
        </ol>
        <div className="mid" data-rise>
          <ButtonLink href={page('/contact#quote')} look="amber">
            Start with a Quote
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
