import { services as listed } from '@/content/home'
import type { IconName } from '@/components/ui/Icons'
import { SERVICE_PAGES, type ServiceName } from '@/lib/routes'
import { servicePage } from './links'

const icons: Record<ServiceName, IconName> = {
  'Painting Service': 'roller',
  'Wood Polishing': 'wood',
  'Water Proofing': 'water',
  'Interior Works': 'home',
  Wallpaper: 'wallpaper',
  'Carpenter Work': 'crew',
}

/** The six services in the order of content/home.ts, with their page and icon. */
export const services = listed.map(({ t, d, img, alt }) => {
  const name = t as ServiceName
  return { name, text: d, img, alt, icon: icons[name], href: servicePage(name), slug: SERVICE_PAGES[name].split('/')[2] }
})
export type Service = (typeof services)[number]

export const service = (name: ServiceName) => services.find((s) => s.name === name)!
