import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { CareFundStage } from '@/components/Stages'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Care Fund',
  description: 'Family and friends chip in by link. The money goes straight to verified hospitals, labs and pharmacies.',
}

// Care Fund, explained for organisers and contributors, with the rules from Terms §5.
export default function CareFund() {
  return (
    <main className="carefund">
      <section className="wrap page-hero">
        <h1 className="h1 rise"><span className="soft">When the bill is</span><span>bigger than the purse.</span></h1>
        <p className="lead fade">Family and friends chip in by link. Every naira goes to care.</p>
        <div className="go fade">
          <a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a>
          <a className="ulink" href="#how">How it works <Arrow /></a>
        </div>
      </section>

      <section className="wrap sect" id="how">
        <div className="steps">
          <div className="fade"><span className="step">Start</span><h3>Say what it’s for.</h3><p>Who it’s for, what they need, and how much.</p></div>
          <div className="fade"><span className="step">Share</span><h3>Share the link.</h3><p>Anyone can give from their bank app. No download.</p></div>
          <div className="fade"><span className="step">Pay</span><h3>Pay for care.</h3><p>Straight to verified providers, even before you hit the target.</p></div>
        </div>
        <div className="cf-stage"><CareFundStage /></div>
        <figure className="cf-wide fade"><img src="/photos/family-home.webp" alt="A family at home sharing good news on a phone" width={1280} height={960} loading="lazy" /><figcaption><b>Everyone helps.</b>One link, shared on WhatsApp. Every gift lands on the receipt.</figcaption></figure>
      </section>

      <section className="wrap sect">
        <div className="printer">
          <div>
            <h2 className="h2 rise"><span>Everyone sees</span><span className="soft">where it went.</span></h2>
            <p className="lead fade">Every gift and payment is on the receipt.</p>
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
        <div className="wrap sect">
          <div className="split">
            <h2 className="h2 rise"><span className="dim">Give with</span><span>peace of mind.</span></h2>
            <div className="rows">
              <div className="row"><h3>Only to providers.</h3><p>Never to anyone’s personal account.</p></div>
              <div className="row"><h3>Every gift counts.</h3><p>Short of the target? It still goes to care, less fees.</p></div>
              <div className="row"><h3>Stopped? You’re refunded.</h3><p>What’s left goes back, as the <Link href="/terms#9-care-fund">Care Fund terms</Link> say.</p></div>
              <div className="row"><h3>We watch for fraud.</h3><p>Anything odd gets looked into.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <h2 className="h2 rise"><span className="soft">One link.</span><span>Everyone helps.</span></h2>
        <div className="btns center fade"><a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a></div>
      </section>
    </main>
  )
}
