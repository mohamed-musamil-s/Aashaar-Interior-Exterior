import Image from 'next/image'
import type { ReactNode } from 'react'
import strokeCorner from '@/assets/img/stroke-corner.webp'
import strokeRight from '@/assets/img/stroke-right.webp'
import { QUALITY } from '@/lib/images'

/** Two-line page title: a plain line, then the coloured italic one. */
export function HeroTitle({ line, paint }: { line: string; paint: string }) {
  return (
    <h1>
      <span className="ln">
        <span>{line}</span>
      </span>{' '}
      <em className="ln paint">
        <span>{paint}</span>
      </em>
    </h1>
  )
}

export function PaintStroke({ corner }: { corner: 'tl' | 'tr' | 'bl' }) {
  return (
    <Image
      className={`stroke ${corner}`}
      src={corner === 'tr' ? strokeRight : strokeCorner}
      alt=""
      sizes="40vw"
      quality={QUALITY}
      loading="eager"
    />
  )
}

type Props = { line: string; paint: string; text: string; centred?: boolean; children?: ReactNode }

export function PageHero({ line, paint, text, centred, children }: Props) {
  return (
    <section className={centred ? 'mini mid-hero' : 'mini'}>
      <div className="peaks" aria-hidden="true">
        <svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMin slice">
          <path d="M-60 760 390 60Q460 -40 530 60L980 760H730L515 400Q460 320 405 400L190 760Z" />
          <path d="M760 760 1090 200Q1150 110 1210 200L1540 760H1330L1200 540Q1150 470 1100 540L970 760Z" />
        </svg>
      </div>
      <PaintStroke corner="tr" />
      {centred && <PaintStroke corner="bl" />}
      <div className="wrap">
        <HeroTitle line={line} paint={paint} />
        <p className="lede" data-in>
          {text}
        </p>
        {children}
      </div>
    </section>
  )
}
