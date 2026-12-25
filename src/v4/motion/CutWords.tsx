import type { CSSProperties } from 'react'
import { why } from '@/content/home'
import { Pic } from '../ui/Pic'
import { Unfold } from './Unfold'

const SIZES = '(min-width: 64rem) 24rem, 80vw'

/**
 * Security, quality and efficiency side by side, each a word cut through the white wall. The work is done once inside the
 * letters when they are seen: film is drawn over, wood is polished, a coat is painted from both sides. On small screens
 * the three are swiped through. Styles: `.cut` in v4.css.
 */
export const CutWords = () => (
  <Unfold className="cuts" amount={0.3}>
    <svg aria-hidden className="absolute size-0">
      {/* The shadow that the edge of the wall throws into the letters */}
      <filter id="cut-depth" x="0" y="0" width="100%" height="100%">
        <feOffset in="SourceAlpha" dx="2" dy="4" />
        <feGaussianBlur stdDeviation="2.5" result="wall" />
        <feComposite in="SourceAlpha" in2="wall" operator="out" result="inside" />
        <feFlood floodColor="#11284b" floodOpacity=".85" />
        <feComposite in2="inside" operator="in" />
      </filter>
    </svg>
    <div className="cut-list" role="group" aria-labelledby="why-title" tabIndex={0}>
      {why.map(({ t, img, before, alt, lead, points }, i) => (
        <article key={t} data-work={t.toLowerCase()} style={{ '--turn': i } as CSSProperties}>
          <h3 className="sr-only">{t}</h3>
          <div className="cut">
            <div className="cut-photo">
              <Pic name={img} alt={alt} sizes={SIZES} />
              <div className="cut-cover">{before && <Pic name={before} alt="" sizes={SIZES} />}</div>
              <i aria-hidden className="cut-edge" />
            </div>
            <span aria-hidden className="cut-word cut-depth">
              {t}
            </span>
            <span aria-hidden className="cut-word cut-wall">
              {t}
            </span>
          </div>
          <div className="cut-text">
            <p>{lead}</p>
            <dl>
              {points.map(([name, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}
    </div>
  </Unfold>
)
