import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'
const subscribe = (change: () => void) => {
  const query = matchMedia(QUERY)
  query.addEventListener('change', change)
  return () => query.removeEventListener('change', change)
}

/**
 * Whether the visitor asked for reduced motion. Unlike Motion's own hook, the first render always matches the page the
 * server sent, so React never has to build it again.
 */
export const useStill = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(QUERY).matches,
    () => false,
  )
