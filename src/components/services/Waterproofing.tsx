import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { waterproof } from '@/content/services'

export function Waterproofing() {
  return (
    <section className="s-water" id="waterproofing">
      <div className="wrap">
        <div className="w-hero" data-wipe>
          <Photo
            name="water"
            alt="Roller spreading white waterproof coating across a roof"
            sizes="(max-width: 640px) 230vw, 110vw"
            parallax
          />
          <div>
            <SectionTag n={5}>Waterproofing</SectionTag>
            <RiseHeading before="Six ways to keep" strong="water out" />
          </div>
        </div>
        <div className="w-grid">
          {waterproof.map(([title, text, usedOn]) => (
            <article key={title} data-rise>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>Used on</small>
              <span>{usedOn}</span>
            </article>
          ))}
        </div>
        <p className="callout" data-rise>
          For effective and lasting protection, it is important to choose the method and materials that suit the specific
          structure and its requirements.
        </p>
      </div>
    </section>
  )
}
