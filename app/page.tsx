import Link from 'next/link'
import { Intro } from '@/components/Intro'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { Rings } from '@/components/Rings'
import { HeroScene } from '@/components/HeroScene'
import { links } from '@/lib/links'

// Personal: the mark's three rings carry the story (Save, Pay, Give), then a Care Fund
// receipt prints, then safety and control. Cypher's quiet white page, with one dark band.
export default function Personal() {
  return (
    <>
      <Intro />
      <Rings />
      <main className="personal">
        <HeroScene />

        <section className="stage" id="stage" aria-label="How it works">
          <div className="pin wrap">
            <div className="panes">
              <Pane on word="Save" title="A home for your health money." lead="Put a little aside each week. It’s there when you need care."
                facts={[['Add money', 'From any bank'], ['Family', 'Can add to it'], ['Interest', 'Earned every day']]} />
              <Pane word="Pay" title="Pay at the counter. Done." lead="Approve with your PIN at clinics, pharmacies and labs on Zome."
                facts={[['No transfers', 'Nothing to confirm'], ['Receipts', 'For you and them'], ['Cashback', 'On eligible payments']]} />
              <Pane word="Give" title="Some bills are easier together." lead="Start a Care Fund. Family and friends give by link."
                facts={[['Anyone can give', 'No app needed'], ['Goes to care', 'Verified providers only'], ['Every naira', 'On the receipt']]} />
              <div className="progress" aria-hidden="true"><i id="fill" /></div>
            </div>
          </div>
        </section>


        <section className="wrap sect" id="where">
          <div className="printer">
            <div>
              <h2 className="h2 rise"><span>See where every</span><span className="soft">naira went.</span></h2>
              <p className="lead fade">Every gift and every payment, on one receipt.</p>
              <div className="fade"><Link className="ulink" href="/care-fund">See how Care Fund works <Arrow /></Link></div>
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
          <div className="wrap sect">
            <div className="split">
              <h2 className="h2 rise"><span className="dim">Your money,</span><span>your say.</span></h2>
              <div className="rows">
                <div className="row"><h3>Nothing moves without your PIN.</h3></div>
                <div className="row"><h3>New phone? We check it’s you.</h3></div>
                <div className="row"><h3>We tell you when someone signs in.</h3></div>
                <div className="row"><h3>We never sell your data.</h3></div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap closer">
          <h2 className="h2 rise"><span>Be ready before</span><span className="soft">you need care.</span></h2>
          <p className="lead center fade">Start with any amount.</p>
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
