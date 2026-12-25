import type { Metadata, Viewport } from 'next'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { bricolage } from '@/lib/font'
import { business, sharedMetadata } from '@/lib/site-metadata'
import { Footer } from '@/v3/layout/Footer'
import { Header } from '@/v3/layout/Header'
import { Providers } from '@/v3/layout/Providers'
import { QuickHelp } from '@/v3/layout/QuickHelp'
import { quote } from '@/v3/links'
import '@/v3/v3.css'

export const metadata: Metadata = sharedMetadata
export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: LayoutProps<'/v3'>) {
  return (
    <html lang="en" className={bricolage.variable} data-scroll-behavior="smooth">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
        {/* Content that slides in starts hidden, so without scripts it is shown straight away */}
        <noscript>
          <style>{`[style*='opacity:0'],[data-word]{opacity:1!important;transform:none!important}[style*='clip-path']{clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only z-[70] rounded-btn bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Header />
          <aside aria-label="Current offer" className="on-dark pt-(--header-h)">
            <SmartLink
              href={quote()}
              className="flex h-(--offer-h) items-center justify-center gap-2 bg-ink px-5 text-sm leading-5 text-white hover:[&>u]:text-amber"
            >
              <span>{site.offer.label}</span>
              <b className="text-amber">{site.offer.value}</b>
              <span className="max-sm:hidden">{site.offer.text}</span>
              <u className="ml-2 font-semibold underline-offset-4">{site.offer.cta}</u>
            </SmartLink>
          </aside>
          <main id="main" tabIndex={-1} className="overflow-x-clip bg-white outline-none">
            {children}
          </main>
          <Footer />
          <QuickHelp />
        </Providers>
      </body>
    </html>
  )
}
