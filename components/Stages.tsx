'use client'

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Wordmark } from './Mark'
import { AgentFace, type AgentID } from './AgentFace'

// The product, shown as it is: a claims screen and a Treasury screen drawn in the
// dashboard's own pieces, and the personal app on a phone. Flat and quiet; colour
// only where it means something. Each picture quietly works while it's on screen (a
// claim gets paid, interest ticks, a payment is approved), and stays still for anyone
// who asks for less motion. Names, HMOs and amounts are made up for the picture;
// nothing here is a price or a rate.

const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
const naira = (kobo: number, dp = false) =>
  '₦' + (kobo / 100).toLocaleString('en-NG', { minimumFractionDigits: dp ? 2 : 0, maximumFractionDigits: dp ? 2 : 0 })

/** True while the element is on screen and motion is welcome. */
function useLive(ref: RefObject<HTMLElement | null>) {
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: .35 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return live
}

/** A step that moves on every `ms` while live, wrapping at `n`. */
function useStep(live: boolean, n: number, ms: number) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setStep(s => (s + 1) % n), ms)
    return () => clearInterval(t)
  }, [live, n, ms])
  return step
}

/** Turns the phones a little as the page scrolls past and, with a mouse, toward the pointer. */
function useTilt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, px = 0, py = 0
    const draw = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const k = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight)) // -1 above … 1 below
      el.style.setProperty('--ty', `${(k * 10 + px * 8).toFixed(2)}deg`)
      el.style.setProperty('--tx', `${(4 - k * 5 - py * 5).toFixed(2)}deg`)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5; kick()
    }
    const leave = () => { px = 0; py = 0; kick() }
    draw()
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [ref])
}

type Status = 'paid' | 'wait' | 'query' | 'part'
const LABEL: Record<Status, string> = { paid: 'Paid', wait: 'Sent', query: 'Queried', part: 'Part paid' }
const CLAIMS: [string, string, number][] = [
  ['A. Okafor', 'Consultation, malaria test', 1850000],
  ['T. Bello', 'Antenatal visit', 1200000],
  ['C. Eze', 'Chest X-ray', 2500000],
  ['M. Yusuf', 'Admission, 2 nights', 9600000],
  ['F. Adeyemi', 'Physiotherapy, 3 sessions', 4500000],
]
// The story the claims screen plays: one claim paid, a queried one fixed and sent
// again, a short payment made good after the appeal; then it starts over.
type Ev = { who: AgentID | null; name: string; text: string }
const SCRIPT: { st: Status[]; paid: number; today: number; queried: number; ev?: Ev }[] = [
  { st: ['paid', 'wait', 'query', 'part', 'paid'], paid: 190625000, today: 18450000, queried: 3 },
  { st: ['paid', 'paid', 'query', 'part', 'paid'], paid: 191825000, today: 19650000, queried: 3, ev: { who: 'followup', name: 'Follow-up', text: 'Crestline HMO paid ₦12,000 for T. Bello.' } },
  { st: ['paid', 'paid', 'wait', 'part', 'paid'], paid: 191825000, today: 19650000, queried: 2, ev: { who: 'checker', name: 'Claim Checker', text: 'Fixed the code the HMO queried. C. Eze sent again.' } },
  { st: ['paid', 'paid', 'wait', 'paid', 'paid'], paid: 193225000, today: 21050000, queried: 2, ev: { who: 'appeals', name: 'Appeal Writer', text: 'Northgate paid the ₦14,000 short on M. Yusuf.' } },
]
const EVENTS: (Ev & { at: string })[] = [
  { who: 'checker', name: 'Claim Checker', text: 'Fixed 4 claims against your tariff before they went out.', at: '9:41' },
  { who: null, name: 'Crestline HMO', text: 'Paid ₦184,500 on batch 0412.', at: '9:12' },
  { who: 'appeals', name: 'Appeal Writer', text: 'Letter ready: ₦14,000 short on M. Yusuf.', at: 'Yesterday' },
  { who: 'followup', name: 'Follow-up', text: 'Reminded Northgate HMO: batch 45 days unpaid.', at: 'Mon' },
]

export function ClaimsStage() {
  const ref = useRef<HTMLDivElement>(null)
  const step = useStep(useLive(ref), SCRIPT.length + 1, 2600) // one beat of rest before it starts over
  const at = SCRIPT[Math.min(step, SCRIPT.length - 1)]
  const fresh = SCRIPT.slice(1, Math.min(step, SCRIPT.length - 1) + 1).filter(s => s.ev).map(s => s.ev!).reverse()
  const events = [
    ...fresh.map((e, i) => ({ ...e, at: 'Now', isNew: i === 0 })),
    ...EVENTS.map(e => ({ ...e, isNew: false })),
  ].slice(0, 4)
  const cheering = fresh[0]?.who ?? null
  return (
    <div ref={ref} className="p-stage fade" aria-hidden="true">
      <div className="p-ui">
        <div className="p-ui-top">
          <span className="p-ui-title">Claims</span>
          <span className="p-meta">Crestline HMO · November</span>
        </div>
        <div className="p-tiles">
          <div className="p-t"><span>Sent</span><b>₦2,418,600</b><small>38 claims</small></div>
          <div className="p-t"><span>Paid</span><b key={at.paid} className="p-tick">{naira(at.paid)}</b><small className="up">+{naira(at.today)} today</small></div>
          <div className="p-t"><span>Queried</span><b key={at.queried} className="p-tick">{at.queried}</b><small>Letters ready</small></div>
        </div>
        <div className="p-rows">
          {CLAIMS.map(([who, what, amt], i) => (
            <div className="p-row" key={who}>
              <span className="p-who"><b>{who}</b><span>{what}</span></span>
              <span className="p-amt">{naira(amt)}</span>
              <span key={at.st[i]} className={`p-st p-${at.st[i]} p-tick`}>{LABEL[at.st[i]]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui">
        <div className="p-ui-top"><span className="p-ui-title">Your agents</span></div>
        <div className="p-agents">
          {(['checker', 'appeals', 'followup'] as const).map(a => <AgentFace key={a} agent={a} size={46} mood={cheering === a ? 'happy' : 'live'} />)}
          <span className="p-agents-on">Working</span>
        </div>
        <div className="p-rows">
          {events.map(e => (
            <div className={`p-ev agent${e.isNew ? ' new' : ''}`} key={e.name + e.text}>
              {e.who ? <AgentFace agent={e.who} size={30} mood={e.isNew ? 'happy' : 'still'} /> : <span className="p-ev-ic">₦</span>}
              <span><b>{e.name}</b>{e.text}</span><time>{e.at}</time>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** "Earned so far", counting up a little at a time while it's on screen. */
function Earned({ from, live }: { from: number; live: boolean }) {
  const [k, setK] = useState(from)
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setK(v => v + 7), 450)
    return () => clearInterval(t)
  }, [live])
  return <b className="p-mono">{naira(k, true)}</b>
}

export function TreasuryStage() {
  // A year of what's in Treasury, each month a little more.
  const bal = [38, 42, 44, 52, 55, 61, 64, 70, 74, 80, 86, 94]
  const ref = useRef<HTMLDivElement>(null)
  const live = useLive(ref)
  return (
    <div ref={ref} className="p-stage p-tint fade" aria-hidden="true">
      <div className="p-ui">
        <div className="p-ui-top">
          <span className="p-ui-title">Treasury <em className="p-count">2 plans</em></span>
          <span className="p-range"><i>3M</i><i>6M</i><i className="on">1Y</i></span>
        </div>
        <div className="p-tiles two">
          <div className="p-t"><span><i className="p-ic">₦</i>In plans</span><b>₦11,250,000</b><small className="p-grow">↑ ₦4.1m this year</small></div>
          <div className="p-t"><span><i className="p-ic">%</i>Earned so far</span><Earned from={61248037} live={live} /><small className="up">Counted daily, added monthly</small></div>
        </div>
        <div className="p-bars">
          {bal.map((b, i) => (
            <div className="p-bar-col" key={months[i]}>
              <span className={`p-bar${i === bal.length - 1 ? ' now' : ''}`} style={{ height: `${b}%`, transitionDelay: `${i * 40}ms` }}>
                {i === bal.length - 1 && <em className="p-bar-tag">₦11.25m</em>}
              </span>
              <span className="p-m">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui">
        <div className="p-ui-top"><span className="p-ui-title">Plans</span></div>
        <div className="p-rows">
          <div className="p-plan">
            <div className="p-plan-top"><b><i className="p-dot pink" />Equipment fund</b><span>₦8,000,000</span></div>
            <span className="p-why">New ultrasound machine <em className="p-ends">Ends 23 Nov 2027</em></span>
            <span className="p-pb"><i style={{ width: '64%' }} /></span>
          </div>
          <div className="p-plan">
            <div className="p-plan-top"><b><i className="p-dot lemon" />Rent reserve</b><span>₦3,250,000</span></div>
            <span className="p-why">Next year’s rent <em className="p-ends">Ends 1 Jun 2027</em></span>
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
    <>
    <div className="ph-shot">
    <div className="ph">
      <span className="ph-edge r" /><span className="ph-edge l" />
      <span className="ph-key k1" /><span className="ph-key k2" /><span className="ph-key k3" /><span className="ph-key k4" />
      <div className="ph-bezel"><div className="ph-screen">
        <span className="ph-glare" />
        <div className="ph-status"><span>9:41</span><i /><span className="ph-sig"><b /><b /><b /><b /><em /></span></div>
        <div className="ph-bar"><Wordmark className="ph-logo" /><span className="ph-av">AO</span></div>
        <div className="ph-body">{children}</div>
        <nav className="ph-tabs">{(['Purse', 'Receipts', 'Family', 'You'] as const).map(t => <span key={t} className={t === tab ? 'on' : ''}>{t}</span>)}</nav>
        <span className="ph-home" />
      </div></div>
    </div>
    </div>
    <span className="ph-contact" /><span className="ph-ambient" />
    </>
  )
}

function Receipt({ day, title, chip, sub, amt, inn, fresh }: { day: string; title: string; chip?: 'paid' | 'gift'; sub: string; amt: string; inn?: boolean; fresh?: boolean }) {
  return (
    <div className={`ph-rc${fresh ? ' fresh' : ''}`}>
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

export function CareFundStage() {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLive(ref)
  useTilt(ref)
  const beat = useStep(live, 3, 2700)
  const gifts = [
    { day: '15', title: 'Kemi & family', sub: '“Strength, Mama.”', amt: '+₦25,000.00' },
    { day: '15', title: 'Bisi A.', sub: '“Praying for you.”', amt: '+₦10,000.00' },
  ]
  const raised = [49600000, 50600000, 53100000][beat]
  const count = 38 + beat
  const shown = [...gifts.slice(2 - beat)]
  return (
    <div ref={ref} className="ph-stage fade" aria-hidden="true">
      <div className="ph-col">
        <Phone tab="Family">
          <span className="ph-label">Family</span>
          <span className="ph-h">Let family add to your care.</span>
          <div className="ph-air">
            <span className="ph-label">Care Fund · 30 days left</span>
            <span className="ph-h sm">Mum’s knee surgery at Lagoon Hospital</span>
            <span className="ph-bal sm" key={raised}>{naira(raised, true)}</span>
            <span className="ph-sub">of ₦600,000.00 · {count} gifts</span>
            <span className="ph-pb"><i style={{ width: `${(raised / 60000000) * 100}%` }} /></span>
            <div className="ph-btns"><span className="ph-btn blue">Share on WhatsApp</span></div>
          </div>
          {[...shown.map(g => ({ ...g, chip: 'gift' as const, inn: true })),
            { day: '14', title: 'Tunde O.', chip: 'gift' as const, sub: '“Get well soon, Mama.”', amt: '+₦20,000.00', inn: true },
            { day: '13', title: 'Lagoon Hospital', chip: 'paid' as const, sub: 'Surgery, part payment', amt: '−₦250,000.00' }]
            .slice(0, 3).map((r, i) => <Receipt key={r.title} {...r} fresh={live && beat > 0 && i === 0} />)}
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

/** How a merchant gets paid, in three flat pictures that play in turn while on
 * screen: the bill is typed and sent, the patient approves with their PIN, the
 * money lands in the Wallet. Still, in its finished state, for less motion. */
export function HowSteps() {
  const ref = useRef<HTMLOListElement>(null)
  const live = useLive(ref)
  const step = useStep(live, 20, 380)
  const t = live ? step : 19                       // 19: everything done
  const amount = '12,500.00'
  const typed = t >= 5 ? amount : amount.slice(0, Math.max(0, Math.round((t / 4) * amount.length)))
  const sent = t >= 5
  const dots = t < 7 ? 0 : Math.min(6, t - 6)
  const approved = t >= 13
  const landed = t >= 14
  const on = t < 6 ? 0 : t < 14 ? 1 : 2
  const rows = [
    ...(landed ? [['A. Okafor', 'Consultation · just now', '+₦12,500', true] as const] : []),
    ['T. Bello', 'Antenatal visit · 9:12', '+₦12,000', false] as const,
    ['F. Adeyemi', 'Physiotherapy · 8:40', '+₦45,000', false] as const,
  ].slice(0, 2)
  return (
    <ol ref={ref} className="hw" data-live={live || undefined}>
      <li className="hw-step fade" data-on={on === 0 || undefined}>
        <div className="hw-pic">
          <div className="hw-ui">
            <span className="hw-k">New bill</span>
            <span className="hw-field"><small>Amount</small><b>₦{typed}{!sent && live && <i className="hw-caret" />}</b></span>
            <span className="hw-field"><small>For</small><b>Consultation</b></span>
            <span className="hw-field"><small>Patient</small><b>A. Okafor</b></span>
            <span className={`hw-btn${sent ? ' done' : ''}`}>{sent ? 'Sent ✓' : 'Send bill'}</span>
          </div>
        </div>
        <span className="hw-n">01</span>
        <h3>Send a bill</h3>
        <p>Enter the amount and what it’s for. It goes straight to the patient’s phone.</p>
      </li>
      <li className="hw-step fade" data-on={on === 1 || undefined}>
        <div className="hw-pic">
          <div className="hw-ui">
            <span className="hw-k">Lagoon Hospital asks</span>
            <b className="hw-amt">₦12,500.00</b>
            <span className="hw-sub">Consultation · from your Care Purse</span>
            <span className="hw-pin">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} className={i < (live ? dots : 6) ? 'on' : ''} />)}</span>
            <span className={`hw-btn blue${approved ? ' done' : ''}`}>{approved ? 'Approved ✓' : 'Approve'}</span>
          </div>
        </div>
        <span className="hw-n">02</span>
        <h3>They approve it</h3>
        <p>The patient approves in the Zome app with their PIN. No card machine, no transfer to wait on.</p>
      </li>
      <li className="hw-step fade" data-on={on === 2 || undefined}>
        <div className="hw-pic">
          <div className="hw-ui">
            <span className="hw-k">Wallet</span>
            <b className="hw-amt" key={landed ? 'after' : 'before'}>{landed ? '₦1,284,500.00' : '₦1,272,000.00'}</b>
            {rows.map(([who, what, amt, fresh]) => (
              <span className={`hw-row${fresh && live ? ' fresh' : ''}`} key={who}><span><b>{who}</b><small>{what}</small></span><em>{amt}</em></span>
            ))}
          </div>
        </div>
        <span className="hw-n">03</span>
        <h3>It’s in your Wallet</h3>
        <p>Confirmed the moment they approve, with a receipt for you both. Withdraw to your bank any time.</p>
      </li>
    </ol>
  )
}
