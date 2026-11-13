import Link from 'next/link'
import { links } from '@/lib/links'

// Cypher's footer: the pages in large type on the left, small columns on the right.
export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <nav className="big" aria-label="Pages">
          <Link href="/">Personal</Link>
          <Link href="/merchant">Merchant</Link>
          <Link href="/care-fund">Care Fund</Link>
          <Link href="/help">Help</Link>
        </nav>
        <div className="col">
          <span className="tag">Zome</span>
          <a href={links.personal.start}>Get started</a>
          <a href={links.personal.signIn}>Sign in</a>
          <a href={links.merchant.dashboard}>Merchant dashboard</a>
        </div>
        <div className="col">
          <span className="tag">Legal</span>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <span className="sel">{links.support}</span>
        </div>
      </div>
      <div className="wrap legal-line">
        <span>© 2026 Zome Lab Technology Ltd · RC 9907281 · Lagos, Nigeria</span>
        <span>Payments are collected and held by licensed payment partners. Zome is not a bank.</span>
      </div>
    </footer>
  )
}
