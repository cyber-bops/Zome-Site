import Link from 'next/link'
import { links } from '@/lib/links'
import { ZomeLogo } from './Mark'

type Item = { label: string; href: string; out?: boolean }

const COLUMNS: { title: string; items: Item[] }[] = [
  { title: 'Personal', items: [
    { label: 'Care Purse', href: '/#purse' },
    { label: 'Cards', href: '/#cards' },
    { label: 'Care Fund', href: '/care-fund' },
    { label: 'Get Zome', href: links.personal.start, out: true },
    { label: 'Sign in', href: links.personal.signIn, out: true },
  ] },
  { title: 'Enterprise', items: [
    { label: 'Zome for Teams', href: '/enterprise' },
    { label: 'How it works', href: '/enterprise#how' },
    { label: 'Get started', href: links.teams.start, out: true },
    { label: 'Sign in', href: links.teams.signIn, out: true },
  ] },
  { title: 'Help', items: [
    { label: 'Help centre', href: '/help' },
    { label: 'Email us', href: `mailto:${links.support}` },
    { label: 'Privacy requests', href: `mailto:${links.privacy}` },
  ] },
  { title: 'Legal', items: [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Care Fund terms', href: '/terms#9-care-fund' },
    { label: 'Organisation Agreement', href: '/organisation-agreement' },
  ] },
  { title: 'Follow', items: [
    { label: 'Instagram', href: links.social.instagram, out: true },
    { label: 'X', href: links.social.x, out: true },
    { label: 'LinkedIn', href: links.social.linkedin, out: true },
  ] },
]

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap foot">
        {COLUMNS.map(c => (
          <nav key={c.title} className="col" aria-label={c.title}>
            <h2>{c.title}</h2>
            {c.items.map(i => i.out || !i.href.startsWith('/')
              ? <a key={i.label} href={i.href} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{i.label}</a>
              : <Link key={i.label} href={i.href}>{i.label}</Link>)}
          </nav>
        ))}
      </div>
      <div className="wrap foot-word" aria-hidden="true"><ZomeLogo className="zl" /></div>
      <div className="wrap legal-line">
        <span>© 2026 Zome Lab Technology Ltd · Lagos, Nigeria</span>
        <span>Payments are collected and held by licensed payment partners. Zome is not a bank, and not an insurer: health cover is provided by a licensed HMO.</span>
      </div>
    </footer>
  )
}
