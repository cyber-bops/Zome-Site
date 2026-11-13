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
        <p className="lead fade">Raise money for someone’s care in minutes. Family and friends give from any bank app, and every naira goes straight to the hospital, clinic or pharmacy.</p>
        <div className="go fade">
          <a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a>
          <Link className="ulink" href="/terms#11-care-fund">The Care Fund terms <Arrow /></Link>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How it works</span></div>
        <div className="steps">
          <div className="fade"><span className="step">Start</span><h3>Tell the story</h3><p>Who it’s for, what the care is, and what it costs. It takes a few minutes.</p></div>
          <div className="fade"><span className="step">Share</span><h3>Family and friends give</h3><p>Share the link anywhere. Anyone can give from their bank app, no download needed.</p></div>
          <div className="fade"><span className="step">Pay</span><h3>Pay the provider</h3><p>Pay the hospital, clinic or pharmacy whenever a bill is due, even before the goal is reached.</p></div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Where it went</span></div>
        <div className="printer">
          <div>
            <h2 className="h2 rise"><span>Every naira</span><span>leaves a receipt</span></h2>
            <p className="lead fade">Everyone who gave sees what their kindness paid for. That trust is why people share it.</p>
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
            <h2 className="h2 rise"><span>Kindness you</span><span className="dim">can trust.</span></h2>
            <div className="rows">
              <div className="row"><h3>Straight to care</h3><p>Money goes to hospitals, clinics, labs and pharmacies, never to a personal account.</p></div>
              <div className="row"><h3>Every gift counts</h3><p>Even if the goal isn’t reached, everything raised still goes to the patient’s care.</p></div>
              <div className="row"><h3>Givers are protected</h3><p>If we ever stop a fund, what’s left goes back to the people who gave.</p></div>
              <div className="row"><h3>We keep watch</h3><p>We check funds and step in quickly if something isn’t right.</p></div>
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
