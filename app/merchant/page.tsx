import type { Metadata } from 'next'
import { Arrow } from '@/components/Mark'
import { Shot } from '@/components/Shot'
import { PayToast, ScrollMotion } from '@/components/Alive'
import { links } from '@/lib/links'
import { HowSteps } from '@/components/Stages'

export const metadata: Metadata = {
  title: 'For merchants',
  description: 'Get paid the moment patients approve, and earn yield on the cash you’re not using.',
}

// Merchant: real places, and the real dashboard that runs them.
export default function Merchant() {
  return (
    <main className="merchant">
      <ScrollMotion />
      <section className="wrap mhero">
        <div>
          <h1 className="h1 rise"><span className="soft">Get paid on the spot.</span><span>Grow what you keep.</span></h1>
          <p className="lead fade">Patients pay with a PIN. Your spare cash earns yield.</p>
          <div className="btns fade">
            <a className="btn-blue" href={links.merchant.start}>Get started <Arrow /></a>
            <a className="btn-soft" href={links.merchant.signIn}>Sign in</a>
          </div>
        </div>
        <div className="mh-visual fade" data-scroll>
          <PayToast />
          <img className="mh-photo fade" src="/photos/pharmacy-film.webp" alt="A pharmacist at her counter while a customer approves a payment on her phone" width={1280} height={960} />
          <img className="mh-float" src="/ui/activity.webp" alt="Recent activity in the Zome dashboard: bills paid for an antenatal visit, physiotherapy and a malaria test" width={511} height={337} />
        </div>
      </section>

      <section className="wrap sect">
        <h2 className="h2 rise mfeat-h"><span className="soft">Your whole day,</span><span>on one screen.</span></h2>
        <div className="backdrop fade" data-scroll style={{ backgroundImage: 'url(/photos/pharmacy-soft.webp)' }}><Shot src="/ui/home.webp" alt="The Zome dashboard: balance, today’s takings, Treasury and recent payments" /></div>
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
            <div className="tr-shot backdrop fade" data-scroll style={{ backgroundImage: 'url(/photos/lab-soft.webp)' }}>
              <Shot src="/ui/treasury.webp" alt="Treasury in the Zome dashboard: the balance, its yield, the account number and auto-invest" />
              <img className="tr-float" src="/ui/autoinvest.webp" alt="Setting auto-invest: a share of the wallet every night, keeping a set amount in the wallet" width={520} height={464} />
            </div>
            <div className="trio tr-tiles">
              <div className="fade"><h3>Yield, every day</h3><p>Counted daily on everything in Treasury.</p><b className="tr-big">Daily</b></div>
              <div className="fade"><h3>Auto-invest</h3><p>Choose a percentage of your Wallet. It’s invested every night.</p><b className="tr-big">10<small>%</small></b></div>
              <div className="fade"><h3>Top up any time</h3><p>Your Treasury has its own account number. Send from any bank.</p><b className="tr-big">Any<small>bank</small></b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sect">
        <h2 className="h2 rise mfeat-h"><span>Wherever people</span><span className="soft">go for care.</span></h2>
        <div className="places" data-scroll>
          <figure className="fade"><img className="dith" src="/photos/reception-film-dither.png" alt="" aria-hidden="true" width={900} height={675} loading="lazy" /><img src="/photos/reception-film.webp" alt="A receptionist at a clinic front desk helping a patient" width={1280} height={960} loading="lazy" /><figcaption><b>Hospitals and clinics</b>Consultations, procedures, admissions.<em>Patients pay at the front desk with a PIN. Bills, receipts and the day’s takings in one place.</em></figcaption></figure>
          <figure className="fade"><img className="dith" src="/photos/pharmacy-film-dither.png" alt="" aria-hidden="true" width={900} height={675} loading="lazy" /><img src="/photos/pharmacy-film.webp" alt="A pharmacist serving a customer at the counter" width={1280} height={960} loading="lazy" /><figcaption><b>Pharmacies</b>Prescriptions and refills, at the counter.<em>No card machine. Regulars can save for their refills in a Care Purse.</em></figcaption></figure>
          <figure className="fade"><img className="dith" src="/photos/lab-film-dither.png" alt="" aria-hidden="true" width={900} height={675} loading="lazy" /><img src="/photos/lab-film.webp" alt="A lab scientist labelling a blood sample" width={1280} height={960} loading="lazy" /><figcaption><b>Labs and diagnostics</b>Tests and scans, without waiting on transfers.<em>Paid before the sample is taken, confirmed the moment they approve.</em></figcaption></figure>
        </div>
      </section>

      <section className="dark" id="care-fund">
        <div className="sunrise" aria-hidden="true" />
        <div className="wrap sect">
          <div className="cf-split">
            <div>
              <h2 className="h2 rise wide-h"><span className="dim">Some bills are paid</span><span>by a whole family.</span></h2>
              <p className="lead fade">With a Care Fund, family and friends chip in by link. The money comes straight to you.</p>
            </div>
            <img data-scroll className="cf-photo fade" src="/photos/family-home.webp" alt="A family at home, sharing good news on a phone" width={1280} height={960} loading="lazy" />
          </div>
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
