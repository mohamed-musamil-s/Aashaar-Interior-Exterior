import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Intro } from '@/components/brand/Intro'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { QuickContact } from '@/components/layout/QuickContact'
import { Cursor } from '@/components/motion/Cursor'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import './globals.css'

const poppins = localFont({
  variable: '--font-poppins',
  src: [
    { path: '../assets/fonts/poppins-latin-400-normal.woff2', weight: '400' },
    { path: '../assets/fonts/poppins-latin-500-normal.woff2', weight: '500' },
    { path: '../assets/fonts/poppins-latin-600-normal.woff2', weight: '600' },
    { path: '../assets/fonts/poppins-latin-600-italic.woff2', weight: '600', style: 'italic' },
  ],
})

export const metadata: Metadata = {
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

export const viewport: Viewport = { themeColor: '#11284b' }

/**
 * Runs before the first paint. `js` lets animated elements start hidden; `intro-on` plays the logo on a first visit.
 * If the page's scripts have not started after 6 seconds, both are removed so everything is readable.
 */
const beforePaint = `(function(r){r.classList.add('js');try{if(!sessionStorage.intro&&!matchMedia('(prefers-reduced-motion: reduce)').matches)r.classList.add('intro-on')}catch(e){}setTimeout(function(){if(!('ready' in r.dataset))r.classList.remove('js','intro-on')},6000)})(document.documentElement)`

const business = {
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

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Intro />
        <aside aria-label="Current offer">
          <SmartLink className="offer" href="/contact#quote">
            <span>{site.offer.label}</span>
            <b>{site.offer.value}</b>
            <span className="w">{site.offer.text}</span>
            <u>{site.offer.cta}</u>
          </SmartLink>
        </aside>
        <Header />
        {children}
        <Footer />
        <QuickContact />
        <Cursor />
      </body>
    </html>
  )
}
