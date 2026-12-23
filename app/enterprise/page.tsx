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

const STEPS = [
  { n: '01', h: 'Sign up and get verified', p: 'Tell us about your organisation. We check it the way a bank would, once.' },
  { n: '02', h: 'Fund your pool', p: 'Send money by transfer to your pool’s own account number, whenever you like.' },
  { n: '03', h: 'Invite your people', p: 'Each person gets an Onyx card: hospital cover and health savings.' },
]

const FEATURES = [
  { h: 'One price a quarter', p: 'Each person costs the same each quarter. Pay it as each quarter starts, or a third every month.' },
  { h: 'Cover and savings', p: 'Hospital cover renews from your pool, and part of each quarter lands in their Care Purse for care.' },
  { h: 'Vesting, if you want it', p: 'Let savings vest over 6 or 12 months, or give them outright.' },
  { h: 'Every change, written down', p: 'The audit log shows who did what, and when. Handy at year end.' },
]

const WHO = ['Employers', 'Investors and accelerators', 'Schools and universities', 'Non-profits', 'Associations and unions', 'Cooperatives', 'Faith organisations']

const FAQS: QA[] = [
  ['Who is Zome for Teams for?', 'Anyone who wants to cover people’s care: an employer for its staff, an investor for the founders it backs, a school, a non-profit, a union or a cooperative. It all works the same way.'],
  ['How do we pay?', 'Your pool has its own account number. Send money by bank transfer, any time. Each person’s quarter is taken when it starts, or a third every month if you prefer.'],
  ['What do our people get?', 'An Onyx card with hospital cover, and health savings added to their Care Purse every quarter. They pay clinics, pharmacies and labs with their PIN.'],
  ['What happens when someone leaves?', 'Their cover stops renewing and runs to the end of the period already paid. Their savings are theirs to keep, unless you turned on vesting.'],
  ['Can more than one of us manage it?', 'Yes. Invite admins, and each signs in with a code sent to their email. The audit log keeps a record of every change.'],
]

export default function Enterprise() {
  return (
    <main className="ent">
      <section className="hero">
        <Film name="lagos" className="hero-film" />
        <div className="hero-shade" />
        <div className="hero-in">
          <span className="chip glassy fade">Zome for Teams</span>
          <h1 className="h1 rise"><span>Health cover your team</span><span>will <em>actually</em> use</span></h1>
          <p className="lede fade">Hospital cover and health savings for everyone you look after, on one card, run from one calm dashboard.</p>
          <div className="btns fade">
            <a className="btn pink" href={links.teams.start}>Get started</a>
            <a className="btn glass" href="#how">See how it works</a>
          </div>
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
          <h2 className="h2 rise"><span>Up and running</span><span>in an afternoon</span></h2>
          <ol>{STEPS.map(s => <li key={s.n} className="fade"><span className="n">{s.n}</span><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}</ol>
        </div>
      </section>

      <Spotlight metal="onyx" film="moonrise">
        <p className="say-n">Onyx</p>
        <h2 className="h2 rise"><span>Cover that comes</span><span>with the job</span></h2>
        <ul className="spot-list">
          <li>Hospital cover, on the card in their Zome app</li>
          <li>Health savings, straight into their Care Purse</li>
          <li>Pay clinics, pharmacies and labs with their PIN</li>
        </ul>
        <div className="btns"><a className="btn pink" href={links.teams.start}>Give your team Onyx</a></div>
      </Spotlight>

      <section className="wrap sect">
        <div className="features">
          {FEATURES.map(f => <article key={f.h} className="feature fade"><h3>{f.h}</h3><p>{f.p}</p></article>)}
        </div>
      </section>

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
