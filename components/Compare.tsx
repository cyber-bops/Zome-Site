import { One } from './Stands'
import { links } from '@/lib/links'

// Silver beside Gold, line by line. Gold keeps everything Silver does and adds cover.
// Cover limits are the app's own (backend hmo.GoldBenefits).
const ROWS: [string, string | boolean, string | boolean][] = [
  ['Care Purse for health money', true, true],
  ['Pay clinics, pharmacies and labs with your PIN', true, true],
  ['Family top you up by link', true, true],
  ['Hospital stays, a year', false, 'Up to ₦400,000 (8 ward days, from month 2)'],
  ['Outpatient care, a year', false, 'Up to ₦250,000'],
  ['Pharmacy, a year', false, 'Up to ₦50,000'],
  ['Doctor visits', false, true],
]

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <td><span className="yes" aria-hidden="true">✓</span><span className="sr-only">Included</span></td>
  if (v === false) return <td><span className="no" aria-hidden="true">–</span><span className="sr-only">Not included</span></td>
  return <td>{v}</td>
}

export function Compare() {
  return (
    <section className="compare" id="compare">
      <div className="wrap compare-in">
        <h2 className="h2 rise"><span>Find your <em>fit</em></span></h2>
        <p className="fade">Silver or Gold. One card, one Care Purse.</p>
        <div className="heads">
          <div className="head fade"><One metal="silver" /><h3>Silver</h3><p className="head-price">Free</p><p>to open</p><a className="btn glass" href={links.personal.start}>Get Zome</a></div>
          <div className="head gold fade"><One metal="gold" /><h3>Gold</h3><p className="head-price">₦12,000</p><p>a quarter</p><a className="btn pink" href={links.personal.start}>Get Gold</a></div>
        </div>
        <table className="vs">
          <caption className="sr-only">Zome Silver and Gold compared</caption>
          <thead><tr><td /><th scope="col">Silver</th><th scope="col">Gold</th></tr></thead>
          <tbody>{ROWS.map(([k, s, g]) => <tr key={k}><th scope="row">{k}</th><Cell v={s} /><Cell v={g} /></tr>)}</tbody>
        </table>
      </div>
    </section>
  )
}
