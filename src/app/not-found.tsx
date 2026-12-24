import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <PageHero
      line="This page"
      paint="is not here"
      text="The address may be old or mistyped. The home page has links to everything."
    >
      <div data-in>
        <ButtonLink href="/">Go to Home</ButtonLink>
      </div>
    </PageHero>
  )
}
