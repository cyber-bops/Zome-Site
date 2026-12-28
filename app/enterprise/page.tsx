import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrow } from '@/components/Mark'
import { Faq, type QA } from '@/components/Faq'
import { Film } from '@/components/Film'
import { Spotlight } from '@/components/Showcase'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Zome for Teams',
  description: 'Hospital cover and health savings for everyone on your team, on one card, at one price a quarter, run from one dashboard.',
}

// Enterprise: Zome for Teams (ADR-0050, ADR-0074). The facts here are the product's:
// one pool funded by transfer, Onyx for each person (hospital cover and health
// savings, one price a quarter, paid each quarter or monthly), vesting of 0, 6
// or 12 months, and an audit log (owner, 23 December 2026).

const PILLARS = [
  { n: '01', h: 'Predictable monthly cash flow', p: 'Choose monthly direct debit and skip the quarterly lump sum. When a new hire joins, you fund their first quarter up front so they are covered within a week. After that, Zome collects one-third of their quarterly Onyx price plus the monthly seat fee each month, batched into at most one direct debit a day.' },
  { n: '02', h: 'Zero cash-out leakage', p: 'Company-funded Care Purse money can only be spent with verified Zome care providers: clinics, pharmacies, labs and hospitals. You choose whether it is theirs at once or vests over 6 or 12 months. Every payment has a receipt.' },
  { n: '03', h: 'Clean onboarding and offboarding', p: 'Invite staff in seconds; they complete their own identity check and hospital selection. If someone leaves, one click stops future charges. Their current quarter of cover runs to its end, and monthly amounts collected towards their next quarter stay in your company pool for the next hire.' },
]

const RECORDS = [
  { h: 'Money stays for care', p: 'Cash allowances are taxed as pay and spent on anything. Zome money is kept for care.' },
  { h: '0% VAT on care', p: 'Medicines and medical services are zero-rated under the Nigeria Tax Act 2025.' },
  { h: 'Export anytime', p: 'Download your account’s audit log as a CSV file.' },
]

const WHO = ['Employers', 'Investors and accelerators', 'Schools and universities', 'Non-profits', 'Associations and unions', 'Cooperatives', 'Faith organisations']

const FAQS: QA[] = [
  ['How fast is a new hire covered?', 'Each member’s Care Purse works as soon as it is funded, and their Onyx hospital cover activates within a week (5 days from policy start). Some services have waiting periods.'],
  ['How does billing work when several staff join in one day?', 'Zome uses what is in your company pool first, and rolls any first-quarter shortfall for new hires into at most one direct debit a day.'],
  ['Can employees send company Care Purse money to their bank account?', 'No. Company-funded balances never pay out to personal bank accounts. They only clear with verified Zome care providers.'],
  ['Is it taxed like a cash allowance?', 'A cash allowance is taxed as salary. How company-funded cover and care money are taxed depends on your setup, so ask your tax adviser.'],
  ['What happens when an employee leaves?', 'Removing a member stops all future renewals at once. Their active quarter finishes out, their Care Purse balance stays theirs (less anything unvested, if you turned on vesting), and monthly amounts set aside for their next quarter stay in your company pool.'],
]

export default function Enterprise() {
  return (
    <main className="ent">
      <section className="hero">
        <Film name="lagos" className="hero-film" />
        <div className="hero-shade" />
        <div className="hero-in">
          <p className="eyebrow hero-kicker fade">Zome for Teams · Onyx</p>
          <h1 className="h1 long rise"><span>Upgrade your team from</span><span>decorative HMO <em>plastic</em>.</span></h1>
          <p className="lede fade">Give your staff real hospital cover and clinic-locked health reserves on Onyx—funded through one predictable monthly direct debit with zero wasted cash allowances.</p>
          <div className="btns fade">
            <a className="btn pink" href={links.teams.start}>Get Your Team Started</a>
            <a className="btn glass" href={`mailto:${links.support}?subject=Zome%20for%20Teams`}>Talk to Us →</a>
          </div>
        </div>
      </section>

      <section className="waste">
        <div className="wrap">
          <h2 className="h2 rise"><span>Stop paying cash allowances</span><span>that disappear before payday.</span></h2>
          <p className="fade">Cash medical allowances get spent on everyday living expenses. Zome keeps care money for care: hospital cover comes from a licensed HMO, and health savings land in your employee’s Care Purse, locked to verified Zome care providers and hospitals.</p>
        </div>
      </section>

      <section className="wrap sect shot-sect">
        <div className="center-head">
          <h2 className="h2 rise"><span>Everyone’s cover,</span><span>at a glance</span></h2>
          <p className="lede fade">See what’s in your pool, how long it lasts, who’s covered and who needs a nudge.</p>
        </div>
        <figure className="shot fade">
          <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>teams.myzome.app</span></div>
          <img src="/ui/teams-overview.webp" alt="The Zome for Teams overview: money in the pool, what each month needs, cover for nine people, and who needs to act" width={2720} height={1720} loading="lazy" />
        </figure>
      </section>

      <section className="wrap sect" id="how">
        <div className="steps">
          <h2 className="h2 rise"><span>Built for finance</span><span>and HR</span></h2>
          <ol>{PILLARS.map(s => <li key={s.n} className="fade"><span className="n">{s.n}</span><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="wrap sect records">
        <h2 className="h2 rise center"><span>Built for clear records</span></h2>
        <div className="features">
          {RECORDS.map(f => <article key={f.h} className="feature fade"><h3>{f.h}</h3><p>{f.p}</p></article>)}
        </div>
        <p className="records-note fade">Ask your tax adviser how company-funded cover and care money are taxed.</p>
      </section>

      <Spotlight metal="onyx" film="moonrise">
        <p className="say-n">Onyx</p>
        <h2 className="h2 rise"><span>Built for</span><span>Nigerian teams</span></h2>
        <ul className="spot-list">
          <li>Zencare hospital cover, active within a week. Some services have waiting periods</li>
          <li>Anything saved from each quarter goes to the member’s Care Purse and rolls over</li>
          <li>First quarter at joining, then ₦15,750 a member a month for standard seats (a third of the quarterly price, plus a ₦750 seat fee)</li>
        </ul>
        <div className="btns"><a className="btn pink" href={links.teams.start}>Set Up Zome for Teams</a></div>
      </Spotlight>

      <section className="wrap sect who">
        <h2 className="h2 rise center"><span>Made for anyone</span><span>who looks after people</span></h2>
        <ul className="who-list fade">{WHO.map(w => <li key={w}>{w}</li>)}</ul>
      </section>

      <section className="wrap sect qa">
        <h2 className="h2 rise"><span>A few useful</span><span>answers</span></h2>
        <div><Faq items={FAQS} /><p className="qa-more fade"><Link className="ulink" href="/help#teams">All answers <Arrow /></Link></p></div>
      </section>

      <section className="last">
        <Film name="clinician" />
        <div className="last-shade" />
        <div className="last-in">
          <h2 className="h2 rise"><span>Look after your people</span><span>from this month</span></h2>
          <p className="fade">Sign up, fund your pool, and invite your team.</p>
          <div className="btns center fade">
            <a className="btn pink" href={links.teams.start}>Get started</a>
            <a className="btn glass" href={`mailto:${links.support}?subject=Zome%20for%20Teams`}>Talk to us</a>
          </div>
        </div>
      </section>
    </main>
  )
}
