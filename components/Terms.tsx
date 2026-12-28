'use client'

import { useRef } from 'react'
import Link from 'next/link'

// "Terms apply" opens the Disclosure sheet: short headed sections, plain words.
const SECTIONS: [string, string][] = [
  ['Care Purse', 'Money is held by licensed payment partners. Zome is not a bank. You can pay your own money to any Nigerian bank account with your PIN; a minimum amount, fees and limits apply.'],
  ['Family Link and employer money', 'Money sent through a Family Link, or given by your employer, can only be spent on care. It cannot be withdrawn as cash.'],
  ['Gold cover', 'Provided by a licensed HMO. Zome is not an insurer. Each year: hospital stays up to ₦400,000, outpatient care up to ₦250,000, pharmacy up to ₦50,000. Smaller limits apply to some services.'],
  ['Waiting periods', 'Admission (8 general-ward days a year) from month 2. Surgery (up to ₦70,000) from month 6. Maternity (up to ₦50,000) from month 11.'],
  ['Not covered', 'Long-term conditions, ICU, CT and MRI scans, ambulance, cancer care and dialysis.'],
  ['Gold fee', '₦12,000 a quarter from your Care Purse. It pays for cover and is not saved for you. You can turn renewal on or off.'],
  ['Interest', 'Your Care Purse earns interest only when a rate is shown in the app.'],
]

export function Terms() {
  const sheet = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" className="terms-link" onClick={() => sheet.current?.showModal()}><i aria-hidden="true">i</i>Terms apply</button>
      <dialog ref={sheet} className="terms-sheet" aria-labelledby="terms-title" onClick={e => { if (e.target === sheet.current) sheet.current?.close() }}>
        <div className="terms-in">
          <button type="button" className="terms-x" aria-label="Close" onClick={() => sheet.current?.close()}>×</button>
          <h2 id="terms-title">Disclosure</h2>
          {SECTIONS.map(([h, p]) => <section key={h}><h3>{h}</h3><p>{p}</p></section>)}
          <p className="terms-more">The full rules are in our <Link href="/terms">Terms of Service</Link>.</p>
        </div>
      </dialog>
    </>
  )
}
