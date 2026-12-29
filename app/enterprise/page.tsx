import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrow } from '@/components/Mark'
import { Faq, type QA } from '@/components/Faq'
import { Film } from '@/components/Film'
import { Terms } from '@/components/Terms'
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
  { n: '01', h: 'Predictable monthly cash flow', p: 'Pay a new hire’s first quarter, then monthly by direct debit.' },
  { n: '02', h: 'Zero cash-out leakage', p: 'Company money only pays verified care providers. Vesting is optional.' },
  { n: '03', h: 'Clean onboarding and offboarding', p: 'Invite in seconds. Remove in one click to stop renewals.' },
]

const RECORDS = [
  { h: 'Money stays for care', p: 'Cash allowances are taxed as pay and spent on anything. Zome money is kept for care.' },
  { h: '0% VAT on care', p: 'Medicines and medical services are zero-rated under the Nigeria Tax Act 2025.' },
  { h: 'Export anytime', p: 'Download your account’s audit log as a CSV file.' },
]

const WHO = ['Employers', 'Investors and accelerators', 'Schools and universities', 'Non-profits', 'Associations and unions', 'Cooperatives', 'Faith organisations']

const FAQS: QA[] = [
  ['How fast is a new hire covered?', 'Within a week (5 days from policy start). Their Care Purse works once funded. Some services have waiting periods.'],
  ['How does billing work when several staff join in one day?', 'Your company pool is used first. Any shortfall goes into at most one direct debit a day.'],
  ['Can employees send company Care Purse money to their bank account?', 'No. It only pays verified Zome care providers.'],
  ['Is it taxed like a cash allowance?', 'A cash allowance is taxed as salary. How company-funded cover and care money are taxed depends on your setup, so ask your tax adviser.'],
  ['What happens when an employee leaves?', 'Renewals stop and their current quarter finishes. Their Care Purse stays theirs, less anything unvested. Money set aside for their next quarter stays in your pool.'],
]

export default function Enterprise() {
  return (
    <main className="ent">
      <section className="hero">
        <Film name="lagos" className="hero-film" />
        <div className="hero-shade" />
        <div className="hero-in">
          <p className="eyebrow hero-kicker fade">Zome for Teams · Onyx</p>
          <h1 className="h1 long rise"><span>Health benefits that</span><span>don’t waste <em>cash</em>.</span></h1>
          <p className="lede fade">Hospital cover and clinic-locked Care Purse funds in one predictable monthly debit that you control.</p>
          <div className="btns fade">
            <a className="btn pink" href={links.teams.start}>Get Your Team Started</a>
            <a className="btn glass" href={`mailto:${links.support}?subject=Zome%20for%20Teams`}>Talk to Us →</a>
          </div>
          <Terms />
        </div>
      </section>

      <section className="waste">
        <div className="wrap">
          <h2 className="h2 rise"><span>Stop paying cash allowances</span><span>that disappear before payday.</span></h2>
          <p className="fade">Cover from a licensed HMO. Savings only for care.</p>
        </div>
      </section>

      <section className="wrap sect shot-sect">
        <div className="center-head">
          <h2 className="h2 rise"><span>Everyone’s cover,</span><span>at a glance</span></h2>
          <p className="lede fade">Your pool, your people and who’s covered.</p>
        </div>
        <figure className="shot fade">
          <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>teams.myzome.app</span></div>
          <img src="/ui/teams-overview.webp" alt="The Zome for Teams overview: money in the pool, what each month needs, cover for nine people, and who needs to act" width={2720} height={1720} loading="lazy" />
        </figure>
      </section>

      <section className="wrap sect" id="how">
        <div className="steps">
          <h2 className="h2 rise"><span>Easy on finance</span><span>and HR</span></h2>
          <ol>{PILLARS.map(s => <li key={s.n} className="fade"><span className="n">{s.n}</span><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="wrap sect records">
        <h2 className="h2 rise center"><span>Records you can export</span></h2>
        <div className="features">
          {RECORDS.map(f => <article key={f.h} className="feature fade"><h3>{f.h}</h3><p>{f.p}</p></article>)}
        </div>
        <p className="records-note fade">Ask your tax adviser how company-funded cover and care money are taxed.</p>
      </section>

      <Spotlight metal="onyx" film="moonrise">
        <p className="say-n">Onyx</p>
        <h2 className="h2 rise"><span>Onyx goes</span><span>further</span></h2>
        <ul className="spot-list">
          <li>No limit on hospital stays, from month 2</li>
          <li>₦500,000 outpatient care a year</li>
          <li>CT scans, 2 days of ICU and a doctor chat at any hour</li>
          <li>First quarter upfront, then ₦15,750 monthly per standard seat, fee included</li>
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
