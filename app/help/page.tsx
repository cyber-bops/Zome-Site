import type { Metadata } from 'next'
import { Faq, type QA } from '@/components/Faq'
import { links } from '@/lib/links'

export const metadata: Metadata = { title: 'Help', description: 'Answers about Care Purse, cards and cover, Care Fund and Zome for Teams, and how to reach the Zome team.' }

const PERSONAL: QA[] = [
  ['What is Care Purse?', 'Care Purse is where you keep money specifically for healthcare. Add money, earn interest where available, and use your balance to pay for care.'],
  ['How do I add money?', 'You can add money by bank transfer from any bank app. Zome shows you the account details, amount and applicable fee before you make the transfer. You can also link your bank account and use direct debit where available.'],
  ['How do I pay a clinic or pharmacy?', 'Pay from your Care Purse in the Zome app at the counter, or approve a bill the provider sends to your phone with your PIN.'],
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
const CARDS: QA[] = [
  ['What are Silver, Gold and Onyx?', 'Your Care Card comes in three metals. Silver is your Care Purse, free to open. Gold adds hospital cover, paid quarterly from your Care Purse. Onyx is cover that comes from your work or another organisation.'],
  ['What does Gold cover?', 'Hospital stays up to ₦400,000 a year, outpatient care up to ₦250,000 a year, pharmacy up to ₦50,000 a year, and doctor visits.'],
  ['How do I pay for Gold?', 'From your Care Purse, with your PIN. It renews from your Care Purse each quarter, so keep enough there before your renewal date.'],
  ['Is Zome an insurer?', 'No. Gold’s hospital cover is provided by a licensed HMO. Zome puts it on your card, beside your Care Purse.'],
]
const TEAMS: QA[] = [
  ['What is Zome for Teams?', 'A dashboard for organisations that cover people’s care. You fund one pool, and everyone gets Onyx: hospital cover and health savings, at one price a quarter.'],
  ['How does the pool get money?', 'By bank transfer to the pool’s own account number, any amount, any time.'],
  ['When do people get their savings?', 'When their quarter starts: when they join, then every three months. If the pool is short, people are covered as soon as money arrives, longest-standing members first.'],
  ['What happens when someone leaves?', 'Their cover stops renewing and runs to the end of the period paid. Their savings are theirs to keep, unless you turned on vesting.'],
]

export default function Help() {
  return (
    <main className="help">
      <section className="wrap page-hero">
        <p className="eyebrow fade">Help</p>
        <h1 className="h1 rise"><span>How can we <em>help</em>?</span></h1>
        <p className="lede fade">Answers about your Care Purse, your card and cover, Care Fund and Zome for Teams. Still stuck? Write to us and a person will reply.</p>
        <div className="contact-strip fade">
          <span><b>Support</b><a className="sel" href={`mailto:${links.support}`}>{links.support}</a></span>
          <span><b>Privacy</b><a className="sel" href={`mailto:${links.privacy}`}>{links.privacy}</a></span>
        </div>
      </section>
      <section className="wrap sect" id="personal"><div className="sect-head"><span className="tag">Care Purse</span></div><Faq items={PERSONAL} /></section>
      <section className="wrap sect" id="care-fund"><div className="sect-head"><span className="tag">Care Fund</span></div><Faq items={FUND} /></section>
      <section className="wrap sect" id="cards"><div className="sect-head"><span className="tag">Cards and cover</span></div><Faq items={CARDS} /></section>
      <section className="wrap sect" id="teams"><div className="sect-head"><span className="tag">Zome for Teams</span></div><Faq items={TEAMS} /></section>
      <section className="wrap sect closer">
        <h2 className="h2 rise center"><span>Still have a question?</span></h2>
        <p className="lede fade">Send us an email and someone from our team will get back to you.</p>
        <div className="btns center fade"><a className="btn pink" href={`mailto:${links.support}`}>Email support</a></div>
      </section>
    </main>
  )
}
