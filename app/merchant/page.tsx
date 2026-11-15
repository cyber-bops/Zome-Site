import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Flip, Till } from '@/components/Till'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'For hospitals, clinics, pharmacies and labs: give patients and their families an easier way to pay, and manage every payment from one place.',
}

// Merchant: a till tape that keeps printing and a flip-board pay code (Gumloop and
// Span's product-first page, in Cypher's style).
export default function Merchant() {
  return (
    <main className="merchant">
      <section className="wrap mhero">
        <div>
          <a className="kicker fade" href="#care-fund"><b>NEW</b>Receive payments from Care Funds <Arrow /></a>
          <h1 className="h1 rise"><span>Get paid for care.</span><span className="soft">Without the chasing.</span></h1>
          <p className="lead fade">Give patients and their families an easier way to pay for healthcare. Receive payments through Zome and manage them from one place.</p>
          <div className="fade"><Flip /></div>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="fade"><Till /></div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">How payments work</span></div>
        <div className="mfeat">
          <div><span className="big">6</span><h3>Digits. That’s it.</h3><p className="fade">Patients show their payment code, you enter it, and the payment is confirmed.</p></div>
          <div><span className="big">1</span><h3>PIN to approve a bill.</h3><p className="fade">Send a bill to a patient’s phone. They review it and approve it with their PIN.</p></div>
          <div><span className="big">0</span><h3>Card terminals needed.</h3><p className="fade">Accept Zome payments without a card machine. Every payment comes with a receipt.</p></div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="sect-head"><span className="tag">Who it’s for</span></div>
        <div className="split">
          <h2 className="h2 rise"><span>Made for the places</span><span className="soft">people go for care.</span></h2>
          <div className="rows">
            <div className="row"><h3>Hospitals and clinics</h3><p>Take payments for consultations, admissions and procedures, including payments from Care Funds.</p></div>
            <div className="row"><h3>Pharmacies</h3><p>Accept payments for prescriptions and other eligible purchases directly through Zome.</p></div>
            <div className="row"><h3>Laboratories and diagnostics</h3><p>Get paid for tests and scans without chasing transfer confirmations.</p></div>
          </div>
        </div>
      </section>

      <section className="dark" id="care-fund">
        <div className="sunrise" aria-hidden="true" />
        <div className="wrap sect">
          <div className="sect-head"><span className="tag">Care Fund</span></div>
          <h2 className="h2 rise wide-h"><span>When families raise money,</span><span className="dim">you receive the payment.</span></h2>
          <p className="lead fade">Care Fund contributions can be paid directly to your verified business for a patient’s treatment.</p>
          <div className="secure">
            <div><h3>A trusted provider network.</h3><p>Healthcare businesses on Zome are verified before they can accept payments.</p></div>
            <div><h3>Your money, on your terms.</h3><p>Track payments in your merchant balance and transfer available funds to your bank account.</p></div>
            <div><h3>Access for your team.</h3><p>Give your front desk and other team members their own sign-ins. Only business owners can withdraw.</p></div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <span className="tag">partners.myzome.app</span>
        <h2 className="h2 rise"><span>Make it easier</span><span className="soft">for patients to pay.</span></h2>
        <p className="lead center fade">Join Zome and give your patients another way to pay for care.</p>
        <div className="btns center fade">
          <a className="btn-blue" href={links.merchant.start}>Join as a merchant <Arrow /></a>
          <a className="btn-soft" href={`mailto:${links.support}`}>Questions? Contact us</a>
        </div>
      </section>
    </main>
  )
}
