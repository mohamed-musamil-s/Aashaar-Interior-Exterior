import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { ALL_PAGES, to } from '@/lib/routes'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES().map((path) => ({ url: site.url + to(path) }))
}
