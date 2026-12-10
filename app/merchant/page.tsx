import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Till } from '@/components/Till'
import { links } from '@/lib/links'
import { HowSteps, TreasuryStage } from '@/components/Stages'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'Get paid the moment patients approve, and earn yield on the cash you’re not using.',
}

// Merchant: a till tape that keeps printing (Gumloop and
// Span's product-first page, in Cypher's style).
export default function Merchant() {
  return (
    <main className="merchant">
      <section className="wrap mhero">
        <div>
          <h1 className="h1 rise"><span className="soft">Get paid on the spot.</span><span>Grow what you keep.</span></h1>
          <p className="lead fade">Patients pay with a PIN. Your spare cash earns yield.</p>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="fade"><Till /></div>
      </section>

      <section className="wrap sect">
        <h2 className="h2 rise mfeat-h"><span className="soft">Bill. Approve.</span><span>Paid.</span></h2>
        <HowSteps />
      </section>

      <section className="wrap" id="treasury">
        <div className="inset">
          <div className="inset-in">
            <span className="tag">Treasury</span>
            <div className="stage-head">
              <div>
                <h2 className="h2 rise"><span className="dim">Your spare cash,</span><span>earning yield.</span></h2>
                <p className="lead fade">Money for rent, restock or salaries doesn’t have to sit still. Take it out whenever you need it.</p>
              </div>
              <a className="btn-light fade" href={links.merchant.start}>Start earning <Arrow /></a>
            </div>
            <TreasuryStage />
            <div className="trio tr-tiles">
              <div className="fade"><h3>Yield, every day</h3><p>Counted daily on everything in Treasury.</p><b className="tr-big">Daily</b></div>
              <div className="fade"><h3>Auto-invest</h3><p>Choose a percentage of your Wallet. It’s invested every night.</p><b className="tr-big">10<small>%</small></b></div>
              <div className="fade"><h3>Top up any time</h3><p>Your Treasury has its own account number. Send from any bank.</p><b className="tr-big">Any<small>bank</small></b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="split">
          <h2 className="h2 rise"><span>Wherever people</span><span className="soft">go for care.</span></h2>
          <div className="rows">
            <div className="row"><h3>Hospitals and clinics</h3><p>Consultations, procedures, admissions.</p></div>
            <div className="row"><h3>Pharmacies</h3><p>Prescriptions and refills, paid at the counter.</p></div>
            <div className="row"><h3>Laboratories and diagnostics</h3><p>Tests and scans, without waiting on transfers.</p></div>
          </div>
        </div>
      </section>

      <section className="dark" id="care-fund">
        <div className="sunrise" aria-hidden="true" />
        <div className="wrap sect">
          <h2 className="h2 rise wide-h"><span className="dim">Some bills are paid</span><span>by a whole family.</span></h2>
          <p className="lead fade">With a Care Fund, family and friends chip in by link. The money comes straight to you.</p>
          <div className="secure">
            <div><h3>Verified providers only</h3><p>Care Fund money only goes to verified businesses.</p></div>
            <div><h3>One dashboard</h3><p>Every payment, wherever it came from.</p></div>
            <div><h3>Your team, your rules</h3><p>Staff get their own logins. Only you move money out.</p></div>
          </div>
        </div>
      </section>

      <section className="wrap closer">
        <h2 className="h2 rise"><span className="soft">Ready when</span><span>you are.</span></h2>
        <p className="lead center fade">Sign up in a few minutes. We’ll help you set up.</p>
        <div className="btns center fade">
          <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
          <a className="btn-soft" href={`mailto:${links.support}`}>Talk to us</a>
        </div>
      </section>
    </main>
  )
}
