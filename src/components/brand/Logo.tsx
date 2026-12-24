import type { Ref } from 'react'
import { publicFile } from '@/lib/public-file'

const FULL = { x: 0, y: 0, width: 510, height: 455 }
// Where each letter of the wordmark sits in the original file: [left, width]
const LETTERS = [
  [31, 58],
  [94, 60],
  [161, 51],
  [224, 51],
  [285, 59],
  [349, 60],
  [418, 54],
]

/**
 * The original logo, never redrawn. `whole` is the untouched file. `parts` are exact pixel cut-outs of it,
 * shown only while the logo is being painted (see play-logo.ts).
 */
export function Logo({ id, className, ref }: { id: string; className: string; ref?: Ref<SVGSVGElement> }) {
  const strokes = [
    { file: 'logo-a1', d: 'M70 330 186 74Q193 60 200 74L330 330' },
    { file: 'logo-a2', d: 'M210 290 306 76Q312 62 318 76L450 330' },
    { file: 'logo-arrow', d: 'M120 285C230 278 350 215 446 58' },
  ]
  return (
    <svg ref={ref} className={`logo ${className}`} viewBox="30 44 442 366" role="img" aria-label="Aashaar">
      <defs>
        {strokes.map(({ file, d }) => (
          <mask key={file} id={`${id}-${file}`} maskUnits="userSpaceOnUse" {...FULL}>
            <path data-draw={file === 'logo-arrow' ? 'arrow' : 'a'} d={d} pathLength="1" />
          </mask>
        ))}
        {LETTERS.map(([x, width], i) => (
          <clipPath key={x} id={`${id}-letter${i}`}>
            <rect x={x} y="312" width={width} height="100" />
          </clipPath>
        ))}
      </defs>
      <g className="parts">
        {strokes.map(({ file }) => (
          <g key={file} mask={`url(#${id}-${file})`}>
            <image href={publicFile(`/brand/${file}.png`)} width="510" height="455" />
          </g>
        ))}
        {LETTERS.map(([x], i) => (
          <g key={x} clipPath={`url(#${id}-letter${i})`}>
            <g data-letter>
              <image href={publicFile('/brand/logo-text.png')} width="510" height="455" />
            </g>
          </g>
        ))}
      </g>
      <g className="whole">
        <image href={publicFile('/brand/aashaar_new.png')} width="510" height="455" />
      </g>
    </svg>
  )
}
