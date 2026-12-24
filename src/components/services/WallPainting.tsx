import { Definitions } from '@/components/ui/Definitions'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { walls } from '@/content/services'

export function WallPainting() {
  return (
    <section className="s-wall paper" id="interior-exterior">
      <div className="wrap split rev">
        <div className="stick">
          <div className="tall" data-wipe>
            <Photo
              name="interior"
              alt="Living room with white walls, a large plant and wooden furniture"
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 110vw, 75vw"
              parallax
            />
          </div>
        </div>
        <div>
          <SectionTag n={3}>Interior and Exterior Painting</SectionTag>
          <RiseHeading before="The right paint," strong="the right technique" />
          <p data-rise>
            Choosing the best product and technique for your walls means weighing surface texture, target finish, reliability and
            personal preference.
          </p>
          <h3 className="sub-h" data-rise>
            Paint varieties
          </h3>
          <Definitions items={walls.materials} />
          <h3 className="sub-h" data-rise>
            Ways to apply it
          </h3>
          <Definitions items={walls.methods} />
          <p className="callout" data-rise>
            Cleaning the walls, patching any flaws and applying an appropriate primer are crucial steps before painting.
          </p>
        </div>
      </div>
      <div className="wrap colour">
        <div data-rise>
          <h3>Picking the ideal colour</h3>
          <p>
            We assist you in picking the ideal colour, a crucial phase in every painting project. It should blend with the whole
            room while enhancing the colours already there. Before the final choice, try a broad range of colours and look at them
            in the light.
          </p>
        </div>
        <figure data-rise>
          <Photo
            name="colour-rooms"
            sizes="(max-width: 1000px) 100vw, 50vw"
            alt="Nine drawings of one room showing how darker walls, ceilings and floors can expand, stretch, close, highlight, decrease, elongate, lower or shorten the space"
          />
          <figcaption>How the placement of a darker shade changes a room</figcaption>
        </figure>
      </div>
    </section>
  )
}
