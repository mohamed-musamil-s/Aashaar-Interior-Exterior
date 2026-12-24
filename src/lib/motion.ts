export const EASE = [0.22, 1, 0.36, 1] as const
export const EASE_CSS = `cubic-bezier(${EASE})`

/** Visitor asked for reduced motion: show everything at once, move nothing. */
export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A real mouse, not a finger. */
export const hasMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches

/** How many 60 Hz frames fit in `gap` milliseconds. At most 4, so nothing jumps after a pause. */
export const beats = (gap: number) => Math.min(4, Math.max(0, gap) / (1000 / 60))

/**
 * The share of the distance to cover in this frame, for something that covers `share` of it on a 60 Hz screen.
 * It keeps hand-written motion at one speed on 60, 90, 120, 144 and 240 Hz screens. Motion and Anime.js already do this.
 */
export const follow = (share: number, gap: number) => 1 - (1 - share) ** beats(gap)
