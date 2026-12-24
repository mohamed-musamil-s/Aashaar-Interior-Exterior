import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/works', '/services', '/contact'].map((path) => ({ url: site.url + path }))
}
