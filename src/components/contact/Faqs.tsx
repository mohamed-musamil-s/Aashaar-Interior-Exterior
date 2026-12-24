import { RiseHeading } from '@/components/ui/RiseHeading'
import { SectionTag } from '@/components/ui/SectionTag'
import { faqs } from '@/content/contact'

export function Faqs() {
  return (
    <section className="faq paper" id="faqs">
      <div className="wrap">
        <SectionTag n={2}>FAQs</SectionTag>
        <RiseHeading before="Your questions," strong="answered" />
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details name="faq" key={question}>
              <summary>
                <i className="q" aria-hidden="true">
                  ?
                </i>
                <span>{question}</span>
                <i className="pm" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
