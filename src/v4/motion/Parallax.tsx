import type { CSSProperties, ReactNode } from 'react'

/*
 * Movement that follows the scroll. The browser does it by itself (scroll-driven animations, `.drift` in v4.css), so it
 * stays smooth however busy the page is. Browsers without them, and visitors who asked for less movement, see it at rest.
 * No box between these and the page may have `overflow: hidden`, which counts as something that scrolls: use `clip`.
 */

/**
 * Photo that drifts inside its frame. It is made taller than the frame by `depth` (a share of the frame's height) at
 * each end, so no edge ever shows. The parent must be positioned and clip its overflow.
 */
export const ParallaxPhoto = ({ children, depth = 0.12 }: { children: ReactNode; depth?: number }) => (
  <div className="drift absolute inset-0">
    <div
      className="drift-y absolute inset-x-0"
      style={
        {
          insetBlock: `${-depth * 100}%`,
          '--from': `${(-depth / (1 + 2 * depth)) * 100}%`,
          '--to': `${(depth / (1 + 2 * depth)) * 100}%`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  </div>
)

/** Moves a block by `distance` px across the screen, for layers at different depths. Desktop only. */
export const Drift = ({ children, distance, className = '' }: { children: ReactNode; distance: number; className?: string }) => (
  <div className={`drift ${className}`}>
    <div
      className="drift-y max-lg:animate-none!"
      style={{ '--from': `${distance}px`, '--to': `${-distance}px` } as CSSProperties}
    >
      {children}
    </div>
  </div>
)
