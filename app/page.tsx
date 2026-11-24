import Link from 'next/link'
import { Intro } from '@/components/Intro'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { Rings } from '@/components/Rings'
import { HandPhone } from '@/components/HandPhone'
import { links } from '@/lib/links'

// Personal: the mark's three rings carry the story (Save, Pay, Give), then a Care Fund
// receipt prints, then safety and control. Cypher's quiet white page, with one dark band.
export default function Personal() {
  return (
    <>
      <Intro />
      <Rings />
      <main className="personal">
        <section className="wrap hero">
          <div>
            <h1 className="h1 rise"><span>Be ready for</span><span className="soft">the cost of care.</span></h1>
            <p className="lead fade">Save for healthcare, pay when you need it, and get help from the people around you.</p>
            <div className="go fade">
              <a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a>
              <a className="ulink" href="#stage">How it works <Arrow /></a>
            </div>
            <div className="scrollcue fade" aria-hidden="true"><i /><span className="tag">Scroll</span></div>
          </div>
        </section>

        <section className="stage" id="stage" aria-label="How it works">
          <div className="pin wrap">
            <div className="panes">
              <Pane on word="Save" title="Give your health money a place of its own." lead="Save for healthcare at your own pace with Care Purse, and have money ready when you need care."
                facts={[['Add money', 'From your bank account'], ['Family contributions', 'Loved ones can add to it'], ['Earn interest', 'At the rate shown in the app']]} />
              <Pane word="Pay" title="Pay for care without the usual back and forth." lead="Pay at clinics, pharmacies and labs on Zome from your Care Purse. No waiting for a transfer to be confirmed."
                facts={[['At the counter', 'Show your payment code'], ['Larger bills', 'Approve with your PIN'], ['Cashback', 'On eligible payments']]} />
              <Pane word="Give" title="Some bills are easier to handle together." lead="Create a Care Fund and bring friends and family together to help pay for someone’s healthcare."
                facts={[['Anyone can contribute', 'No Zome account needed'], ['Money goes to care', 'Verified providers only'], ['Full visibility', 'See how it’s used']]} />
              <div className="progress" aria-hidden="true"><i id="fill" /></div>
            </div>
          </div>
        </section>

        <section className="wrap sect purse-sect" id="purse">
          <div className="sect-head"><span className="tag">Care Purse</span></div>
          <div className="hm-row">
            <div className="hm-left fade"><HandPhone /></div>
            <div className="hm-copy">
              <h2 className="h2 rise"><span className="soft">Your health money,</span><span>ready at the counter.</span></h2>
              <p className="lead fade">Save at your own pace, let family add to it, and pay any clinic, pharmacy or lab on Zome with a code.</p>
              <div className="hm-notes fade" aria-hidden="true">
                <div className="ph-toast"><span className="ph-tk">₦</span><span className="ph-tt"><b>From Mum</b><span>“For your check-up”</span></span><span className="ph-amt in">+₦10,000</span></div>
                <div className="ph-toast"><span className="ph-tk">✓</span><span className="ph-tt"><b>Paid Lagoon Hospital</b><span>Receipt sent to you both</span></span></div>
                <div className="ph-toast"><span className="ph-tk">%</span><span className="ph-tt"><b>Cashback</b><span>For paying with Zome</span></span><span className="ph-amt in">+₦25.00</span></div>
              </div>
              <div className="fade"><a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a></div>
            </div>
          </div>
        </section>

        <section className="wrap sect" id="where">
          <div className="sect-head"><span className="tag">Transparency</span></div>
          <div className="printer">
            <div>
              <h2 className="h2 rise"><span>Know where every</span><span>contribution goes.</span></h2>
              <p className="lead fade">Every contribution and payment is recorded, so families can <em className="hl">see exactly how the money was used.</em></p>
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
            <div className="sect-head"><span className="tag">Your money, your control</span></div>
            <div className="split">
              <h2 className="h2 rise"><span className="dim">Your money stays</span><span>in your hands.</span></h2>
              <div className="rows">
                <div className="row"><h3>You approve every payment.</h3><p>No payment goes through without your PIN.</p></div>
                <div className="row"><h3>Your account stays protected.</h3><p>New devices must pass an extra security check.</p></div>
                <div className="row"><h3>You’re always in the know.</h3><p>Get notified when someone signs in to your account.</p></div>
                <div className="row"><h3>Your data is yours.</h3><p>We don’t sell your personal information or share it with advertisers.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap closer">
          <span className="tag">app.myzome.app</span>
          <h2 className="h2 rise"><span>Be ready before</span><span className="soft">you need care.</span></h2>
          <p className="lead center fade">Start putting money aside for your healthcare today.</p>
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
