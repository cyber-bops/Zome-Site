import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { loadLegal } from '@/lib/legal'

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What Zome holds about you, why, where it is, who else sees it, how long it is kept and what you can make us do.' }

export default function Privacy() {
  return <LegalPage doc={loadLegal('PRIVACY-POLICY.md')} other={{ href: '/terms', label: 'Read the Terms of Service' }}
    intro="What we hold about you, why we hold it, where it is, who else sees it, how long we keep it, and what you can make us do." />
}
