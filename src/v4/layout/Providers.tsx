'use client'

import { MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

/** For visitors who asked for less movement, everything that Motion slides in simply appears. */
export const Providers = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>
