'use client'

import { useInView } from 'motion/react'
import { useRef, useSyncExternalStore, type ReactNode } from 'react'

const never = () => () => {}

/**
 * Marks its content `wait` once scripts run and `seen` when it is in view. The movement itself is in v4.css. Without
 * scripts there is no mark, so everything simply shows.
 */
export function Unfold({ className, amount = 0.15, children }: { className: string; amount?: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const seen = useInView(root, { once: true, amount })
  const running = useSyncExternalStore(
    never,
    () => true,
    () => false,
  )
  return (
    <div ref={root} className={className} data-state={seen ? 'seen' : running ? 'wait' : undefined}>
      {children}
    </div>
  )
}
