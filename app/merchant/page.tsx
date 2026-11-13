import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Flip, Till } from '@/components/Till'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'For clinics, pharmacies and labs: take payment from a patient’s Care Purse with a six-digit code, send bills they approve with a PIN, and pay out to your bank when you choose.',
}

// Merchant: a till tape that keeps printing and a flip-board pay code (Gumloop and
// Span's product-first page, in Cypher's style).
export default function Merchant() {
  return (
    <main className="merchant">
      <section className="wrap mhero">
        <div>
          <a className="kicker fade" href="#care-fund"><b>NEW</b>Get paid from patients’ Care Funds <Arrow /></a>
          <h1 className="h1 rise"><span>Get paid for care.</span><span className="soft">Without the chasing.</span></h1>
          <p className="lead fade">For clinics, pharmacies and labs. Type the patient’s pay code and the money is yours. Pay out to your bank whenever you choose.</p>
          <div className="fade"><Flip /></div>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="fade"><Till /></div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How you get paid</span></div>
        <div className="mfeat">
          <div><span className="big">6</span><h3>Digits, and it’s paid</h3><p className="fade">The patient opens their pay code. You type it in. It works once, for five minutes, so it can’t be reused.</p></div>
          <div><span className="big">1</span><h3>PIN, for bigger bills</h3><p className="fade">Send a bill to the patient’s app. They approve it with their PIN, and it’s paid.</p></div>
          <div><span className="big">0</span><h3>Card machines needed</h3><p className="fade">No terminal, no transfer to check. A receipt for you and the patient, every time.</p></div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Who it’s for</span></div>
        <div className="split">
          <h2 className="h2 rise"><span>Every place people</span><span className="soft">pay for their care.</span></h2>
          <div className="rows">
            <div className="row"><h3>Hospitals and clinics</h3><p>Take deposits, consultations and procedures, including from a patient’s Care Fund.</p></div>
            <div className="row"><h3>Pharmacies</h3><p>A prescription paid at the counter in seconds, with cashback for the patient.</p></div>
            <div className="row"><h3>Labs and diagnostics</h3><p>Tests and scans paid before the result is ready, no transfer to chase.</p></div>
          </div>
        </div>
      </section>

      <section className="dark" id="care-fund">
        <div className="sunrise" aria-hidden="true" />
        <div className="wrap sect">
          <div className="sect-head"><span className="tag">Care Fund</span></div>
          <h2 className="h2 rise wide-h"><span>When family raise the money,</span><span className="dim">it comes to you.</span></h2>
          <p className="lead fade">Care Funds pay only verified hospitals, clinics and pharmacies, so a deposit for an admission reaches your account, not a person’s.</p>
          <div className="secure">
            <div><h3>Verified businesses</h3><ul><li>Checked before you take a payment</li><li>Your bank account confirmed by name</li><li>Hospitals outside the network confirmed by Zome</li></ul></div>
            <div><h3>Your payouts, your timing</h3><ul><li>Payments build up as your balance</li><li>Pay out to your bank when you choose</li><li>Any fee shown before you confirm</li></ul></div>
            <div><h3>Safe sign-in</h3><ul><li>Passkeys, no passwords to steal</li><li>Roles for owners and front desk</li><li>Every payout needs the owner</li></ul></div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <span className="tag">partners.myzome.app</span>
        <h2 className="h2 rise"><span>Join the places</span><span className="soft">people pay for care.</span></h2>
        <div className="btns center fade">
          <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
          <a className="btn-soft" href="/help#merchants">Questions</a>
        </div>
      </section>
    </main>
  )
}
