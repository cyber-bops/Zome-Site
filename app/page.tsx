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
            <p className="lead fade">Zome is a purse for your health. Keep money for care, pay clinics and pharmacies with your PIN, and let family carry the big bills with you.</p>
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
              <Pane on word="Save" title="Care Purse" lead="Money set aside for your health, in your name, held by licensed partners. It earns while it waits."
                facts={[['Add money', 'Bank transfer or direct debit'], ['Family link', 'Anyone can send to it'], ['Interest', 'Shown before it applies']]} />
              <Pane word="Pay" title="Pay for care" lead="At clinics, pharmacies and labs on Zome. Read out your pay code, or approve their bill with your PIN."
                facts={[['Pay code', 'Six digits, five minutes, once'], ['Bills', 'Approved with your PIN'], ['Cashback', 'On some payments']]} />
              <Pane word="Give" title="Care Fund" lead="For the bill that’s bigger than the purse. Raise money in minutes; it’s paid straight to the hospital."
                facts={[['Givers', 'No account needed'], ['Paid to', 'Verified providers only'], ['Every payment', 'Shown on the page']]} />
              <div className="progress" aria-hidden="true"><i id="fill" /></div>
            </div>
          </div>
        </section>

        <section className="wrap sect" id="where">
          <div className="sect-head"><span className="tag">Where it went</span></div>
          <div className="printer">
            <div>
              <h2 className="h2 rise"><span>Every naira</span><span>leaves a receipt</span></h2>
              <p className="lead fade">When family give to a Care Fund, they see exactly where it went: which hospital, which pharmacy, how much, and when.</p>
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
                <div className="row"><h3>Your PIN on every payment</h3><p>Nobody pays from your Care Purse without it, not even with your phone.</p></div>
                <div className="row"><h3>A code on a new device</h3><p>Signing in somewhere new? We email you a code first.</p></div>
                <div className="row"><h3>Signed out when you walk away</h3><p>On the web, after 15 minutes with nothing done.</p></div>
                <div className="row"><h3>Licensed partners</h3><p>Your money is collected and held by licensed payment partners in Nigeria.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap closer">
          <span className="tag">app.myzome.app</span>
          <h2 className="h2 rise"><span>Start on the web.</span><span className="soft">The apps are on the way.</span></h2>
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
