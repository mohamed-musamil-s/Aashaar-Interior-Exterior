import { promises } from '@/content/about'
import { Heading } from '../ui/Heading'
import { RuledGrid } from '../ui/RuledGrid'

/** What every customer can count on. The home page shows the first six. */
export const Why = ({ all = false }: { all?: boolean }) => (
  <section aria-labelledby="why-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
    <Heading id="why-title" label="Why choose us">
      What you can count on
    </Heading>
    <div className="mt-10 lg:mt-12">
      <RuledGrid items={all ? promises : promises.slice(0, 6)} />
    </div>
  </section>
)
