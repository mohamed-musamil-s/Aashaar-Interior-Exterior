import { SERVICE_PAGES, to, type ServiceName } from '@/lib/routes'

export const menu = [
  { label: 'Home', href: to('/') },
  { label: 'About', href: to('/about') },
  { label: 'Works', href: to('/works') },
  { label: 'Services', href: to('/services') },
  { label: 'Contact', href: to('/contact') },
]

export const servicePage = (name: ServiceName) => to(SERVICE_PAGES[name])

/** The quote form, with a service already chosen. */
export const quote = (name?: ServiceName) => to(`/contact${name ? `?service=${encodeURIComponent(name)}` : ''}#quote`)

const SECTIONS: Record<string, string> = {
  'types-of-paints': servicePage('Painting Service'),
  'interior-exterior': servicePage('Painting Service'),
  'wooden-surface': servicePage('Wood Polishing'),
  waterproofing: servicePage('Water Proofing'),
  wallpaper: servicePage('Wallpaper'),
}
/** The content files link to the previous design. This is the matching page here. */
export function here(href: string) {
  const [, section] = href.split('/services#')
  return SECTIONS[section] ?? href.replace(/^\/v2/, to('/'))
}
