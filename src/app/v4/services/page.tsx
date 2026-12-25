import type { Metadata } from 'next'
import { quote } from '@/v4/links'
import { Process } from '@/v4/sections/Process'
import { Guides, Standards } from '@/v4/sections/ServiceGuides'
import { Services } from '@/v4/sections/Services'
import { StartProject } from '@/v4/sections/StartProject'
import { ButtonLink } from '@/v4/ui/Button'
import { PageIntro } from '@/v4/ui/PageIntro'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Painting, wood polishing, waterproofing, interior works, wallpaper and carpenter work in Coimbatore.',
}

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="What we do"
        title="Painting, Polish and Protection"
        paint="Protection"
        text="What we use, how we apply it and where it works best, so you can choose with confidence."
      >
        <ButtonLink href={quote()} arrow="→">
          Get a Quote
        </ButtonLink>
      </PageIntro>
      <Services />
      <Guides />
      <Standards />
      <Process />
      <StartProject
        title="Get a quote with"
        amber="expert advice"
        text="Looking for quality and affordable painting services and interiors for your next project? Let us know."
        button="Contact Us"
      />
    </>
  )
}
