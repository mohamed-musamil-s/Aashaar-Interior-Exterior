import { useSyncExternalStore } from 'react'
import { workFilters } from '@/content/works'

type Filter = (typeof workFilters)[number][0]
const CHANGE = 'filterchange'

const read = (): Filter => workFilters.find(([key]) => `#${key}` === location.hash)?.[0] ?? 'all'

const subscribe = (update: () => void) => {
  addEventListener('hashchange', update)
  addEventListener(CHANGE, update)
  return () => {
    removeEventListener('hashchange', update)
    removeEventListener(CHANGE, update)
  }
}

/** Keeps the chosen filter in the address, so /works#wood can be shared. */
export function useHashFilter() {
  const filter = useSyncExternalStore(subscribe, read, () => 'all' as Filter)
  const setFilter = (next: Filter) => {
    history.replaceState(history.state, '', next === 'all' ? location.pathname : `#${next}`)
    dispatchEvent(new Event(CHANGE))
  }
  return [filter, setFilter] as const
}
