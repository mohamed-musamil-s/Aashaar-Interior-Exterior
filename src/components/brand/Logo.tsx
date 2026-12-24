import type { Ref } from 'react'

const BLUE = '#3470b1'
const AMBER = '#f0a733'
const A = 'M51.4 320.7H68.7L86.8 404.7H71.2L68.2 387.9H51.7L48.9 404.7H33.2ZM59.6 346.2 54.2 375.5H65.9L60.7 346.2Z'
const S =
  'M209.3 341.3 194.6 343.3C194.6 336.5 192.5 333 187.3 333C182.6 333 180.7 336.6 180.7 341.3C180.7 347 182.6 350 188 352.3C202 357.6 209.8 362.5 209.8 380.5C209.8 397 202 405.8 187 405.8C171 405.8 163.9 396.5 163.9 382.4L179.3 380.3C179.3 388 181.5 391.8 187 391.8C192 391.8 194.3 388 194.3 381.5C194.3 374 192 371.2 186 368.8C171.5 363 164.6 357.5 164.6 343C164.6 328 172.5 319 187.3 319C203 319 209.3 328 209.3 341.3Z'
const H = 'M227 320.7H243.1V354.3H257V320.7H273.1V404.7H257V368.9H243.1V404.7H227Z'
const R =
  'M421 320.7H445C459 320.7 467.7 329 467.7 345C467.7 356 464.5 363.3 457.8 367.2L469.3 404.7H453.2L443.5 371.2H437.2V404.7H421ZM437.2 334.3V357.5H443Q450.8 357.5 450.8 349V342.8Q450.8 334.3 443 334.3Z'
const ARROW =
  'M131.3 286.2 135.5 278C166 271.5 201 260 232.5 245.2C263 230 296 206.5 319 185.2C338 168 353 154 363 142.2C372 131 383 119 390 109.6Q391.6 107.2 389 106.8L378 105Q373.4 102.6 377.4 99.2L436.8 66.2Q442.6 65 442 70.6L421.9 138.2 416.4 124.2Q414.8 121.8 412.8 123.4C400 136.5 388 151 374.8 164C360 178 344 191 328.8 202.4C316 212.4 303 221.6 290 230.4C272 241.6 256 249.6 238.8 257.3C204 272.6 168 281.6 131.3 286.2Z'

/** Letters from left to right: shape, colour, and how far it is moved from where it was drawn. */
const LETTERS = [
  [A, BLUE, 0],
  [A, BLUE, 64.5],
  [S, '#000', 0],
  [H, '#000', 0],
  [A, AMBER, 255.2],
  [A, AMBER, 319.2],
  [R, '#000', 0],
] as const

/** Name, direction (x1 y1 x2 y2), then colour stops. All sampled from the original file. */
const GRADIENTS: [string, [number, number, number, number], [number, string][]][] = [
  [
    'sky',
    [222, 92, 166, 232],
    [
      [0, '#4fc4ca'],
      [0.42, '#40b8ce'],
      [0.68, '#2aabd2'],
      [1, '#1b9cd6'],
    ],
  ],
  [
    'sky-edge',
    [190, 60, 100, 292],
    [
      [0, '#63c8c4'],
      [0.45, '#6ac1d2'],
      [0.75, '#69bcdc'],
      [1, '#72bee5'],
    ],
  ],
  [
    'blue',
    [197, 0, 292, 0],
    [
      [0, '#2351a0'],
      [0.37, '#3060ac'],
      [0.56, '#396db5'],
      [1, '#417abf'],
    ],
  ],
  [
    'blue-edge',
    [0, 170, 0, 292],
    [
      [0, '#356fb4'],
      [1, '#4180c1'],
    ],
  ],
  [
    'green',
    [264, 0, 380, 0],
    [
      [0, '#13825a'],
      [0.2, '#2c8f61'],
      [0.5, '#479e67'],
      [1, '#68b870'],
    ],
  ],
  [
    'green-edge',
    [264, 0, 322, 0],
    [
      [0, '#2d9263'],
      [0.3, '#479869'],
      [0.68, '#79b38a'],
      [1, '#98cba2'],
    ],
  ],
  [
    'amber',
    [318, 0, 436, 0],
    [
      [0, '#e87c24'],
      [0.33, '#f1a225'],
      [0.48, '#f5b826'],
      [0.64, '#f2ac28'],
      [1, '#eb8a27'],
    ],
  ],
  [
    'amber-edge',
    [318, 175, 425, 292],
    [
      [0, '#f4c79b'],
      [0.75, '#f3b863'],
      [1, '#f2ac2f'],
    ],
  ],
]

/** The line a brush follows to paint each part. Used as a mask, and only while the logo is being painted. */
const STROKES = {
  a1: 'M70 330 186 74Q193 60 200 74L330 330',
  a2: 'M210 290 306 76Q312 62 318 76L450 330',
  arrow: 'M120 285C230 278 350 215 446 58',
}

/**
 * The Aashaar logo as vector shapes, traced over public/brand/aashaar_new.png so it stays sharp at any size.
 * Everything is in the page itself, so there is no file to wait for. play-logo.ts animates it.
 */
export function Logo({ id, className, ref }: { id: string; className: string; ref?: Ref<SVGSVGElement> }) {
  const fill = (name: string) => `url(#${id}-${name})`
  return (
    <svg ref={ref} className={`logo ${className}`} viewBox="30 44 442 366" role="img" aria-label="Aashaar">
      <defs>
        {GRADIENTS.map(([name, [x1, y1, x2, y2], stops]) => (
          <linearGradient key={name} id={`${id}-${name}`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
            {stops.map(([at, colour]) => (
              <stop key={at} offset={at} stopColor={colour} />
            ))}
          </linearGradient>
        ))}
        {Object.entries(STROKES).map(([name, d]) => (
          <mask key={name} id={`${id}-m-${name}`} maskUnits="userSpaceOnUse" x="0" y="0" width="510" height="455">
            <path data-draw={name} d={d} pathLength="1" />
          </mask>
        ))}
        <clipPath id={`${id}-arrow`}>
          <path d={ARROW} />
        </clipPath>
        <clipPath id={`${id}-line`}>
          <rect x="30" y="312" width="442" height="98" />
        </clipPath>
      </defs>

      <g data-part="arrow" style={{ '--mask': fill('m-arrow') } as React.CSSProperties}>
        <path d={ARROW} fill="#f98484" />
        <g clipPath={fill('arrow')} fill="#fd4545">
          <path d={ARROW} transform="translate(1.6 4)" />
          <path d="M425 100 445 60 425 145Z" />
        </g>
      </g>
      <g data-part="a2" style={{ '--mask': fill('m-a2') } as React.CSSProperties}>
        <path
          fill={fill('green')}
          d="M312.3 49.4 382 182.2C371.5 169.6 357.5 159.6 340.5 159.6C317 159.6 304.5 180 297.5 196.2C292.5 208 289 216.5 284.8 224.2L258 196 250 172Z"
        />
        <path fill={fill('green-edge')} d="M312.3 49.4 323 70.2 260 190 246 176Z" />
        <path
          fill={fill('amber-edge')}
          d="M317 169.2 370 170 382 182.2 440.3 290.6Q440.6 293.3 438 293.4C424 293.9 410 294.2 401 292.8C380 289.8 371 281 362.6 265.5L312 173.6Z"
        />
        <path
          fill={fill('amber')}
          d="M317.1 169.2C323 163.6 331 159.6 340.5 159.6C357.5 159.6 371.5 169.6 382 182.2L437.6 285.8C427 286.1 413 286.6 402 285.2C384 283 375.5 276.5 367 262.5Z"
        />
      </g>
      <g data-part="a1" style={{ '--mask': fill('m-a1') } as React.CSSProperties}>
        <path
          fill={fill('blue-edge')}
          d="M193 169.4 197 165.4 250 166 263.6 184 320.6 290Q321 292 318.4 292C305 292.6 288 293 276 291.2C261 289 251 278 240.5 258.5Z"
        />
        <path
          fill={fill('blue')}
          d="M197 165.4C204 159 213.5 155.6 225 155.6C243 155.6 254.5 168 263.6 184L317.6 284.8C305 285.2 291 285.5 278 284.4C262 282.5 252.5 273 244.5 257Z"
        />
        <path
          fill={fill('sky')}
          d="M192.6 47.3 263.6 184C254.5 168 243 155.6 225 155.6C205 155.6 190.5 168.5 181.3 185.5L127.8 295Q124.8 301 118.5 301H99C86 299.3 74 296 63.9 291.8Z"
        />
        <path fill={fill('sky-edge')} d="M191.5 50 205.3 76.5 87 298.3Q74 295.5 63.9 291.8Z" />
      </g>
      <g data-part="word" style={{ '--clip': fill('line') } as React.CSSProperties}>
        {LETTERS.map(([d, colour, x], i) => (
          <g key={i} data-letter>
            <path d={d} fill={colour} fillRule="evenodd" transform={x ? `translate(${x} 0)` : undefined} />
          </g>
        ))}
      </g>
    </svg>
  )
}
