import type { Metadata } from 'next'
import Link from 'next/link'
import { GoldLines } from '@/components/GoldLines'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { CareFundStage } from '@/components/Stages'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Care Fund',
  description: 'Bring friends and family together to raise money for someone’s healthcare. Contributions are paid only to verified healthcare providers, and every payment is recorded.',
}

// Care Fund, explained for organisers and contributors, with the rules from Terms §5.
export default function CareFund() {
  return (
    <main className="carefund">
      <section className="wrap page-hero">
        <span className="tag">Care Fund</span>
        <h1 className="h1 rise"><span>When the bill is</span><span className="soft">bigger than the purse.</span></h1>
        <p className="lead fade">Bring friends and family together to raise money for someone’s healthcare. Everyone can contribute, and every payment goes towards care.</p>
        <div className="go fade">
          <a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a>
          <a className="ulink" href="#how">How it works <Arrow /></a>
        </div>
      </section>

      <section className="wrap sect" id="how">
        <div className="sect-head"><span className="tag c-green">How it works</span></div>
        <div className="steps">
          <div className="fade"><span className="step">Start</span><h3>Tell us what the care is for.</h3><p>Create a Care Fund with the patient’s details, what they need and how much it will cost.</p></div>
          <div className="fade"><span className="step">Share</span><h3>Share it with people who care.</h3><p>Send your link to friends and family. Anyone can contribute from their bank app, without downloading Zome.</p></div>
          <div className="fade"><span className="step">Pay</span><h3>Pay for the care needed.</h3><p>Contributions pay verified hospitals, clinics, laboratories and pharmacies, even before the target is reached.</p></div>
        </div>
        <div className="cf-stage"><CareFundStage /></div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Where the money goes</span></div>
        <div className="printer">
          <div>
            <h2 className="h2 rise"><span>Everyone deserves to know</span><span>where their help went.</span></h2>
            <p className="lead fade">Every contribution and payment is recorded. People who give can see how their support is being used.</p>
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
          <div className="sect-head"><span className="tag">Trust</span></div>
          <div className="split">
            <h2 className="h2 rise"><span>Giving should come</span><span className="dim">with peace of mind.</span></h2>
            <div className="rows">
              <div className="row"><h3>Money goes towards healthcare.</h3><p>Care Fund contributions are paid only to verified healthcare providers, never to an organiser’s personal account.</p></div>
              <div className="row"><h3>Every contribution matters.</h3><p>Even when the target isn’t reached, the money raised still goes towards the patient’s care, less applicable fees.</p></div>
              <div className="row"><h3>Contributors are protected.</h3><p>If a fund is stopped, remaining funds are returned to contributors according to the <Link href="/terms#5-care-fund">Care Fund terms</Link>.</p></div>
              <div className="row"><h3>We keep an eye on things.</h3><p>We review Care Funds and investigate anything that doesn’t look right.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <h2 className="h2 rise"><span>Start with a link.</span><span className="soft">Bring everyone together.</span></h2>
        <p className="lead center fade">Create a Care Fund and share it with the people who can help.</p>
        <div className="btns center fade"><a className="pill-btn" href={links.personal.careFund}><span className="dot" />Start a Care Fund</a></div>
      </section>
    </main>
  )
}
