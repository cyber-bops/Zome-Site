import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { loadLegal } from '@/lib/legal'

export const metadata: Metadata = { title: 'Terms of Service', description: 'The agreement between you and Zome Lab Technology Ltd: Care Purse, Care Fund, and what each of us is responsible for.' }

export default function Terms() {
  return <LegalPage doc={loadLegal('TERMS-OF-SERVICE.md')} other={{ href: '/privacy', label: 'Read the Privacy Policy' }}
    intro="The agreement between you and Zome. We’ve written it to be read: plain words, short sections, and the parts about your money in full." />
}
