import type { Metadata, Viewport } from 'next'
import './fonts.css'
import './globals.css'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Reveals } from '@/components/Reveals'
import { CF_BEACON_TOKEN } from '@/lib/analytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://myzome.app'),
  title: { default: 'Zome · Be ready for the cost of care', template: '%s · Zome' },
  description: 'Save for healthcare, pay clinics, pharmacies and labs from your Care Purse, and get help from family and friends with a Care Fund.',
  openGraph: { siteName: 'Zome', type: 'website', locale: 'en_NG' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#FFFFFF' }

// Before paint: the opening plays once a visit, and never for anyone who asks for less motion.
const BEFORE_PAINT = `try{if(sessionStorage.getItem('zome.intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){document.documentElement.classList.add('no-intro')}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT }} />
        <link rel="preload" href="/fonts/instrument-sans-400-600-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <Header />
        <div id="content">{children}</div>
        <Footer />
        <Reveals />
        {CF_BEACON_TOKEN && <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })} />}
      </body>
    </html>
  )
}
