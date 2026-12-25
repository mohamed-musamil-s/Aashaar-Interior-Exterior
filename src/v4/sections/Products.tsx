import { products } from '@/content/home'
import { quote } from '../links'
import { ProductBox } from '../motion/ProductBox'
import { SmartLink } from '@/components/ui/SmartLink'
import { Heading } from '../ui/Heading'

const range = [
  ['Adhesive tapes', 'Masking tape and film'],
  ['Waterproofing chemicals', 'Ask us for the right one'],
  ['Electrical lighting and fittings', 'Launching soon'],
]

/** The three groups on offer, and the Aashbond products in open boxes. */
export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="bg-paper py-14 sm:py-18 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-28">
          <Heading id="products-title" label="Products offered">
            Our own Aashbond range
          </Heading>
          <dl className="mt-8 border-t border-line">
            {range.map(([title, text]) => (
              <div key={title} className="border-b border-line py-4">
                <dt className="text-lg leading-7 font-medium text-ink">{title}</dt>
                <dd className="text-[0.9375rem] leading-6">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {products.map((p, i) => (
            <ProductBox key={p.t} name={`${p.img}-cut`} alt={p.alt} index={i}>
              <h3 className="mt-4 text-lg leading-7 font-semibold text-pretty text-ink">{p.t}</h3>
              <p className="text-[0.9375rem] leading-6">{p.s}</p>
              <SmartLink
                href={quote()}
                aria-label={`Ask about ${p.t}`}
                className="mt-1 self-start py-2 text-sm leading-5 font-semibold text-blue underline-offset-4 hover:underline"
              >
                Ask about this <span aria-hidden>↗</span>
              </SmartLink>
            </ProductBox>
          ))}
        </ul>
      </div>
    </section>
  )
}
