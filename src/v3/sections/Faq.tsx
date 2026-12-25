import { faqs } from '@/content/contact'
import { Heading } from '../ui/Heading'
import { Questions } from '../ui/Questions'

export const Faq = () => (
  <section
    id="faqs"
    aria-labelledby="faq-title"
    className="wrap grid items-start gap-8 pb-14 sm:pb-18 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pb-24"
  >
    <Heading id="faq-title" label="Questions">
      Frequently asked questions
    </Heading>
    <Questions items={faqs} />
  </section>
)
