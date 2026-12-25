import { benefits } from '@/content/home'
import { Heading } from '../ui/Heading'
import { RuledGrid } from '../ui/RuledGrid'

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="wrap pb-14 sm:pb-18 lg:pb-24">
      <Heading id="benefits-title" label="Benefits of professional services">
        The difference a professional makes
      </Heading>
      <div className="mt-10 lg:mt-12">
        <RuledGrid items={Object.values(benefits)} />
      </div>
    </section>
  )
}
