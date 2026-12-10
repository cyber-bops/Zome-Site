import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Till } from '@/components/Till'
import { links } from '@/lib/links'
import { HowSteps, TreasuryStage } from '@/components/Stages'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'Collect every naira and grow what you keep: payments confirmed the moment patients approve, and Treasury to earn on money you don’t need yet.',
}

// Merchant: a till tape that keeps printing (Gumloop and
// Span's product-first page, in Cypher's style).
export default function Merchant() {
  return (
    <main className="merchant">
      <section className="wrap mhero">
        <div>
          <span className="tag fade">For hospitals, clinics, pharmacies and labs in Nigeria</span>
          <h1 className="h1 rise"><span className="soft">Collect every naira.<br />Chase none of it.</span><span>Grow what you keep.</span></h1>
          <p className="lead fade">Payments confirmed instantly. Idle cash earning in Treasury.</p>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="fade"><Till /></div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How it works</span></div>
        <h2 className="h2 rise mfeat-h"><span className="soft">Bill. Approve.</span><span>Get paid.</span></h2>
        <HowSteps />
      </section>

      <section className="wrap" id="treasury">
        <div className="inset">
          <div className="inset-in">
            <span className="tag">Treasury</span>
            <div className="stage-head">
              <h2 className="h2 rise"><span className="dim">Money you don’t need yet</span><span>can grow meanwhile.</span></h2>
              <a className="btn-light fade" href={links.merchant.start}>Start saving <Arrow /></a>
            </div>
            <TreasuryStage />
            <div className="trio tr-tiles">
              <div className="fade"><h3>Add money any time</h3><p>From your Wallet, or by bank transfer to your own Treasury account number.</p><b className="tr-big">2 ways</b></div>
              <div className="fade"><h3>Saves on its own</h3><p>Pick a share of your Wallet and it moves in every night. Keep a floor so you never run short.</p><b className="tr-big">Nightly</b></div>
              <div className="fade"><h3>Out when you need it</h3><p>Ask for it back whenever you like. Or lock some away for 3 to 24 months at a fixed rate.</p><b className="tr-big">1–2<small>days</small></b></div>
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
          <h2 className="h2 rise wide-h"><span className="dim">Healthcare payments don’t</span><span>always come from one person.</span></h2>
          <p className="lead fade">When a patient needs help covering the cost of care, their family and friends can contribute through a Zome Care Fund. Once ready, <em className="hl">the money goes directly to your verified business.</em></p>
          <div className="secure">
            <div><h3>Verified healthcare providers</h3><p>Only verified healthcare businesses can receive Care Fund payments.</p></div>
            <div><h3>All your payments in one place</h3><p>See incoming payments and track your merchant balance from your dashboard.</p></div>
            <div><h3>Your business, your team</h3><p>Give your staff their own accounts. Manage access while keeping withdrawals under the owner’s control.</p></div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <span className="tag">partners.myzome.app</span>
        <h2 className="h2 rise"><span className="soft">Make it easier</span><span>to get paid.</span></h2>
        <p className="lead center fade">Join Zome to get paid by patients, and let what you’ve earned grow.</p>
        <div className="btns center fade">
          <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
          <a className="btn-soft" href={`mailto:${links.support}`}>Talk to us</a>
        </div>
      </section>
    </main>
  )
}
