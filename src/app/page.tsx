import { About } from '@/components/home/About'
import { Benefits } from '@/components/home/Benefits'
import { Hero } from '@/components/home/Hero'
import { Products } from '@/components/home/Products'
import { Reviews } from '@/components/home/Reviews'
import { Services } from '@/components/home/Services'
import { VisionMission } from '@/components/home/VisionMission'
import { WhyUs } from '@/components/home/WhyUs'
import { ProjectCallToAction } from '@/components/ui/ProjectCallToAction'
import { yearsOfExperience } from '@/content/site'

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Passed in, so it always matches the number in the hero */}
      <About years={yearsOfExperience} />
      <VisionMission />
      <WhyUs />
      <Services />
      <Products />
      <Benefits />
      <Reviews />
      <ProjectCallToAction />
    </>
  )
}
