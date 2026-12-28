import Link from 'next/link'
import { Arrow } from '@/components/Mark'
import { Showcase, type Metal3 } from '@/components/Showcase'
import { Compare } from '@/components/Compare'
import { Faq, type QA } from '@/components/Faq'
import { Film } from '@/components/Film'
import { Terms } from '@/components/Terms'
import { CountUp, Moments, Rise, type Moment } from '@/components/Live'
import { links } from '@/lib/links'

// Personal. The Milky Way opens it and stays for the cards' reveal; then Plasma's
// order (the balance, a dark card, a film, support, business, answers, a last word).

const MOMENTS: Moment[] = [
  { mark: '✓', who: 'City Clinic, Yaba', what: 'Paid with your PIN · Just now', amount: '−₦18,500', out: true },
  { mark: '₦', who: 'From Mum', what: '“For your check-up.”', amount: '+₦20,000' },
  { mark: '✓', who: 'Pharmacy, Lekki', what: 'Paid with your PIN · Yesterday', amount: '−₦4,200', out: true },
  { mark: '₦', who: 'Monthly top-up', what: 'Direct debit', amount: '+₦15,000' },
]

// Gold's cover is as the app's comparison screen states it (backend hmo.GoldBenefits).
const TIERS: Metal3[] = [
  { metal: 'silver', name: 'Silver', line: 'Your private Care Purse', price: 'Free to open', go: 'Start Free on Silver', href: links.personal.start,
    has: ['Keep health money apart from daily spending', 'Top up by transfer or direct debit', 'Pay verified clinics, pharmacies and labs with your PIN', 'Instant receipts'] },
  { metal: 'gold', name: 'Gold', line: 'Hospital cover without the HMO wahala', price: '₦12,000 a quarter from your Care Purse. Turn renewal on or off anytime', go: 'Get Gold', href: links.personal.start,
    has: ['Hospital stays up to ₦400,000 a year (8 ward days, from month 2)', 'Outpatient care up to ₦250,000 a year (from day 1)', 'Pharmacy up to ₦50,000 a year, plus doctor visits'] },
]

const FAQS: QA[] = [
  ['Is Zome a bank or an insurer?', 'Neither. Your Care Purse is held by licensed payment partners, and Gold’s hospital cover comes from a licensed HMO. Zome puts them together on one card.'],
  ['How do I add money?', 'By bank transfer from any bank app, or by direct debit from your own account. Zome shows the fee, if there is one, before you send.'],
  ['How do I pay a clinic?', 'At the counter, pay from your Care Purse with your PIN, or approve a bill the clinic sends to your phone. You both get a receipt.'],
  ['What does Gold cover?', 'Hospital stays up to ₦400,000 a year, outpatient care up to ₦250,000, pharmacy up to ₦50,000, and doctor visits. It’s paid quarterly and renews from your Care Purse.'],
  ['Can family add money?', 'Yes. Share your family link and anyone can send money to your Care Purse, even without a Zome account.'],
  ['Why does Zome ask for my BVN?', 'To confirm it’s really you, as the law asks of anyone holding money. You can start saving before you verify.'],
]

export default function Personal() {
  return (
    <main className="home">
      <section className="hero">
        <Film name="milky-way" className="hero-film" />
        <div className="hero-shade" />
        <div className="hero-in">
          <p className="eyebrow hero-kicker fade">Silver · Gold</p>
          <h1 className="h1 long rise"><span>Your main bank account is for life.</span><span>Keep a separate card for <em>care</em>.</span></h1>
          <p className="lede fade">Put health money aside in Care Purse before life tests you—and unlock real hospital cover on Gold right from the same Care Card.</p>
          <div className="btns fade">
            <a className="btn pink" href={links.personal.start}>Get Your Care Card</a>
            <Link className="btn glass" href="/enterprise">For Your Team →</Link>
          </div>
          <Terms />
        </div>
      </section>

      <section className="waste">
        <div className="wrap">
          <h2 className="h2 rise"><span>Traditional HMOs bet on you staying healthy so they keep your money.</span><span className="dim">Zome lets you keep yours.</span></h2>
          <p className="fade">Pay ₦120,000 for a regular HMO, stay healthy all year, and every kobo vanishes when the year ends. On Zome, your Care Purse balance stays yours—rolling over until you actually need a clinic—while Gold sits right beside it for hospital stays and doctor visits.</p>
        </div>
      </section>

      <Showcase metals={TIERS} end={{ title: 'Your savings. Your cover.', line: 'One card. Start free with Silver, add hospital cover with Gold.', go: 'Get Zome', href: links.personal.start }} />

      <Compare />

      <section className="purse" id="purse">
        <div className="purse-in">
          <p className="eyebrow fade">Care Purse</p>
          <p className="balance"><CountUp to={184500} cents /></p>
          <Moments items={MOMENTS} />
          <h2 className="h2 rise"><span>Stop letting sudden clinic bills</span><span>touch your rent</span></h2>
          <p className="lede fade">Set money aside on your own terms, let family top you up by link, and walk into a verified clinic ready to pay.</p>
          <div className="btns fade"><a className="btn ink" href={links.personal.start}>Open a Care Purse</a></div>
        </div>
      </section>

      <section className="wrap tight">
        <div className="panel night fund">
          <div className="fund-copy">
            <h2 className="h2 rise"><span>When the bill is</span><span className="dim">bigger than the purse</span></h2>
            <p className="fade">Start a Care Fund and share one link. Family give from any bank app, and every naira goes straight to the hospital.</p>
            <div className="btns fade"><Link className="btn milk" href="/care-fund">How Care Fund works</Link></div>
          </div>
          <div className="fund-figure">
            <p className="fund-total"><CountUp to={496000} /><span className="lbl">raised from 38 people</span></p>
            <Rise values={[3, 4, 4, 6, 7, 9, 11, 14, 16, 19]} />
          </div>
        </div>
      </section>

      <section className="filmband">
        <Film name="lagos" />
        <div className="filmband-shade" />
        <div className="wrap filmband-in">
          <h2 className="h2 rise"><span>Care, close</span><span>to home</span></h2>
          <p className="fade">Clinics, pharmacies and labs we’ve checked.</p>
        </div>
      </section>

      <section className="wrap sect help-sect">
        <div className="help-copy">
          <h2 className="h2 rise"><span>Help from</span><span>a real person</span></h2>
          <p className="fade">Stuck at a counter, or not sure what your cover includes? Message us and someone who knows Zome will work it out with you.</p>
          <div className="fade"><Link className="ulink" href="/help">Visit the help centre <Arrow /></Link></div>
        </div>
        <div className="chat fade" aria-hidden="true">
          <p className="bub me">I’m at the hospital now. Is it on my Gold plan?<small>10:42</small></p>
          <p className="bub them">Let me check. Yes, it is. Show them the card in your app and they’ll confirm your cover.<small>10:43</small></p>
        </div>
      </section>

      <section className="wrap tight">
        <div className="panel night tp">
          <Film name="clinician" className="tp-film" />
          <div className="tp-shade" />
          <div className="tp-in">
            <span className="chip">Zome for Teams</span>
            <h2 className="h2 rise"><span>Upgrade your team from</span><span>decorative HMO plastic</span></h2>
            <p className="fade">Give your staff hospital cover and clinic-locked health reserves in one predictable monthly direct debit.</p>
            <div className="btns center fade"><Link className="btn milk" href="/enterprise">Explore Zome for Teams →</Link></div>
          </div>
        </div>
      </section>

      <section className="wrap sect qa">
        <h2 className="h2 rise"><span>A few useful</span><span>answers</span></h2>
        <div><Faq items={FAQS} /><p className="qa-more fade"><Link className="ulink" href="/help">All answers <Arrow /></Link></p></div>
      </section>

      <section className="last">
        <Film name="moonrise" />
        <div className="last-shade" />
        <div className="last-in">
          <h2 className="h2 rise"><span>Get your card</span><span>in minutes</span></h2>
          <p className="fade">Start with any amount. Add cover when you’re ready.</p>
          <div className="btns center fade"><a className="btn pink" href={links.personal.start}>Get Zome</a></div>
        </div>
      </section>
    </main>
  )
}
