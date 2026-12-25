import { useSyncExternalStore } from 'react'
import { LIFTED } from '@/lib/splash'

const subscribe = (change: () => void) => {
  addEventListener(LIFTED, change)
  return () => removeEventListener(LIFTED, change)
}

/** Whether the page can be seen: false until the scripts run, and while the splash screen covers it. */
export const useLifted = () =>
  useSyncExternalStore(
    subscribe,
    () => {
      const { classList } = document.documentElement
      return !classList.contains('intro-on') || classList.contains('opening')
    },
    () => false,
  )

/** Motion props for the parts at the top of a page, which come in one after another once the page can be seen. */
export function useEnter() {
  const lifted = useLifted()
  return (delay: number, y = 28) => ({
    initial: { opacity: 0, y },
    animate: lifted ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  })
}
