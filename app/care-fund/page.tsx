import type { Metadata } from 'next'
import Link from 'next/link'
import { GoldLines } from '@/components/GoldLines'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Care Fund',
  description: 'Raise money for a medical bill in minutes. Gifts are held for care and paid only to verified hospitals, clinics and pharmacies, and every payment is shown.',
}

// Care Fund, explained for organisers and givers, with the rules from Terms §11.
export default function CareFund() {
  return (
    <main className="carefund">
      <section className="wrap page-hero">
        <span className="tag">Care Fund</span>
        <h1 className="h1 rise"><span>When the bill is</span><span className="soft">bigger than the purse.</span></h1>
        <p className="lead fade">Raise money for someone’s medical care in minutes. Everyone gives by bank transfer, and every naira is paid straight to the hospital, clinic or pharmacy.</p>
        <div className="go fade">
          <a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a>
          <Link className="ulink" href="/terms#11-care-fund">The Care Fund terms <Arrow /></Link>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How it works</span></div>
        <div className="steps">
          <div className="fade"><span className="step">Start</span><h3>Tell the story</h3><p>Who it’s for, what the care is, and how much it costs. If it’s for someone else, they agree first.</p></div>
          <div className="fade"><span className="step">Share</span><h3>Family and friends give</h3><p>They give by bank transfer from any bank app. No Zome account needed, and each gets a receipt.</p></div>
          <div className="fade"><span className="step">Pay</span><h3>Pay the provider</h3><p>Pay the hospital, clinic or pharmacy whenever a bill is due, in parts if you need to. Never to a person.</p></div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Where it went</span></div>
        <div className="printer">
          <div>
            <h2 className="h2 rise"><span>Every naira</span><span>leaves a receipt</span></h2>
            <p className="lead fade">Givers see each payment the fund makes, on its page and by email: which provider, how much, and when.</p>
          </div>
          <Printer title="Mum’s knee surgery" sub={['CARE FUND · FOR NGOZI', 'OPENED 02 NOV 2026']}
            lines={[
              { label: '38 gifts', amount: '+₦496,000', gift: true },
              { label: 'Lagoon Hospital', note: 'Admission deposit', amount: '−₦100,000' },
              { label: 'Healing Hands Pharmacy', note: 'Prescription', amount: '−₦5,000' },
              { label: 'Clinix Diagnostics', note: 'Knee MRI', amount: '−₦65,000' },
              { label: 'Lagoon Hospital', note: 'Surgery, part payment', amount: '−₦250,000' },
            ]}
            totalLabel="HELD FOR CARE" total="₦76,000" foot="Paid only to verified providers" />
        </div>
      </section>

      <section className="dark">
        <GoldLines />
        <div className="wrap sect">
          <div className="sect-head"><span className="tag">Our promises</span></div>
          <div className="split">
            <h2 className="h2 rise"><span>Held for care.</span><span className="dim">Paid only to providers.</span></h2>
            <div className="rows">
              <div className="row"><h3>Never to a personal account</h3><p>Not the organiser’s, not the patient’s, not family’s. Only verified hospitals, clinics, labs and pharmacies.</p></div>
              <div className="row"><h3>Short of the target? It still helps</h3><p>Everything raised, less fees, still pays for the patient’s care.</p></div>
              <div className="row"><h3>Stopped funds go back to givers</h3><p>If Zome stops a fund, what’s left is returned to each giver’s bank account, in proportion to their gift, less the transfer fee.</p></div>
              <div className="row"><h3>Big gifts are checked</h3><p>Gifts of ₦500,000 or more ask for a full name and phone. A transfer of ₦5,000,000 or more is checked by the bank first.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <h2 className="h2 rise"><span>Start one in minutes.</span><span className="soft">Share it anywhere.</span></h2>
        <div className="btns center fade"><a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a></div>
      </section>
    </main>
  )
}
