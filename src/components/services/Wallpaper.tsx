import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { wallpaper } from '@/content/services'

export function Wallpaper() {
  return (
    <section className="s-paper paper" id="wallpaper">
      <div className="wrap">
        <div className="two">
          <div>
            <SectionTag n={6}>Wallpaper</SectionTag>
            <RiseHeading before="Pattern, colour" strong="and texture" />
          </div>
          <p data-rise>
            Wallpaper is a versatile and cost-effective way to add style to your home. It can change the look of a space, cover
            flaws, and add colour and texture, in a wide range of motifs to complement your interior.
          </p>
        </div>
        <div className="p-pics">
          <div data-wipe>
            <Photo name="wallpaper" alt="Wallpaper sample panels standing side by side" sizes="(max-width: 640px) 120vw, 65vw" />
          </div>
          <div data-wipe>
            <Photo name="wallpaper-hands" alt="Hands applying a striped wallpaper" sizes="(max-width: 640px) 120vw, 55vw" />
          </div>
        </div>
        <div className="mats">
          {wallpaper.map(([title, text]) => (
            <div key={title} data-rise>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="two notes">
          <p data-rise>
            <b>On design:</b> use bold colours and geometric patterns for a trendy look, or muted colours and floral designs for a
            traditional one.
          </p>
          <p data-rise>
            <b>On installation:</b> it is possible to do it yourself with the correct tools and guidance, but hiring an expert
            ensures an accurate result.
          </p>
        </div>
      </div>
    </section>
  )
}
