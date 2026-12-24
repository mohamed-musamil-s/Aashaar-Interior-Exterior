export const EASE = [0.22, 1, 0.36, 1] as const

/** Visitor asked for reduced motion: show everything at once, move nothing. */
export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A real mouse, not a finger. */
export const hasMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches
