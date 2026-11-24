import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <main className="wrap page-hero nf">
      <span className="tag">404</span>
      <h1 className="h1">We can’t find that page.</h1>
      <p className="lead">It may have moved. Go back home, or find answers in Help.</p>
      <div className="go"><Link className="pill-btn" href="/"><span className="dot" />Home</Link><Link className="ulink" href="/help">Help</Link></div>
    </main>
  )
}
