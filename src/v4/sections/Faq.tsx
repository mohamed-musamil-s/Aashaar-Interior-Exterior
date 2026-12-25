import Link from 'next/link'
import { faqs } from '@/content/contact'
import { to } from '@/lib/routes'
import { quote } from '../links'
import { ButtonLink } from '../ui/Button'
import { Heading } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { TapedQuestions } from '../ui/TapedQuestions'

export const Faq = () => (
  <section
    id="faqs"
    aria-labelledby="faq-title"
    className="wrap grid items-start gap-10 pb-14 sm:pb-18 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pb-24"
  >
    <div className="lg:sticky lg:top-28">
      <Heading id="faq-title" label="Questions" lead="Peel back the tape to see the answer.">
        Frequently asked questions
      </Heading>
      <ButtonLink href={quote()} look="outline" className="mt-7">
        Ask your own question
      </ButtonLink>
      <Link href={to('/#products')} className="group mt-10 hidden items-end gap-5 text-sm leading-5 lg:flex">
        <span className="relative aspect-[462/662] h-44 shrink-0">
          <Pic name="product-tape" alt="" sizes="10rem" />
        </span>
        <span className="pb-1">
          <span className="block font-semibold text-ink transition-colors group-hover:text-blue">
            Aashbond
            <br />
            masking tape <span aria-hidden>↗</span>
          </span>
          From our own range
        </span>
      </Link>
    </div>
    <TapedQuestions items={faqs} />
  </section>
)
