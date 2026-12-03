import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { loadLegal } from '@/lib/legal'

export const metadata: Metadata = { title: 'Organisation Agreement', description: 'The agreement between Zome and the organisations that fund care for their members through Zome for Teams.' }

export default function OrganisationAgreement() {
  return <LegalPage doc={loadLegal('ORGANISATION-AGREEMENT.md')} other={{ href: '/privacy', label: 'Read the Privacy Policy' }}
    intro="The agreement between Zome and the organisations that fund care for their members through Zome for Teams: the pool, allowances, fees and members' privacy." />
}
