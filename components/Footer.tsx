import Link from 'next/link'
import { links } from '@/lib/links'
import { Mark, Wordmark } from './Mark'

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
    { label: 'For businesses', href: '/merchant' },
    { label: 'HMO claims', href: '/merchant#claims' },
    { label: 'Treasury', href: '/merchant#treasury' },
    { label: 'Get started', href: links.merchant.start, out: true },
    { label: 'Sign in', href: links.merchant.signIn, out: true },
  ] },
  { title: 'Help', items: [
    { label: 'Help centre', href: '/help' },
    { label: 'FAQs', href: '/help#personal' },
    { label: 'Contact us', href: `mailto:${links.support}` },
  ] },
  { title: 'Legal', items: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Care Fund terms', href: '/terms#9-care-fund' },
    { label: 'Merchant Services Agreement', href: '/merchant-agreement' },
    { label: 'Privacy requests', href: `mailto:${links.privacy}` },
  ] },
  { title: 'Follow', items: [
    { label: 'Instagram', href: links.social.instagram, out: true, tab: true },
    { label: 'X', href: links.social.x, out: true, tab: true },
    { label: 'LinkedIn', href: links.social.linkedin, out: true, tab: true },
  ] },
]

const Out = () => (
  <svg className="out" viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        <div className="foot-brand">
          <Link href="/" className="foot-logo" aria-label="Zome home"><Mark /><Wordmark className="wm" /></Link>
          <p>Healthcare money, made simple: save for care, pay any clinic, pharmacy or lab, and get paid by patients and HMOs.</p>
        </div>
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
