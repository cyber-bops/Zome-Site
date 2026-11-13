import type { Metadata, Viewport } from 'next'
import './fonts.css'
import './globals.css'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Reveals } from '@/components/Reveals'

export const metadata: Metadata = {
  metadataBase: new URL('https://myzome.app'),
  title: { default: 'Zome · Money kept for your care', template: '%s · Zome' },
  description: 'Save in Care Purse, pay clinics, pharmacies and labs with your PIN, and raise money for big bills with Care Fund. For merchants: get paid for care with a six-digit code.',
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
      </body>
    </html>
  )
}
