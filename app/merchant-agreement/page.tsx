import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { loadLegal } from '@/lib/legal'

export const metadata: Metadata = { title: 'Merchant Services Agreement', description: 'The agreement between Zome and the hospitals, clinics, pharmacies and laboratories that receive payments, send claims and use Treasury on Zome.' }

export default function MerchantAgreement() {
  return <LegalPage doc={loadLegal('MERCHANT-SERVICES-AGREEMENT.md')} other={{ href: '/privacy', label: 'Read the Privacy Policy' }}
    intro="The agreement between Zome and the providers of care who use the Merchant dashboard: verification, payments and payouts, claims, Treasury and patient data." />
}
