import { CallToAction } from './CallToAction'
import { RiseHeading } from './RiseHeading'

/** The closing banner shared by Home and Works. */
export function ProjectCallToAction() {
  return (
    <CallToAction
      heading={<RiseHeading before="Looking for quality, affordable painting and interiors for your" strong="next project?" />}
      text="If you need any industrial solution, we are available for you too."
      button="Let us know"
      photo={{ name: 'room-lamp', alt: 'Freshly painted white wall with a lamp and a black chair', focus: '10% 50%' }}
    />
  )
}
