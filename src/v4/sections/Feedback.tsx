import { FeedbackForm } from '../form/FeedbackForm'
import { Heading } from '../ui/Heading'
import { Testimonials } from './Testimonials'

/** All the reviews, and a place to leave your own. */
export function Feedback() {
  return (
    <>
      <Testimonials id="feedback" />
      <section aria-labelledby="yours-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
        <div
          id="leave-feedback"
          className="grid gap-8 border-t-2 border-amber bg-paper p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:p-14"
        >
          <Heading
            id="yours-title"
            label="Your feedback"
            lead="Tell us how it went. Your message opens in your own WhatsApp or email, ready to send to us."
          >
            Did we work for you?
          </Heading>
          <FeedbackForm />
        </div>
      </section>
    </>
  )
}
