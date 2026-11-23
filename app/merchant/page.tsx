import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Flip, Till } from '@/components/Till'
import { links } from '@/lib/links'
import { ClaimsStage, TreasuryStage } from '@/components/Stages'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'A simpler way for hospitals, clinics, pharmacies and labs to get paid: accept payments from patients, bill HMOs, receive Care Fund payments, and put money aside to earn with Treasury.',
}

// Merchant: a till tape that keeps printing and a flip-board pay code (Gumloop and
// Span's product-first page, in Cypher's style).
export default function Merchant() {
  return (
    <main className="merchant">
      <section className="wrap mhero">
        <div>
          <span className="tag fade">For healthcare businesses</span>
          <h1 className="h1 rise"><span>A simpler way to get paid</span><span className="soft">for healthcare.</span></h1>
          <p className="lead fade">Accept payments from patients, bill HMOs and get paid on time, and put money you don’t need yet to work.</p>
          <div className="fade"><Flip /></div>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="fade"><Till /></div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How it works</span></div>
        <h2 className="h2 rise mfeat-h"><span>Getting paid should be</span><span className="soft">the easy part.</span></h2>
        <div className="mfeat">
          <div><span className="big c-blue">6</span><h3>Patient payment codes</h3><p className="fade">Patients show their six-digit payment code. Enter it to collect payment and receive confirmation.</p></div>
          <div><span className="big c-violet">1</span><h3>Payment requests</h3><p className="fade">Send a bill directly to a patient’s phone. They review the amount and approve it with their PIN.</p></div>
          <div><span className="big c-green">0</span><h3>No card terminal required</h3><p className="fade">Accept payments without a card machine. Every completed transaction comes with a receipt for both you and your patient.</p></div>
        </div>
      </section>

      <section className="wrap sect" id="claims">
        <div className="sect-head"><span className="tag c-violet">HMO claims</span></div>
        <div className="stage-head">
          <h2 className="h2 rise"><span>HMO claims, sent right</span><span className="soft">and paid sooner.</span></h2>
          <a className="btn-dark fade" href={links.merchant.start}>Start billing HMOs <Arrow /></a>
        </div>
        <ClaimsStage />
        <div className="trio">
          <div className="fade"><h3>Built from your tariff</h3><p>Pick services from each HMO’s tariff and the claim prices itself. Batches go out in the layout each HMO asks for.</p></div>
          <div className="fade"><h3>Checked before it’s sent</h3><p>Claim Checker reads every claim against the tariff and flags what an HMO would query, so you fix it first.</p></div>
          <div className="fade"><h3>Chased until it’s paid</h3><p>See what’s sent, queried, part paid and paid. Appeal letters and reminders are drafted for you.</p></div>
        </div>
      </section>

      <section className="wrap" id="treasury">
        <div className="inset">
          <div className="glow" aria-hidden="true" />
          <div className="inset-in">
            <span className="tag c-amber">Treasury</span>
            <div className="stage-head">
              <h2 className="h2 rise"><span>Money you don’t need yet</span><span className="dim">can grow meanwhile.</span></h2>
              <a className="btn-dark on-dark fade" href={links.merchant.start}>Open a plan <Arrow /></a>
            </div>
            <TreasuryStage />
            <div className="trio">
              <div className="fade"><h3>Locked, on purpose</h3><p>Choose 3, 6 or 12 months, or a day up to two years away. Name each plan and say what it’s for.</p></div>
              <div className="fade"><h3>Earns every day</h3><p>Interest is counted daily and added each month, so it earns too. The rate is fixed when a plan opens.</p></div>
              <div className="fade"><h3>Back on its own</h3><p>The day a plan ends, its money and interest return to your Wallet. Nothing to remember.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Built for healthcare</span></div>
        <div className="split">
          <h2 className="h2 rise"><span>Wherever people</span><span className="soft">go for care.</span></h2>
          <div className="rows">
            <div className="row"><h3>Hospitals and clinics</h3><p>Collect payments for consultations, procedures, admissions and other healthcare services.</p></div>
            <div className="row"><h3>Pharmacies</h3><p>Make it easier for customers to pay for prescriptions and other eligible purchases.</p></div>
            <div className="row"><h3>Laboratories and diagnostics</h3><p>Collect payments for tests, scans and diagnostic services without waiting for transfer confirmations.</p></div>
          </div>
        </div>
      </section>

      <section className="dark" id="care-fund">
        <div className="sunrise" aria-hidden="true" />
        <div className="wrap sect">
          <div className="sect-head"><span className="tag">Another way to receive payments</span></div>
          <h2 className="h2 rise wide-h"><span>Healthcare payments don’t</span><span className="dim">always come from one person.</span></h2>
          <p className="lead fade">When a patient needs help covering the cost of care, their family and friends can contribute through a Zome Care Fund. Once ready, the money goes directly to your verified business.</p>
          <div className="secure">
            <div><h3>Verified healthcare providers</h3><p>Only verified healthcare businesses can receive Care Fund payments.</p></div>
            <div><h3>All your payments in one place</h3><p>See incoming payments and track your merchant balance from your dashboard.</p></div>
            <div><h3>Your business, your team</h3><p>Give your staff their own accounts. Manage access while keeping withdrawals under the owner’s control.</p></div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <span className="tag">partners.myzome.app</span>
        <h2 className="h2 rise"><span>Make it easier</span><span className="soft">to get paid.</span></h2>
        <p className="lead center fade">Join Zome to get paid by patients and HMOs, and let what you’ve earned grow.</p>
        <div className="btns center fade">
          <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
          <a className="btn-soft" href={`mailto:${links.support}`}>Talk to us</a>
        </div>
      </section>
    </main>
  )
}
