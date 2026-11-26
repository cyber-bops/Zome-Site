import Link from 'next/link'
import { links } from '@/lib/links'
import { Mark } from './Mark'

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
        <div className="foot-brand">
          <Link href="/" className="foot-logo" aria-label="Zome home"><Mark /><span>Zome</span></Link>
          <p>Healthcare money, made simple: save for care, pay any clinic, pharmacy or lab, and get paid by patients and HMOs.</p>
          <div className="foot-social">
            <a href={links.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Zome on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" /></svg>
            </a>
            <a href={links.social.x} target="_blank" rel="noopener noreferrer" aria-label="Zome on X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h4.6l4 5.6L17.2 4H20l-6.1 7.2L20.5 20h-4.6l-4.3-6-5 6H4l6.4-7.6z" fill="currentColor" /></svg>
            </a>
            <a href={`mailto:${links.support}`} aria-label="Email Zome support">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M4.5 7.5l7.5 5.5 7.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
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
