import Link from 'next/link'
import { links } from '@/lib/links'

type Item = { label: string; href: string; out?: boolean; tab?: boolean }

// The footer's link columns: a bold heading over plain links. Links that leave the
// site (the web app, the merchant dashboard, social accounts) carry a small ↗.
const COLUMNS: { title: string; items: Item[] }[] = [
  { title: 'Personal', items: [
    { label: 'How it works', href: '/#stage' },
    { label: 'Care Fund', href: '/care-fund' },
    { label: 'Get started', href: links.personal.start, out: true },
    { label: 'Sign in', href: links.personal.signIn, out: true },
  ] },
  { title: 'Merchant', items: [
    { label: 'For healthcare businesses', href: '/merchant' },
    { label: 'Get started', href: links.merchant.start, out: true },
    { label: 'Sign in', href: links.merchant.signIn, out: true },
  ] },
  { title: 'Help', items: [
    { label: 'Help centre', href: '/help' },
    { label: 'Care Purse questions', href: '/help#personal' },
    { label: 'Care Fund questions', href: '/help#care-fund' },
    { label: 'Merchant questions', href: '/help#merchants' },
    { label: 'Contact support', href: `mailto:${links.support}` },
  ] },
  { title: 'Company', items: [
    { label: 'Contact', href: `mailto:${links.support}` },
    { label: 'Instagram', href: links.social.instagram, out: true, tab: true },
    { label: 'X', href: links.social.x, out: true, tab: true },
  ] },
  { title: 'Legal', items: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Care Fund terms', href: '/terms#5-care-fund' },
    { label: 'Privacy requests', href: `mailto:${links.privacy}` },
  ] },
]

const Out = () => (
  <svg className="out" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        {COLUMNS.map(c => (
          <nav key={c.title} className="col" aria-label={c.title}>
            <h2>{c.title}</h2>
            {c.items.map(i => i.href.startsWith('/') && !i.out
              ? <Link key={i.label} href={i.href}>{i.label}</Link>
              : <a key={i.label} href={i.href} {...(i.tab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{i.label}{i.out && <> <Out /></>}</a>)}
          </nav>
        ))}
      </div>
      <div className="wrap legal-line">
        <span>© 2026 Zome Lab Technology Ltd · Lagos, Nigeria</span>
        <span>Payments are collected and held by licensed payment partners. Zome is not a bank.</span>
      </div>
    </footer>
  )
}
