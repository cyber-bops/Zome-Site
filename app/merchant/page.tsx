import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Flip, Till } from '@/components/Till'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'For clinics, pharmacies and labs: get paid on the spot, by patients and the families helping them, and move it to your bank whenever you like.',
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
          <p className="lead fade">For clinics, pharmacies and labs. Get paid on the spot, by patients and by the families helping them, and move it to your bank whenever you like.</p>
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
          <div><span className="big">6</span><h3>Digits, and it’s paid</h3><p className="fade">The patient shows a code, you type it in, and you’re paid. Quick at the counter, and safe.</p></div>
          <div><span className="big">1</span><h3>PIN, for bigger bills</h3><p className="fade">Send the bill to the patient’s phone. One tap from them and it’s paid.</p></div>
          <div><span className="big">0</span><h3>Card machines needed</h3><p className="fade">No terminal, no transfer to chase. A receipt for you and the patient, every time.</p></div>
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
          <p className="lead fade">When families raise money for a patient’s care, it’s paid straight to you. Deposits arrive before admission, not after a chase.</p>
          <div className="secure">
            <div><h3>A trusted network</h3><p>Every business on Zome is checked, so patients and families pay with confidence.</p></div>
            <div><h3>Your money, your timing</h3><p>Payments build up in your balance. Move them to your bank whenever you like.</p></div>
            <div><h3>Built for your team</h3><p>Owners and the front desk each get their own sign-in. Only owners move money.</p></div>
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
