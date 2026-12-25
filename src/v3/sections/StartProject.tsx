import { quote } from '../links'
import { GrowingPlots } from '../motion/GrowingPlots'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

/** Full-width call to action over a plan of the town, whose houses rise where the mouse passes. */
export function StartProject({
  title = 'Start your project with',
  amber = 'Aashaar',
  text = 'Looking for quality, affordable painting and interiors for your next project? If you need any industrial solution, we are available for you too.',
  button = 'Let us know',
}: {
  title?: string
  amber?: string
  text?: string
  button?: string
}) {
  return (
    <section aria-labelledby="start-title" className="on-dark relative isolate overflow-hidden bg-ink">
      <GrowingPlots className="absolute inset-y-0 right-0 -z-10 h-full w-full mask-[linear-gradient(to_bottom,transparent_38%,#000_62%)] lg:w-[58%] lg:mask-[linear-gradient(to_right,transparent,#000_32%)]" />
      <div className="wrap pt-14 pb-72 sm:pt-18 lg:flex lg:min-h-[30rem] lg:items-center lg:py-20">
        <Reveal className="max-w-[31rem]">
          <h2 id="start-title" className="text-h2 text-balance text-white">
            {title} <span className="text-amber">{amber}</span>
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-7 text-pretty text-mist">{text}</p>
          <ButtonLink href={quote()} look="amber" arrow="→" className="mt-8 min-h-14! px-9! text-base!">
            {button}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
