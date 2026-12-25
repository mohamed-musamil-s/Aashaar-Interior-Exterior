'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useRef, useState } from 'react'
import { site } from '@/content/site'
import { LetterForm } from '../form/LetterForm'
import { PaintCan } from '../motion/can/PaintCan'
import { services } from '../services'
import { Unfold } from '../motion/Unfold'
import { ButtonLink } from '../ui/Button'
import { Heading } from '../ui/Heading'
import { MapCard } from '../ui/MapCard'

const HINTS = [
  'Three answers mix this paint.',
  'Colour in. Now it needs stirring.',
  'Nearly mixed. One answer left.',
  'Mixed. Send it to close the lid.',
]
const details = [
  ['Phone', site.phone, `tel:${site.tel}`],
  ['Email', site.email, `mailto:${site.email}`],
]
const look = {
  home: {
    title: 'Let’s talk about your space',
    lead: 'Fill in the gaps. Your message opens in your own WhatsApp or email, ready to send.',
  },
  page: {
    title: 'Contact us about your space',
    lead: 'Tell us what needs painting, polishing or protecting. The more you share, the better our first answer will be.',
  },
}

/**
 * A can of paint in 3D, a letter to fill in and the office map, in one row (below 80rem the can sits above the other two).
 * The three main answers pour in the colour and stir it, and sending the enquiry closes the lid. The letter is written in
 * line by line and the map swings open (`.letter` and `.map-leaf` in v4.css).
 */
function Parts({ page, service = '' }: { page: boolean; service?: string }) {
  const [answers, setAnswers] = useState(0)
  const [closed, setClosed] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const { title, lead } = page ? look.page : look.home

  const progress = useCallback((count: number, ready: boolean) => {
    setAnswers(count)
    setClosed(ready)
    // On smaller screens the can is above the form: bring it into view to see it close.
    if (ready && matchMedia('(width < 80rem)').matches) stage.current?.scrollIntoView({ block: 'start' })
  }, [])

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative isolate overflow-clip bg-ink text-mist [--gutter:clamp(2.5rem,12vw-7rem,10rem)]"
    >
      <div className="xl:grid xl:min-h-[56rem] xl:grid-cols-[minmax(0,1fr)_auto]">
        <div ref={stage} className="relative scroll-mt-20 max-xl:h-[24rem] max-sm:h-[21rem]">
          <PaintCan
            answers={answers}
            closed={closed}
            className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_55%,var(--color-blue),transparent)] xl:sticky xl:top-0 xl:h-svh xl:max-h-[62rem]"
          >
            <p
              aria-hidden
              className="absolute bottom-6 left-5 z-10 rounded-btn bg-ink px-4 py-2.5 text-sm leading-5 font-medium text-amber sm:left-10 lg:left-16 xl:bottom-12"
            >
              {closed ? 'Closed and ready to go.' : HINTS[answers]}
            </p>
          </PaintCan>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-ink/0 from-75% to-ink xl:bg-linear-to-r"
          />
        </div>
        <div className="flex flex-col justify-center gap-8 px-5 py-12 sm:px-10 lg:px-16 xl:px-(--gutter) xl:py-20">
          <Heading as={page ? 'h1' : 'h2'} id="contact-title" label="Contact" dark lead={lead}>
            {title}
          </Heading>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] xl:w-[clamp(54rem,50vw,80rem)]">
            <Unfold className="letter rounded-panel bg-white p-6 text-body sm:p-10 [&_:focus-visible]:outline-blue">
              <div id="quote" className="scroll-mt-28">
                <LetterForm key={service} service={service} onProgress={progress} />
              </div>
            </Unfold>
            <Unfold className="map-leaf">
              <MapCard className="h-full" />
            </Unfold>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-mist/20 px-5 py-8 sm:px-10 lg:px-16 xl:px-(--gutter)">
        <dl className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
          {details.map(([label, value, href]) => (
            <div key={label}>
              <dt className="text-sm leading-5 text-mist">{label}</dt>
              <dd className="mt-1 font-medium break-words text-white">
                <a href={href} className="inline-block py-1 underline-offset-4 hover:underline">
                  {value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <ButtonLink href={site.whatsapp} look="amber">
          Chat on WhatsApp
        </ButtonLink>
      </div>
    </section>
  )
}

/** `/contact?service=Wallpaper` arrives with that service already chosen. */
function Asked() {
  const asked = useSearchParams().get('service')
  return <Parts page service={services.find((s) => s.name === asked)?.name} />
}

export const Contact = ({ page = false }: { page?: boolean }) =>
  page ? (
    <Suspense fallback={<Parts page />}>
      <Asked />
    </Suspense>
  ) : (
    <Parts page={false} />
  )
