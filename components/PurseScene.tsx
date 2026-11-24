import { links } from '@/lib/links'
import { HandPhone } from './HandPhone'

// Care Purse: a studio photograph, the way a product is shown. The hand holds the
// phone in a panel the colour of the photograph's own backdrop, the arm running off
// the panel's edges; the app plays on the screen. Nothing moves but the app.
export function PurseScene() {
  return (
    <section className="wrap ps" id="purse" aria-labelledby="purse-h">
      <div className="ps-card">
        <div className="ps-hand"><HandPhone /></div>
        <div className="ps-copy">
          <span className="tag">Care Purse</span>
          <h2 className="h2" id="purse-h"><span className="soft">Your health money,</span><span>ready at the counter.</span></h2>
          <p className="lead">Save at your own pace, let family add to it, and pay any clinic, pharmacy or lab on Zome from the app.</p>
          <div className="hm-notes" aria-hidden="true">
            <div className="ph-toast"><span className="ph-tk">₦</span><span className="ph-tt"><b>From Mum</b><span>“For your check-up”</span></span><span className="ph-amt in">+₦10,000</span></div>
            <div className="ph-toast"><span className="ph-tk">✓</span><span className="ph-tt"><b>Paid Lagoon Hospital</b><span>Receipt sent to you both</span></span></div>
          </div>
          <div><a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a></div>
        </div>
      </div>
    </section>
  )
}
