import { Card } from './Card'

// Silver and Gold standing on their plinths, lit from above.
export function Stands() {
  return (
    <div className="stands" aria-hidden="true">
      <div className="stand st-silver"><Card metal="silver" /><span className="plinth" /></div>
      <div className="stand st-gold"><Card metal="gold" /><span className="plinth" /></div>
    </div>
  )
}
