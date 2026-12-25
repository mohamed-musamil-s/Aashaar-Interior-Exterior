import type { Metadata } from 'next'
import { BeforeAfter } from '@/v4/sections/BeforeAfter'
import { Gallery } from '@/v4/sections/Gallery'
import { StartProject } from '@/v4/sections/StartProject'
import { PageIntro } from '@/v4/ui/PageIntro'

export const metadata: Metadata = {
  title: 'Our works',
  description: 'Painting, wood polishing, waterproofing and interior projects by Aashaar, with before and after photos.',
}

export default function WorksPage() {
  return (
    <>
      <PageIntro
        label="Our works"
        title="Our Works, Before and After"
        paint="Before and After"
        text="Doors, roofs, homes and shops we have painted, polished and protected. Drag the photos to see the change."
      />
      <BeforeAfter />
      <Gallery />
      <StartProject />
    </>
  )
}
