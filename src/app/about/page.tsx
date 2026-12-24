import type { Metadata } from 'next'
import { AboutHero } from '@/components/about/AboutHero'
import { Aims } from '@/components/about/Aims'
import { Feedback } from '@/components/about/Feedback'
import { Promises } from '@/components/about/Promises'
import { Range } from '@/components/about/Range'
import { SignStory } from '@/components/about/SignStory'
import { Values } from '@/components/about/Values'
import { WallSteps } from '@/components/about/WallSteps'
import { CallToAction } from '@/components/ui/CallToAction'
import { RiseHeading } from '@/components/ui/RiseHeading'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'How Aashaar Trading and Services grew from house painting to complete interiors in Coimbatore, how we work, and what customers say.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Values />
      <SignStory />
      <Aims />
      <WallSteps />
      <Promises />
      <Range />
      <Feedback />
      <CallToAction
        heading={<RiseHeading before="Have a wall, a room or a whole house" strong="in mind?" />}
        text="Tell us what you need and we will help you choose the right paint, finish and colour."
        button="Get a Quote"
        photo={{ name: 'room-shelves', alt: 'Finished room with shelves and warm wooden furniture' }}
      />
    </>
  )
}
