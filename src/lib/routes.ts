/**
 * The parent address of every page: /v4, /v4/about and so on. It is also the name of the folder in src/app.
 * The previous design stays at /v2.
 */
export const PARENT = '/v4'
const PREVIOUS = '/v2'

const at = (parent: string) => (path: string) => parent + path.replace(/^\/(?=#|$)/, '')

/** The full address of a page, with or without a section: to('/contact#quote') is /v4/contact#quote. */
export const to = at(PARENT)

/** The same for the previous design. */
export const page = at(PREVIOUS)

/** The pages both designs have. Visitors who open one without the parent address are sent to it. */
export const PAGES = ['/', '/about', '/works', '/services', '/contact'] as const

/** Every page of the current design */
export const ALL_PAGES = () => [...PAGES, ...Object.values(SERVICE_PAGES)]

/** One page for each service, in the order they are listed. */
export const SERVICE_PAGES = {
  'Painting Service': '/services/painting',
  'Wood Polishing': '/services/wood-polishing',
  'Water Proofing': '/services/waterproofing',
  'Interior Works': '/services/interior-works',
  Wallpaper: '/services/wallpaper',
  'Carpenter Work': '/services/carpenter-work',
} as const
export type ServiceName = keyof typeof SERVICE_PAGES

/** Addresses of the previous website, so old links and search results keep working. */
export const MOVED = {
  '/index.html': '/',
  '/about.html': '/about',
  '/products.html': '/#products',
  '/works.html': '/works',
  '/gallery.html': '/works#gallery',
  '/service.html': '/services',
  '/contact.html': '/contact',
}

/** Whether a link leads to the page that is open. Some servers add a slash to the end of the address. */
export const isOpen = (href: string, path: string) => href === path.replace(/(.)\/$/, '$1')
