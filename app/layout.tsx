import type { Metadata, Viewport } from 'next'
import './fonts.css'
import './globals.css'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Reveals } from '@/components/Reveals'
import { CF_BEACON_TOKEN } from '@/lib/analytics'

export const metadata: Metadata = {
  metadataBase: new URL('https://myzome.app'),
  title: { default: 'Zome · Care, without the scramble', template: '%s · Zome' },
  description: 'One card for health savings and hospital cover. Pay any clinic, pharmacy or lab. Zome for Teams covers everyone you look after.',
  openGraph: { siteName: 'Zome', type: 'website', locale: 'en_NG' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0C0A0B' }


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-tight-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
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
