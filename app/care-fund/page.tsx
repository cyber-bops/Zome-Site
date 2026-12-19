import type { Metadata } from 'next'
import Link from 'next/link'
import { CountUp, Rise } from '@/components/Live'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Care Fund',
  description: 'Family and friends chip in by link. The money goes straight to verified hospitals, labs and pharmacies.',
}

// Care Fund, for organisers and the people who give, with the rules from the Terms.
const LINES = [
  ['38 gifts', 'From family and friends', '+₦496,000', 'in'],
  ['Lagoon Hospital', 'Admission deposit', '−₦100,000', ''],
  ['Healing Hands Pharmacy', 'Prescription', '−₦5,000', ''],
  ['Clinix Diagnostics', 'Knee MRI', '−₦65,000', ''],
  ['Lagoon Hospital', 'Surgery, part payment', '−₦250,000', ''],
]

const STEPS = [
  { n: '01', h: 'Say what it’s for', p: 'Who it’s for, what they need, and how much it costs.' },
  { n: '02', h: 'Share one link', p: 'On WhatsApp, anywhere. People give from their bank app, no download.' },
  { n: '03', h: 'Pay for care', p: 'Straight to verified providers, even before you reach the target.' },
]

const RULES = [
  ['Only to providers', 'Never to anyone’s personal account.'],
  ['Every gift counts', 'Short of the target? It still goes to care, less fees.'],
  ['Stopped? Refunded', 'What’s left goes back to the people who gave.'],
  ['Watched for fraud', 'Anything odd gets looked into by a person.'],
]

export default function CareFund() {
  return (
    <main className="cf">
      <section className="wrap page-hero">
        <p className="eyebrow fade">Care Fund</p>
        <h1 className="h1 rise"><span>When the bill is</span><span>bigger than <em>the purse</em></span></h1>
        <p className="lede fade">Family and friends chip in by link. Every naira goes to care, and everyone sees where it went.</p>
        <div className="btns center fade"><a className="btn pink" href={links.personal.careFund}>Start a Care Fund</a></div>
      </section>

      <section className="wrap tight">
        <div className="panel night cf-panel">
          <div className="fund-figure">
            <p className="fund-total"><CountUp to={496000} /><span className="lbl">raised for Ngozi’s knee surgery</span></p>
            <Rise values={[2, 3, 5, 5, 6, 8, 10, 13, 15, 19]} />
          </div>
          <div className="receipt fade" aria-label="A Care Fund receipt">
            <p className="r-head"><b>Mum’s knee surgery</b><span>Care Fund · Opened 2 Nov 2026</span></p>
            <ul>{LINES.map(([a, b, c, d], i) => <li key={i}><span><b>{a}</b><small>{b}</small></span><em className={d}>{c}</em></li>)}</ul>
            <p className="r-total"><span>Held for care</span><b>₦76,000</b></p>
            <p className="r-foot">Paid only to verified providers</p>
          </div>
        </div>
      </section>

      <section className="wrap sect">
        <div className="steps">
          <h2 className="h2 rise"><span>Three steps,</span><span>one link</span></h2>
          <ol>{STEPS.map(s => <li key={s.n} className="fade"><span className="n">{s.n}</span><div><h3>{s.h}</h3><p>{s.p}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="gold-band rules-band">
        <div className="wrap">
          <h2 className="h2 rise center"><span>Give with</span><span>peace of mind</span></h2>
          <div className="features on-dark">
            {RULES.map(([h, p]) => <article key={h} className="feature fade"><h3>{h}</h3><p>{p}</p></article>)}
          </div>
          <p className="center rules-note fade">The full rules are in the <Link href="/terms#9-care-fund">Care Fund terms</Link>.</p>
        </div>
      </section>

      <section className="wrap sect closer">
        <h2 className="h2 rise center"><span>One link.</span><span>Everyone helps.</span></h2>
        <div className="btns center fade"><a className="btn pink" href={links.personal.careFund}>Start a Care Fund</a></div>
      </section>
    </main>
  )
}
