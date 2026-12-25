import type { Metadata } from 'next'
import { yearsOfExperience } from '@/content/site'
import { quote } from '@/v4/links'
import { Beliefs, VisionMission } from '@/v4/sections/Beliefs'
import { Feedback } from '@/v4/sections/Feedback'
import { Benefits } from '@/v4/sections/Benefits'
import { Range } from '@/v4/sections/Range'
import { StartProject } from '@/v4/sections/StartProject'
import { Story } from '@/v4/sections/Story'
import { WallSteps } from '@/v4/sections/WallSteps'
import { Promises, Why } from '@/v4/sections/Why'
import { ButtonLink } from '@/v4/ui/Button'
import { PageIntro } from '@/v4/ui/PageIntro'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'How Aashaar Trading and Services grew from house painting to complete interiors in Coimbatore, how we work, and what customers say.',
}

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About us"
        title="We Are Aashaar, Painters First"
        paint="Painters First"
        text="Aashaar Trading and Services paints, polishes and waterproofs homes and shops in Coimbatore, and designs their interiors too."
        facts={[
          ['Projects', '200+'],
          ['Clients', '180+'],
          ['Years of experience', String(yearsOfExperience)],
        ]}
      >
        <ButtonLink href={quote()} arrow="→">
          Get a Quote
        </ButtonLink>
      </PageIntro>
      <Beliefs />
      <Story />
      <VisionMission />
      <WallSteps />
      <div className="pt-14 sm:pt-18 lg:pt-24">
        <Why />
        <Promises />
        <Benefits />
      </div>
      <Range />
      <div className="pt-14 sm:pt-18 lg:pt-24">
        <Feedback />
      </div>
      <StartProject
        title="Have a wall, a room or a whole house"
        amber="in mind?"
        text="Tell us what you need and we will help you choose the right paint, finish and colour."
        button="Get a Quote"
      />
    </>
  )
}
