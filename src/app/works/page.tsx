import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { ProjectCallToAction } from '@/components/ui/ProjectCallToAction'
import { BeforeAfter } from '@/components/works/BeforeAfter'
import { Gallery } from '@/components/works/Gallery'

export const metadata: Metadata = {
  title: 'Our works',
  description: 'Painting, wood polishing, waterproofing and interior projects by Aashaar, with before and after photos.',
}

export default function WorksPage() {
  return (
    <>
      <PageHero
        line="Our Works,"
        paint="Before and After"
        text="Doors, roofs, homes and shops we have painted, polished and protected. Drag the photos to see the change."
      />
      <BeforeAfter />
      <Gallery />
      <ProjectCallToAction />
    </>
  )
}
