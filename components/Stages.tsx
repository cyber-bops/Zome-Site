// The product, shown as it is: a claims screen and a Treasury screen drawn in the
// dashboard's own pieces (Pleek's product-first stage). Names, HMOs and amounts are
// made up for the picture; nothing here is a price or a rate.

const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

export function ClaimsStage() {
  const rows: [string, string, string, 'paid' | 'wait' | 'query' | 'part', string][] = [
    ['A. Okafor', 'Consultation, malaria test', '₦18,500', 'paid', 'Paid'],
    ['T. Bello', 'Antenatal visit', '₦12,000', 'wait', 'Sent'],
    ['C. Eze', 'Chest X-ray', '₦25,000', 'query', 'Queried'],
    ['M. Yusuf', 'Admission, 2 nights', '₦96,000', 'part', 'Part paid'],
    ['F. Adeyemi', 'Physiotherapy, 3 sessions', '₦45,000', 'paid', 'Paid'],
  ]
  return (
    <div className="p-stage claims-stage fade" aria-hidden="true">
      <div className="p-ui p-main">
        <div className="p-ui-top">
          <span className="p-ui-title">Claims</span>
          <span className="p-pill p-violet"><i />Crestline HMO · November</span>
        </div>
        <div className="p-tiles">
          <div className="p-t"><span>Sent this month</span><b>₦2,418,600</b><em className="p-chip p-blue">38 claims</em></div>
          <div className="p-t"><span>Paid</span><b>₦1,906,250</b><em className="p-chip p-green">↑ ₦184,500 today</em></div>
          <div className="p-t"><span>Queried</span><b>3</b><em className="p-chip p-amber">Letters ready</em></div>
        </div>
        <div className="p-claims">
          {rows.map(([who, what, amt, k, label]) => (
            <div className="p-cl" key={who}>
              <span className="p-who"><b>{who}</b><span>{what}</span></span>
              <span className="p-amt">{amt}</span>
              <span className={`p-st p-${k}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui p-feed">
        <div className="p-ui-top"><span className="p-ui-title">Your agents</span><span className="p-pill p-green"><i />Working</span></div>
        <div className="p-ev"><span className="p-ic p-violet">✓</span><span><b>Claim Checker</b>Fixed 4 claims against your tariff before they went out.</span></div>
        <div className="p-ev"><span className="p-ic p-green">₦</span><span><b>Crestline HMO</b>Paid ₦184,500 on batch 0412.</span></div>
        <div className="p-ev"><span className="p-ic p-amber">✎</span><span><b>Appeal Writer</b>Letter ready: ₦14,000 short on M. Yusuf.</span></div>
        <div className="p-ev"><span className="p-ic p-blue">↻</span><span><b>Follow-up</b>Reminded Northgate HMO: batch 45 days unpaid.</span></div>
      </div>
    </div>
  )
}

export function TreasuryStage() {
  // A year of a plan growing: the balance, and the interest credited each month on top.
  const bal = [38, 42, 44, 52, 55, 61, 64, 70, 74, 80, 86, 92]
  const int = [3, 4, 4, 5, 6, 6, 7, 7, 8, 9, 9, 10]
  return (
    <div className="p-stage tr-stage fade" aria-hidden="true">
      <div className="p-ui p-main">
        <div className="p-ui-top">
          <span className="p-ui-title">Treasury</span>
          <span className="p-pill p-amber"><i />2 plans</span>
        </div>
        <div className="p-tiles p-two">
          <div className="p-t"><span>In plans</span><b>₦11,250,000</b><em className="p-chip p-green">↑ earning daily</em></div>
          <div className="p-t"><span>Earned so far</span><b>₦612,480.37</b><em className="p-chip p-amber">Credited monthly</em></div>
        </div>
        <div className="p-bars">
          {bal.map((b, i) => (
            <div className="p-bar-col" key={months[i]}>
              <div className="p-bar-pair">
                <span className="p-bar p-mint" style={{ height: `${b}%`, transitionDelay: `${i * 45}ms` }} />
                <span className="p-bar p-gold" style={{ height: `${int[i] * 3}%`, transitionDelay: `${i * 45 + 120}ms` }} />
              </div>
              <span className="p-m">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-ui p-feed">
        <div className="p-plan">
          <div className="p-plan-top"><b>Equipment fund</b><span className="p-chip p-amber">12 months</span></div>
          <span className="p-why">New ultrasound machine</span>
          <span className="p-pb"><i style={{ width: '64%' }} /></span>
          <span className="p-plan-foot"><span>₦8,000,000</span><span>Ends 23 Nov 2027</span></span>
        </div>
        <div className="p-plan">
          <div className="p-plan-top"><b>Rent reserve</b><span className="p-chip p-violet">Until 1 Jun</span></div>
          <span className="p-why">Next year’s rent</span>
          <span className="p-pb"><i style={{ width: '38%' }} /></span>
          <span className="p-plan-foot"><span>₦3,250,000</span><span>Ends 1 Jun 2027</span></span>
        </div>
        <div className="p-ev"><span className="p-ic p-green">↩</span><span><b>Plan ended</b>₦3,151,000 back in your Wallet.</span></div>
      </div>
    </div>
  )
}
