import { page } from '@/lib/routes'
import Image from 'next/image'
import type { ReactNode } from 'react'
import strokeBand from '@/assets/img/stroke-band.webp'
import { QUALITY, type ImageName } from '@/lib/images'
import { ButtonLink } from './Button'
import { Photo } from './Photo'

type Props = { heading: ReactNode; text: string; button: string; photo: { name: ImageName; alt: string; focus?: string } }

export function CallToAction({ heading, text, button, photo }: Props) {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="cta-card">
          <Image className="cta-band" src={strokeBand} alt="" sizes="(max-width: 1000px) 230vw, 150vw" quality={QUALITY} />
          <div className="cta-copy">
            {heading}
            <p data-rise>{text}</p>
            <div data-rise>
              <ButtonLink href={page('/contact#quote')} look="amber">
                {button}
              </ButtonLink>
            </div>
          </div>
          <div className="cta-pic" data-wipe>
            <Photo {...photo} sizes="(max-width: 640px) 130vw, (max-width: 1000px) 110vw, (max-width: 1200px) 80vw, 60vw" />
          </div>
        </div>
      </div>
    </section>
  )
}
