import { to } from '@/lib/routes'
import { ButtonLink } from '../ui/Button'
import { Rule } from '../ui/Heading'

export const NotFound = () => (
  <section aria-labelledby="nf-title" className="wrap flex min-h-[65svh] flex-col items-start justify-center gap-6 py-20">
    <div className="flex items-center gap-4">
      <Rule />
      <p className="eyebrow">Error 404</p>
    </div>
    <h1 id="nf-title" className="text-h1 text-ink">
      This page is not here
    </h1>
    <p className="text-lead max-w-md">The address may be old or mistyped. The home page has links to everything.</p>
    <ButtonLink href={to('/')} arrow="→">
      Go to Home
    </ButtonLink>
  </section>
)
