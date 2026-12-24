import { ViewTransition } from 'react'
import { PageMotion } from '@/components/motion/PageMotion'

/** Unlike the layout, this is created afresh for every page, so entrances and scroll motion run each time. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <PageMotion>{children}</PageMotion>
    </ViewTransition>
  )
}
