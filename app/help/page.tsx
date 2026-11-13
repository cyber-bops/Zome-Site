import type { Metadata } from 'next'
import Link from 'next/link'
import { links } from '@/lib/links'

export const metadata: Metadata = { title: 'Help', description: 'Answers about Care Purse, paying for care, Care Fund and getting paid as a merchant, and how to reach Zome.' }

type QA = [q: string, a: React.ReactNode]
const PERSONAL: QA[] = [
  ['What is Care Purse?', 'Money you set aside for your health, in your name. It’s collected and held by licensed payment partners; Zome keeps the record of what’s yours. Zome is not a bank.'],
  ['How do I add money?', 'By bank transfer from any bank app: Zome shows the account, the amount and the fee before you pay. You can also link a bank account and add money by direct debit, on a schedule you set.'],
  ['How do I pay a clinic or pharmacy?', 'Open your pay code and read the six digits to them, or approve the bill they send you with your PIN. Nothing leaves your Care Purse without your PIN.'],
  ['What is a family link?', 'A link you share with family. Anyone can send money to your Care Purse through it, without a Zome account, and they get a receipt.'],
  ['Why does Zome ask for my BVN?', 'Every wallet in Nigeria has to know who it belongs to. You can save before you add it; adding it lets you pay and add more.'],
  ['I signed in on a new browser and got an email code. Why?', 'It keeps your account safe: the first time you sign in somewhere new, we check it’s really you. On the web you’re also signed out after 15 minutes with nothing done.'],
]
const FUND: QA[] = [
  ['Who can start a Care Fund?', 'Anyone fully set up on Zome. If it’s for someone else, they (or their guardian) must agree to their name and care being shown.'],
  ['Where does the money go?', 'It’s held for care and paid only to verified hospitals, clinics, labs and pharmacies. Never to a personal account.'],
  ['What if the target isn’t reached?', 'Everything raised, less fees, still pays for the patient’s care.'],
  ['What if a fund is stopped?', 'What’s left goes back to each giver’s bank account, in proportion to their gift, less the transfer fee. If the bank didn’t pass on your account, we’ll contact you to arrange it.'],
]
const MERCHANT: QA[] = [
  ['How do patients pay us?', 'They read out their six-digit pay code and you type it in, or you send a bill they approve with their PIN. Patients can pay from Care Purse, family gifts and Care Funds.'],
  ['When do we get the money?', 'Payments build up as your balance. You pay out to your bank account whenever you choose, and any fee is shown before you confirm.'],
  ['How do we join?', <>Sign up on the <a href={links.merchant.start}>merchant dashboard</a>. We check your business and confirm your bank account by name before you take payments.</>],
  ['Can our front desk use it?', 'Yes. Add team members with their own sign-in. Only owners can pay out.'],
]

function List({ items }: { items: QA[] }) {
  return <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}<i aria-hidden="true" /></summary><div className="ans">{a}</div></details>)}</div>
}

export default function Help() {
  return (
    <main className="help">
      <section className="wrap page-hero">
        <span className="tag">Help</span>
        <h1 className="h1 rise"><span>How can we help?</span></h1>
        <p className="lead fade">Answers to what people ask most. Can’t find yours? Write to us; a person answers.</p>
        <div className="contact-strip fade">
          <span><b>Support</b><span className="sel">{links.support}</span></span>
          <span><b>Privacy</b><span className="sel">{links.privacy}</span></span>
        </div>
      </section>
      <section className="wrap sect" id="personal"><div className="sect-head"><span className="tag">Care Purse</span></div><List items={PERSONAL} /></section>
      <section className="wrap sect" id="care-fund"><div className="sect-head"><span className="tag">Care Fund</span></div><List items={FUND} /></section>
      <section className="wrap sect" id="merchants"><div className="sect-head"><span className="tag">Merchants</span></div><List items={MERCHANT} /></section>
      <section className="wrap closer">
        <p className="lead center">The full rules are in the <Link href="/terms">Terms of Service</Link> and the <Link href="/privacy">Privacy Policy</Link>.</p>
      </section>
    </main>
  )
}
