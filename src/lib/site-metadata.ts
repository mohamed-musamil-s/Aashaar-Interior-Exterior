import type { Metadata } from 'next'
import { site } from '@/content/site'

export const sharedMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Aashaar | Interior and exterior painting in Coimbatore', template: '%s | Aashaar' },
  description:
    'Painting, wood polishing, waterproofing, wallpaper and interior works in Coimbatore, with a 1-year service warranty.',
  openGraph: {
    type: 'website',
    siteName: 'Aashaar',
    locale: 'en_IN',
    images: [{ url: '/brand/aashaar_new.png', width: 510, height: 455, alt: 'Aashaar logo' }],
  },
}

/** The company, for search engines. */
export const business = {
  '@context': 'https://schema.org',
  '@type': 'HousePainter',
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/aashaar_new.png`,
  image: `${site.url}/brand/aashaar_new.png`,
  telephone: site.tel,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${site.address[0]}, Sukrawarpet`,
    addressLocality: 'Coimbatore',
    postalCode: '641001',
    addressCountry: 'IN',
  },
  sameAs: [site.instagram],
}
