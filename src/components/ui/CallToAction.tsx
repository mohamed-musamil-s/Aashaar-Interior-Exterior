import type { ReactNode } from 'react'
import type { ImageName } from '@/lib/images'
import { ButtonLink } from './Button'
import { Photo } from './Photo'

type Props = { heading: ReactNode; text: string; button: string; photo: { name: ImageName; alt: string; focus?: string } }

export function CallToAction({ heading, text, button, photo }: Props) {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="cta-card">
          <div className="cta-copy">
            {heading}
            <p>{text}</p>
            <ButtonLink href="/contact#quote" look="amber">
              {button}
            </ButtonLink>
          </div>
          <div className="cta-pic" data-wipe>
            <Photo {...photo} sizes="(max-width: 640px) 130vw, (max-width: 1000px) 110vw, (max-width: 1500px) 60vw, 800px" />
          </div>
        </div>
      </div>
    </section>
  )
}
