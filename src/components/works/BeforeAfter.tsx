import { Compare } from '@/components/ui/Compare'

export function BeforeAfter() {
  return (
    <section className="ba">
      <div className="wrap ba-in">
        <figure>
          <Compare
            first
            ratio="4/5"
            sizes="(max-width: 640px) 100vw, 45vw"
            before={{ name: 'carved-before', alt: 'Carved door in pale raw wood' }}
            after={{ name: 'carved-after', alt: 'The carved door after polishing' }}
          />
          <figcaption>
            <b>Carved flower door</b>Wood surface
          </figcaption>
        </figure>
        <div>
          <figure data-rise>
            <Compare
              ratio="2/1"
              before={{ name: 'terrace-before', alt: 'Terrace with worn red tiles' }}
              after={{ name: 'terrace-after', alt: 'The terrace after a pale protective coating' }}
              sizes="(max-width: 640px) 100vw, 60vw"
            />
            <figcaption>
              <b>Open terrace</b>Waterproofing
            </figcaption>
          </figure>
          <figure data-rise>
            <Compare
              ratio="2/1"
              before={{ name: 'roof-before', alt: 'Roof covered in dark stains' }}
              after={{ name: 'roof-after', alt: 'The roof after white waterproof coating' }}
              sizes="(max-width: 640px) 100vw, 60vw"
            />
            <figcaption>
              <b>Flat roof</b>Waterproofing
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
