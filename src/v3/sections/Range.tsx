import { SmartLink } from '@/components/ui/SmartLink'
import { range } from '@/content/about'
import { here, servicePage } from '../links'
import { ParallaxPhoto } from '../motion/Parallax'
import { RiseText } from '../motion/RiseText'
import { Rule } from '../ui/Heading'
import { Pic } from '../ui/Pic'
import { Reveal } from '../ui/Reveal'

/** Everything the company takes on, on a navy band beside a photo with a slanted edge. */
export function Range() {
  return (
    <section aria-labelledby="range-title" className="on-dark relative overflow-hidden bg-ink text-white lg:min-h-[30rem]">
      <div className="wrap relative grid gap-10 py-14 sm:py-18 lg:min-h-[30rem] lg:grid-cols-[1fr_1fr] lg:py-24">
        <div className="flex flex-col justify-between gap-10 lg:pr-[10%]">
          <div>
            <h2 id="range-title" className="text-h1 text-balance text-white">
              <RiseText text="Everything we take on" />
            </h2>
            <Rule className="mt-6" />
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {range.map((r, i) => (
              <Reveal as="li" key={r.t} delay={(i % 4) * 0.05} className="border-b border-ink-500">
                <SmartLink
                  href={r.t.startsWith('Interior') ? servicePage('Interior Works') : here(r.href)}
                  className="flex h-full items-center py-4 text-lg leading-6 font-medium transition-colors hover:text-amber"
                >
                  {r.t}
                </SmartLink>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative h-56 overflow-hidden sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%] lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
        <ParallaxPhoto depth={0.18}>
          <Pic name="water-crew" alt="Two workers coating a roof together" sizes="(min-width: 1024px) 90vw, 130vw" />
        </ParallaxPhoto>
      </div>
    </section>
  )
}
