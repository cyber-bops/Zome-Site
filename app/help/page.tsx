import type { Metadata } from 'next'
import { Fragment } from 'react'
import { Faq, type QA } from '@/components/Faq'
import { links } from '@/lib/links'

export const metadata: Metadata = { title: 'Help', description: 'Answers about Care Purse, payments, Care Funds and merchant accounts, and how to reach the Zome team.' }

const PERSONAL: QA[] = [
  ['What is Care Purse?', 'Care Purse is where you keep money specifically for healthcare. Add money, earn interest where available, and use your balance to pay for care.'],
  ['How do I add money?', 'You can add money by bank transfer from any bank app. Zome shows you the account details, amount and applicable fee before you make the transfer. You can also link your bank account and use direct debit where available.'],
  ['How do I pay a clinic or pharmacy?', 'Open your payment code and show the six digits to the provider. You can also approve a bill sent to your phone using your PIN.'],
  ['Can family and friends add money to my Care Purse?', 'Yes. Share your family link and anyone can send money to your Care Purse, even if they don’t have a Zome account.'],
  ['Why does Zome ask for my BVN?', 'We use your BVN or NIN to verify your identity, as required for financial services. You can start saving before completing verification, but you’ll need to verify your identity to access additional features and limits.'],
  ['Why did I receive a sign-in verification code?', 'We send a code when you sign in from a new device or browser. It’s an extra layer of protection to make sure it’s really you.'],
]
const FUND: QA[] = [
  ['Who can start a Care Fund?', 'Anyone with a fully set-up Zome account can start one. If the fund is for someone else, you must have their consent, or their guardian’s consent, before sharing their details.'],
  ['Where does the money go?', 'Money raised through Care Fund is held for the patient’s healthcare and paid only to verified hospitals, clinics, laboratories and pharmacies. It is never paid into a personal account.'],
  ['What happens if we don’t reach the target?', 'The money raised still goes towards the patient’s healthcare, less applicable fees. You don’t have to reach the full target before payments can be made.'],
  ['What happens if a Care Fund is stopped?', 'Any remaining money is returned to contributors according to their contributions, less applicable transfer fees. If we need additional bank details to process a refund, our support team will contact you.'],
]
const MERCHANT: QA[] = [
  ['How do patients pay us?', 'Patients can show you their six-digit payment code, or you can send them a bill to approve with their PIN. They can pay using their Care Purse or eligible Care Fund contributions.'],
  ['When do we receive our money?', 'Payments appear in your merchant balance. You can transfer available funds to your business bank account whenever you choose. Any applicable fee is shown before you confirm.'],
  ['How do we join Zome as a merchant?', <Fragment key="join">Sign up through the <a href={links.merchant.start}>merchant dashboard</a>. We’ll verify your business and confirm your business bank account before you start accepting payments.</Fragment>],
  ['Can other members of our team use Zome?', 'Yes. You can invite team members and give them their own sign-ins. Only business owners can withdraw funds.'],
]

export default function Help() {
  return (
    <main className="help">
      <section className="wrap page-hero">
        <span className="tag">Help</span>
        <h1 className="h1 rise"><span>What would you like to know?</span></h1>
        <p className="lead fade">Find answers about your Care Purse, payments, Care Funds and merchant accounts. Still need help? Send us a message.</p>
        <div className="contact-strip fade">
          <span><b>Support</b><a className="sel" href={`mailto:${links.support}`}>{links.support}</a></span>
          <span><b>Privacy</b><a className="sel" href={`mailto:${links.privacy}`}>{links.privacy}</a></span>
        </div>
      </section>
      <section className="wrap sect" id="personal"><div className="sect-head"><span className="tag">Care Purse</span></div><Faq items={PERSONAL} /></section>
      <section className="wrap sect" id="care-fund"><div className="sect-head"><span className="tag">Care Fund</span></div><Faq items={FUND} /></section>
      <section className="wrap sect" id="merchants"><div className="sect-head"><span className="tag">Merchants</span></div><Faq items={MERCHANT} /></section>
      <section className="wrap closer">
        <h2 className="h2 rise"><span>Still have a question?</span></h2>
        <p className="lead center fade">We’re happy to help. Send us an email and someone from our team will get back to you.</p>
        <div className="btns center fade"><a className="pill-btn" href={`mailto:${links.support}`}><span className="dot" />Contact support</a></div>
      </section>
    </main>
  )
}
