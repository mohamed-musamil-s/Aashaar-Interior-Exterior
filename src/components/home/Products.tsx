import { page } from '@/lib/routes'
import Link from 'next/link'
import { Icon } from '@/components/ui/Icons'
import { Photo } from '@/components/ui/Photo'
import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { products } from '@/content/home'

export function Products() {
  return (
    <section className="prod paper" id="products">
      <div className="wrap prod-in">
        <div className="stick">
          <SectionTag n={6}>Products Offered</SectionTag>
          <RiseHeading before="Our own" strong="Aashbond" after="range" />
          <ul className="plist">
            <li data-rise>
              <b>Adhesive tapes</b>
              <span>Masking tape and film</span>
            </li>
            <li data-rise>
              <b>Waterproofing chemicals</b>
              <span>Ask us for the right one</span>
            </li>
            <li data-rise>
              <b>Electrical lighting and fittings</b>
              <span className="soon">Launching soon</span>
            </li>
          </ul>
        </div>
        <div className="pgrid">
          {products.map((product) => (
            <article className="pcard" key={product.t} data-rise>
              <div data-wipe>
                <Photo name={product.img} alt={product.alt} sizes="(max-width: 640px) 90vw, (max-width: 1000px) 50vw, 33vw" />
              </div>
              <h3>{product.t}</h3>
              <p>{product.s}</p>
              <footer>
                <span>{product.tag}</span>
                <Link href={page('/contact#quote')} aria-label={`Ask about ${product.t}`} data-magnetic>
                  <Icon name="arrow" />
                </Link>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
