import { page } from '@/lib/routes'
import type { Metadata, Viewport } from 'next'
import { Intro } from '@/components/brand/Intro'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { QuickContact } from '@/components/layout/QuickContact'
import { Cursor } from '@/components/motion/Cursor'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { business, sharedMetadata } from '@/lib/site-metadata'
import { bricolage } from '@/lib/font'
import { beforePaint } from '@/lib/splash'
import './globals.css'

/** Search engines are sent to the current design. */
export const metadata: Metadata = { ...sharedMetadata, robots: { index: false } }

export const viewport: Viewport = { themeColor: '#11284b' }

export default function RootLayout({ children }: LayoutProps<'/v2'>) {
  return (
    <html lang="en" className={bricolage.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint('intro') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Intro />
        <aside aria-label="Current offer">
          <SmartLink className="offer" href={page('/contact#quote')}>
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
