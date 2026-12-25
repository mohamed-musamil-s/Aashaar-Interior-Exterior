import { ServiceBand } from '@/v3/motion/ServiceBand'
import { Approach } from '@/v3/sections/Approach'
import { BuildStory } from '@/v3/sections/BuildStory'
import { Contact } from '@/v3/sections/Contact'
import { Faq } from '@/v3/sections/Faq'
import { FeaturedWork } from '@/v3/sections/FeaturedWork'
import { Hero } from '@/v3/sections/Hero'
import { Process } from '@/v3/sections/Process'
import { Products } from '@/v3/sections/Products'
import { Range } from '@/v3/sections/Range'
import { Services } from '@/v3/sections/Services'
import { StartProject } from '@/v3/sections/StartProject'
import { Testimonials } from '@/v3/sections/Testimonials'
import { Why } from '@/v3/sections/Why'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceBand />
      <BuildStory />
      <div className="pt-14 sm:pt-18 lg:pt-24">
        <Approach />
      </div>
      <FeaturedWork />
      <Services />
      <Why />
      <StartProject />
      <Process />
      <Products />
      <Range />
      <div className="pt-14 sm:pt-18 lg:pt-24">
        <Testimonials />
      </div>
      <Faq />
      <Contact />
    </>
  )
}
