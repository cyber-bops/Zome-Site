import { Slab } from './Showcase'

// Silver behind, Gold in front: the same solid cards as the reveal, held at an angle.
export function Pair() {
  return (
    <div className="pair" aria-hidden="true">
      <div className="pair-card p-silver"><Slab metal="silver" /></div>
      <div className="pair-card p-gold"><Slab metal="gold" /></div>
    </div>
  )
}

export function One({ metal }: { metal: 'silver' | 'gold' }) {
  return <div className={`one o-${metal}`} aria-hidden="true"><div className="pair-card"><Slab metal={metal} /></div></div>
}
