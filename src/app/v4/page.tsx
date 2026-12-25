import { ServiceBand } from '@/v4/motion/ServiceBand'
import { Approach } from '@/v4/sections/Approach'
import { BuildStory } from '@/v4/sections/BuildStory'
import { Contact } from '@/v4/sections/Contact'
import { Faq } from '@/v4/sections/Faq'
import { FeaturedWork } from '@/v4/sections/FeaturedWork'
import { Hero } from '@/v4/sections/Hero'
import { Process } from '@/v4/sections/Process'
import { Products } from '@/v4/sections/Products'
import { Range } from '@/v4/sections/Range'
import { Services } from '@/v4/sections/Services'
import { StartProject } from '@/v4/sections/StartProject'
import { Testimonials } from '@/v4/sections/Testimonials'
import { Why } from '@/v4/sections/Why'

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
