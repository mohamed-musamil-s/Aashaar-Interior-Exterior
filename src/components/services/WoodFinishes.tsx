import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag, twoDigits } from '@/components/ui/SectionTag'
import { finishes } from '@/content/services'

export function WoodFinishes() {
  return (
    <section className="s-wood ink" id="wooden-surface">
      <div className="wrap">
        <div className="two">
          <div>
            <SectionTag n={4}>Wooden Surface</SectionTag>
            <RiseHeading before="Ten finishes" strong="for wood" />
          </div>
          <div className="wood-pic" data-wipe>
            <Photo
              name="wood"
              alt="Three photos of wood being oiled, brushed and polished"
              sizes="(max-width: 640px) 100vw, 45vw"
            />
          </div>
        </div>
        <div className="fin">
          {finishes.map(([title, text], i) => (
            <details name="finish" data-rise key={title} open={i === 0}>
              <summary>
                <small>{twoDigits(i + 1)}</small>
                <span>{title}</span>
                <i />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
