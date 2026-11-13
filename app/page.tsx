import Link from 'next/link'
import { Intro } from '@/components/Intro'
import { GoldLines } from '@/components/GoldLines'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { Rings } from '@/components/Rings'
import { links } from '@/lib/links'

// Personal: the mark's three rings carry the story (Save, Pay, Give), then a Care Fund
// receipt prints, then safety. Cypher's quiet white page, with one dark band.
export default function Personal() {
  return (
    <>
      <Intro />
      <Rings />
      <main className="personal">
        <section className="wrap hero">
          <div>
            <h1 className="h1 rise"><span>Save it.</span><span>Spend it on care.</span><span className="soft">Share the load.</span></h1>
            <p className="lead fade">Put money aside for your health, pay for care in seconds, and let the people who love you help when it matters most.</p>
            <div className="go fade">
              <a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a>
              <a className="ulink" href="#stage">How Zome works <Arrow /></a>
            </div>
            <div className="scrollcue fade" aria-hidden="true"><i /><span className="tag">Scroll</span></div>
          </div>
        </section>

        <section className="stage" id="stage" aria-label="How Zome works">
          <div className="pin wrap">
            <div className="panes">
              <Pane on word="Save" title="Care Purse" lead="Money for your health, kept apart from everyday spending, so it’s there the moment you need it."
                facts={[['Top up', 'From any bank app'], ['Family can add to it', 'With one link'], ['It grows', 'Earns while it waits']]} />
              <Pane word="Pay" title="Pay for care" lead="Pay at clinics, pharmacies and labs in seconds. No cash, no card, no transfer to confirm."
                facts={[['At the counter', 'Show a code, done'], ['Bigger bills', 'Approve with a tap'], ['Rewards', 'Cashback on some visits']]} />
              <Pane word="Give" title="Care Fund" lead="When a bill is too big for one person, raise help in minutes. Every naira goes straight to the hospital."
                facts={[['Anyone can give', 'No app needed'], ['Where it goes', 'The hospital, never a person'], ['Fully open', 'Givers see where it went']]} />
              <div className="progress" aria-hidden="true"><i id="fill" /></div>
            </div>
          </div>
        </section>

        <section className="wrap sect" id="where">
          <div className="sect-head"><span className="tag">Where it went</span></div>
          <div className="printer">
            <div>
              <h2 className="h2 rise"><span>Every naira</span><span>leaves a receipt</span></h2>
              <p className="lead fade">Families can see exactly what their kindness paid for. That’s why people give, and give again.</p>
              <div className="fade"><Link className="ulink" href="/care-fund">How Care Fund works <Arrow /></Link></div>
            </div>
            <Printer title="Mum’s knee surgery" sub={['CARE FUND · FOR NGOZI', 'OPENED 02 NOV 2026']}
              lines={[
                { label: '38 gifts', amount: '+₦496,000', gift: true },
                { label: 'Lagoon Hospital', note: 'Admission deposit', amount: '−₦100,000' },
                { label: 'Healing Hands Pharmacy', note: 'Prescription', amount: '−₦5,000' },
                { label: 'Clinix Diagnostics', note: 'Knee MRI', amount: '−₦65,000' },
                { label: 'Lagoon Hospital', note: 'Surgery, part payment', amount: '−₦250,000' },
              ]}
              totalLabel="HELD FOR CARE" total="₦76,000" foot="Paid only to verified providers" />
          </div>
        </section>

        <section className="dark">
          <GoldLines />
          <div className="wrap sect">
            <div className="sect-head"><span className="tag">Safety</span></div>
            <div className="split">
              <h2 className="h2 rise"><span>Built to keep</span><span className="dim">your money yours</span></h2>
              <div className="rows">
                <div className="row"><h3>Only you can pay</h3><p>Every payment needs your PIN. Nobody else can spend your money, even with your phone.</p></div>
                <div className="row"><h3>New phone? We check it’s you</h3><p>Signing in somewhere new takes a quick code, so a stolen password isn’t enough.</p></div>
                <div className="row"><h3>We keep watch</h3><p>We tell you whenever someone signs in, so you’re never the last to know.</p></div>
                <div className="row"><h3>Your data stays yours</h3><p>We never sell it, and no advertiser ever sees it.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap closer">
          <span className="tag">app.myzome.app</span>
          <h2 className="h2 rise"><span>Start today.</span><span className="soft">Be ready when care can’t wait.</span></h2>
          <div className="btns fade"><a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a></div>
        </section>
      </main>
    </>
  )
}

function Pane({ on, word, title, lead, facts }: { on?: boolean; word: string; title: string; lead: string; facts: [string, string][] }) {
  return (
    <div className={`pane${on ? ' on' : ''}`}>
      <div className="which"><i /><b>{word}</b></div>
      <h2 className="h2">{title}</h2>
      <p className="lead">{lead}</p>
      <div className="facts">{facts.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
    </div>
  )
}
