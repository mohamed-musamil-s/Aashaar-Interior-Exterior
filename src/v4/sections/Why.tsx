import { promises } from '@/content/about'
import { CutWords } from '../motion/CutWords'
import { FanDeck } from '../motion/FanDeck'
import { Heading } from '../ui/Heading'

/** Why choose us, in the words of the original site: security, quality and efficiency. */
export const Why = () => (
  <section aria-labelledby="why-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
    <Heading id="why-title" label="How we stand out">
      Why choose us?
    </Heading>
    <div className="mt-7 lg:mt-9">
      <CutWords />
    </div>
  </section>
)

/** The eight promises of the brochure, as a deck of shade cards. */
export const Promises = () => (
  <section aria-labelledby="promises-title" className="wrap overflow-x-clip pb-14 sm:pb-18 lg:pb-24">
    <Heading id="promises-title" label="Our promises">
      What you can count on
    </Heading>
    <div className="mt-8 lg:mt-6">
      <FanDeck items={promises} />
    </div>
  </section>
)
