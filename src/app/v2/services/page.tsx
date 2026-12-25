import { page } from '@/lib/routes'
import type { Metadata } from 'next'
import { PaintTypes } from '@/components/services/PaintTypes'
import { Process } from '@/components/services/Process'
import { SectionLinks } from '@/components/services/SectionLinks'
import { Standards } from '@/components/services/Standards'
import { Wallpaper } from '@/components/services/Wallpaper'
import { WallPainting } from '@/components/services/WallPainting'
import { Waterproofing } from '@/components/services/Waterproofing'
import { WoodFinishes } from '@/components/services/WoodFinishes'
import { ButtonLink } from '@/components/ui/Button'
import { CallToAction } from '@/components/ui/CallToAction'
import { PageHero } from '@/components/ui/PageHero'
import { RiseHeading } from '@/components/ui/RiseHeading'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Types of paints, interior and exterior painting, wooden surface finishes, waterproofing and wallpaper.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        line="Painting, Polish and"
        paint="Protection"
        text="What we use, how we apply it and where it works best, so you can choose with confidence."
        centred
      >
        <div data-in>
          <ButtonLink href={page('/contact#quote')}>Get a Quote</ButtonLink>
        </div>
      </PageHero>
      {/* The sticky links leave the screen where this block ends */}
      <div>
        <SectionLinks />
        <PaintTypes />
        <WallPainting />
        <WoodFinishes />
        <Waterproofing />
        <Wallpaper />
      </div>
      <Standards />
      <Process />
      <CallToAction
        heading={<RiseHeading before="Get a quote with" strong="expert advice" />}
        text="Looking for quality and affordable painting services and interiors for your next project? Let us know."
        button="Contact Us"
        photo={{ name: 'water-crew', alt: 'Two workers rolling a coating over a rooftop' }}
      />
    </>
  )
}
