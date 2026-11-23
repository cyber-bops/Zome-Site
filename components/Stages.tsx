import type { ReactNode } from 'react'

// The product, shown as it is: a claims screen and a Treasury screen drawn in the
// dashboard's own pieces. Flat and quiet; colour only where it means something (a
// claim's status, the growth bars). Names, HMOs and amounts are made up for the
// picture; nothing here is a price or a rate.

const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

export function ClaimsStage() {
  const rows: [string, string, string, 'paid' | 'wait' | 'query' | 'part', string][] = [
    ['A. Okafor', 'Consultation, malaria test', '₦18,500', 'paid', 'Paid'],
    ['T. Bello', 'Antenatal visit', '₦12,000', 'wait', 'Sent'],
    ['C. Eze', 'Chest X-ray', '₦25,000', 'query', 'Queried'],
    ['M. Yusuf', 'Admission, 2 nights', '₦96,000', 'part', 'Part paid'],
    ['F. Adeyemi', 'Physiotherapy, 3 sessions', '₦45,000', 'paid', 'Paid'],
  ]
  const events: [string, string, string][] = [
    ['Claim Checker', 'Fixed 4 claims against your tariff before they went out.', '9:41'],
    ['Crestline HMO', 'Paid ₦184,500 on batch 0412.', '9:12'],
    ['Appeal Writer', 'Letter ready: ₦14,000 short on M. Yusuf.', 'Yesterday'],
    ['Follow-up', 'Reminded Northgate HMO: batch 45 days unpaid.', 'Mon'],
  ]
  return (
    <div className="p-stage fade" aria-hidden="true">
      <div className="p-ui">
        <div className="p-ui-top">
          <span className="p-ui-title">Claims</span>
          <span className="p-meta">Crestline HMO · November</span>
        </div>
        <div className="p-tiles">
          <div className="p-t"><span>Sent</span><b>₦2,418,600</b><small>38 claims</small></div>
          <div className="p-t"><span>Paid</span><b>₦1,906,250</b><small className="up">+₦184,500 today</small></div>
          <div className="p-t"><span>Queried</span><b>3</b><small>Letters ready</small></div>
        </div>
        <div className="p-rows">
          {rows.map(([who, what, amt, k, label]) => (
            <div className="p-row" key={who}>
              <span className="p-who"><b>{who}</b><span>{what}</span></span>
              <span className="p-amt">{amt}</span>
              <span className={`p-st p-${k}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui">
        <div className="p-ui-top"><span className="p-ui-title">Activity</span></div>
        <div className="p-rows">
          {events.map(([who, what, when]) => (
            <div className="p-ev" key={who}><span><b>{who}</b>{what}</span><time>{when}</time></div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TreasuryStage() {
  // A year of what's in Treasury, each month a little more.
  const bal = [38, 42, 44, 52, 55, 61, 64, 70, 74, 80, 86, 94]
  return (
    <div className="p-stage p-dark fade" aria-hidden="true">
      <div className="p-ui">
        <div className="p-ui-top">
          <span className="p-ui-title">Treasury</span>
          <span className="p-meta">2 plans</span>
        </div>
        <div className="p-tiles two">
          <div className="p-t"><span>In plans</span><b>₦11,250,000</b></div>
          <div className="p-t"><span>Earned so far</span><b>₦612,480.37</b><small className="up">Added monthly</small></div>
        </div>
        <div className="p-bars">
          {bal.map((b, i) => (
            <div className="p-bar-col" key={months[i]}>
              <span className={`p-bar${i === bal.length - 1 ? ' now' : ''}`} style={{ height: `${b}%`, transitionDelay: `${i * 40}ms` }} />
              <span className="p-m">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui">
        <div className="p-ui-top"><span className="p-ui-title">Plans</span></div>
        <div className="p-rows">
          <div className="p-plan">
            <div className="p-plan-top"><b>Equipment fund</b><span>₦8,000,000</span></div>
            <span className="p-why">New ultrasound machine · ends 23 Nov 2027</span>
            <span className="p-pb"><i style={{ width: '64%' }} /></span>
          </div>
          <div className="p-plan">
            <div className="p-plan-top"><b>Rent reserve</b><span>₦3,250,000</span></div>
            <span className="p-why">Next year’s rent · ends 1 Jun 2027</span>
            <span className="p-pb"><i style={{ width: '38%' }} /></span>
          </div>
          <div className="p-ev"><span><b>Staff bonuses</b>Ended. ₦3,151,000 back in your Wallet.</span><time>1 Nov</time></div>
        </div>
      </div>
    </div>
  )
}

// ── Personal: the app on a phone, in its own pieces (mono labels, date tiles, mono
// amounts, outlined chips, the airmail card, the tab bar), with a few of its
// notifications and receipts floating beside it.

function Phone({ tab, children }: { tab: 'Purse' | 'Receipts' | 'Family' | 'You'; children: ReactNode }) {
  return (
    <div className="ph">
      <div className="ph-screen">
        <div className="ph-status"><span>9:41</span><i /></div>
        <div className="ph-bar"><span className="ph-logo">Zome</span><span className="ph-av">AO</span></div>
        <div className="ph-body">{children}</div>
        <nav className="ph-tabs">{(['Purse', 'Receipts', 'Family', 'You'] as const).map(t => <span key={t} className={t === tab ? 'on' : ''}>{t}</span>)}</nav>
      </div>
    </div>
  )
}

function Receipt({ day, title, chip, sub, amt, inn }: { day: string; title: string; chip?: 'paid' | 'gift'; sub: string; amt: string; inn?: boolean }) {
  return (
    <div className="ph-rc">
      <span className="ph-day">{day}</span>
      <span className="ph-rc-t"><b>{title}</b><span>{chip && <em className={`ph-chip ${chip}`}>{chip}</em>}{sub}</span></span>
      <span className={`ph-amt${inn ? ' in' : ''}`}>{amt}</span>
    </div>
  )
}

function Toast({ k, title, sub, amt, className = '' }: { k: string; title: string; sub: string; amt?: string; className?: string }) {
  return (
    <div className={`ph-toast ${className}`}>
      <span className="ph-tk">{k}</span>
      <span className="ph-tt"><b>{title}</b><span>{sub}</span></span>
      {amt && <span className="ph-amt in">{amt}</span>}
    </div>
  )
}

export function CarePurseStage() {
  return (
    <div className="ph-stage fade" aria-hidden="true">
      <div className="ph-col">
        <Phone tab="Purse">
          <span className="ph-label">Care Purse</span>
          <span className="ph-bal">₦184,250.00</span>
          <span className="ph-sub">Ready for care · +₦30,000 this month</span>
          <div className="ph-btns"><span className="ph-btn blue">Add money</span><span className="ph-btn">Pay</span></div>
          <span className="ph-label mt">Receipts</span>
          <Receipt day="14" title="From Mum" chip="gift" sub="Through your family link" amt="+₦10,000.00" inn />
          <Receipt day="13" title="Healing Hands" chip="paid" sub="From your Care Purse" amt="−₦5,000.00" />
          <Receipt day="12" title="Added" sub="Bank transfer" amt="+₦20,000.00" inn />
          <Receipt day="11" title="Cashback" sub="For paying with Zome" amt="+₦25.00" inn />
        </Phone>
      </div>
      <div className="ph-col">
        <Phone tab="Purse">
          <span className="ph-label">Pay at the counter</span>
          <div className="ph-code"><span>8</span><span>2</span><span>4</span><i /><span>5</span><span>0</span><span>6</span></div>
          <span className="ph-sub">Show this code at the counter.</span>
          <div className="ph-sheet">
            <span className="ph-grab" />
            <span className="ph-label">Lagoon Hospital asks</span>
            <span className="ph-bal sm">₦12,500.00</span>
            <span className="ph-sub">Consultation</span>
            <div className="ph-pin"><i className="on" /><i className="on" /><i className="on" /><i className="on" /><i /><i /></div>
            <span className="ph-btn blue wide">Approve</span>
          </div>
        </Phone>
      </div>
      <div className="ph-float">
        <Toast k="₦" title="From Mum" sub="“For your check-up”" amt="+₦10,000" className="t1" />
        <Toast k="✓" title="Paid Lagoon Hospital" sub="Receipt sent to you both" className="t2" />
        <Toast k="%" title="Cashback" sub="For paying with Zome" amt="+₦25.00" className="t3" />
      </div>
    </div>
  )
}

export function CareFundStage() {
  return (
    <div className="ph-stage fade" aria-hidden="true">
      <div className="ph-col">
        <Phone tab="Family">
          <span className="ph-label">Family</span>
          <span className="ph-h">Let family add to your care.</span>
          <div className="ph-air">
            <span className="ph-label">Care Fund · 30 days left</span>
            <span className="ph-h sm">Mum’s knee surgery at Lagoon Hospital</span>
            <span className="ph-bal sm">₦496,000.00</span>
            <span className="ph-sub">of ₦600,000.00 · 38 gifts</span>
            <span className="ph-pb"><i style={{ width: '83%' }} /></span>
            <div className="ph-btns"><span className="ph-btn blue">Share on WhatsApp</span></div>
          </div>
          <Receipt day="14" title="Tunde O." chip="gift" sub="“Get well soon, Mama.”" amt="+₦20,000.00" inn />
          <Receipt day="13" title="Lagoon Hospital" chip="paid" sub="Surgery, part payment" amt="−₦250,000.00" />
        </Phone>
      </div>
      <div className="ph-float side">
        <Toast k="₦" title="Ada & Chidi gave" sub="“We’re praying for you.”" amt="+₦50,000" className="t1" />
        <Toast k="✓" title="Paid Clinix Diagnostics" sub="Knee MRI · verified provider" className="t2" />
        <Toast k="↗" title="Anyone can give" sub="From their bank app, no Zome account" className="t3" />
      </div>
    </div>
  )
}
