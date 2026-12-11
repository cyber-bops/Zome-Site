import Link from 'next/link'
import { Intro } from '@/components/Intro'
import { Arrow } from '@/components/Mark'
import { Printer } from '@/components/Printer'
import { HeroScene } from '@/components/HeroScene'
import { Faq, type QA } from '@/components/Faq'
import { ScrollMotion } from '@/components/Alive'
import { links } from '@/lib/links'

// Personal, laid out as Bitstack lays out a money app (a centred promise, a trust
// line, three ways as cards that stack as you scroll, why, questions, a last word),
// in Zome's own colours, film photos and ink-and-lines illustrations.

const FAQS: QA[] = [
  ['What is Care Purse?', 'Care Purse is where you keep money for healthcare. Add money, earn interest where available, and use your balance to pay for care.'],
  ['How do I pay a clinic or pharmacy?', 'Pay from your Care Purse in the Zome app at the counter, or approve a bill the provider sends to your phone with your PIN.'],
  ['Can family and friends add money?', 'Yes. Share your family link and anyone can send money to your Care Purse, even if they don’t have a Zome account.'],
  ['Where does Care Fund money go?', 'Money raised through Care Fund is paid only to verified hospitals, clinics, laboratories and pharmacies. It is never paid into a personal account.'],
  ['Why does Zome ask for my BVN?', 'We use your BVN or NIN to verify your identity, as required for financial services. You can start saving before you verify.'],
]

type Way = { tag: string; tone: string; title: [string, string]; lead: string; ticks: string[]; photo: string; alt: string; note: [string, string, string?] }
const WAYS: Way[] = [
  { tag: 'Save', tone: 'w-save', title: ['Save a little.', 'Be ready.'], lead: 'A home for your health money, apart from everyday spending.',
    ticks: ['Add from any bank, any time', 'Family can add to it', 'Interest counted every day'], photo: '/photos/saver.webp', alt: 'A young woman at home in the evening, putting money aside on her phone',
    note: ['From Mum', '“For your check-up.”', '+₦10,000'] },
  { tag: 'Pay', tone: 'w-pay', title: ['Pay at the counter.', 'Done.'], lead: 'Clinics, pharmacies and labs on Zome. Approve with your PIN.',
    ticks: ['No transfer to wait on', 'A receipt for you both', 'Cashback on eligible payments'], photo: '/photos/counter.webp', alt: 'A man paying at a pharmacy counter with his phone',
    note: ['Paid Lagoon Hospital', 'Receipt sent to you both', '−₦12,500'] },
  { tag: 'Give', tone: 'w-give', title: ['Big bills,', 'shared by family.'], lead: 'Start a Care Fund. Everyone chips in by link, no app needed.',
    ticks: ['Paid only to verified providers', 'Every gift on the receipt', 'Use it before you hit the target'], photo: '/photos/family-home.webp', alt: 'A family at home sharing good news on a phone',
    note: ['Ada & Chidi gave', '“We’re praying for you.”', '+₦50,000'] },
]

const WHY = [
  { img: '/photos/why-pin.png', title: 'Your PIN, every time', body: 'Nothing moves without it, and a new phone has to prove it’s you.' },
  { img: '/photos/why-providers.png', title: 'Verified providers only', body: 'Care money goes to hospitals, clinics, labs and pharmacies we’ve checked.' },
  { img: '/photos/why-partners.png', title: 'Held by licensed partners', body: 'Your money sits with licensed payment partners. Zome is not a bank.' },
]

export default function Personal() {
  return (
    <>
      <Intro />
      <main className="personal">
        <ScrollMotion />
        <HeroScene />

        <section className="wrap trustline fade" aria-label="Why people trust Zome">
          <span><b>Your PIN</b> approves every payment</span>
          <span><b>Verified</b> clinics, pharmacies and labs</span>
          <span><b>Licensed</b> payment partners hold your money</span>
        </section>

        <section className="wrap sect" id="stage">
          <h2 className="h2 rise center ways-h ways-h-wide"><span>Save for care. Pay for care.</span><span className="soft">Never face a bill alone.</span></h2>
          <div className="ways">
            {WAYS.map((w, i) => (
              <article key={w.tag} className={`way ${w.tone}`} style={{ ['--i' as string]: i }}>
                <div className="way-copy">
                  <span className="way-tag">{w.tag}</span>
                  <h3><span>{w.title[0]}</span> <span>{w.title[1]}</span></h3>
                  <p>{w.lead}</p>
                  <ul>{w.ticks.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
                <figure className="way-pic">
                  <img src={w.photo} alt={w.alt} width={1280} height={960} loading="lazy" />
                  <div className="way-note" aria-hidden="true">
                    <span className="way-note-ic">{w.note[2]?.startsWith('−') ? '✓' : '₦'}</span>
                    <span className="way-note-t"><b>{w.note[0]}</b><span>{w.note[1]}</span></span>
                    {w.note[2] && <em className={w.note[2].startsWith('−') ? 'out' : ''}>{w.note[2]}</em>}
                  </div>
                </figure>
              </article>
            ))}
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

        <section className="wrap sect">
          <h2 className="h2 rise center ways-h"><span>Simple to use.</span><span className="soft">Serious about your money.</span></h2>
          <div className="why">
            {WHY.map(w => (
              <figure key={w.title} className="fade">
                <img src={w.img} alt="" width={1059} height={1323} loading="lazy" />
                <figcaption><b>{w.title}</b>{w.body}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="wrap sect faq-sect">
          <h2 className="h2 rise center ways-h"><span>Questions</span></h2>
          <div className="faq-narrow"><Faq items={FAQS} /></div>
          <p className="center faq-more fade"><Link className="ulink" href="/help">All answers <Arrow /></Link></p>
        </section>

        <section className="wrap sect">
          <div className="last">
            <div className="last-copy">
              <h2 className="h2 rise"><span>Be ready before</span><span className="soft">you need care.</span></h2>
              <p className="lead fade">Start with any amount.</p>
              <div className="btns fade"><a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a></div>
            </div>
            <img className="last-pic" src="/photos/saver.webp" alt="" width={1280} height={960} loading="lazy" />
          </div>
        </section>
      </main>
    </>
  )
}
