import { Slab } from './Showcase'

// The site's own solid card (Slab), so the hero matches every other card. The stack
// rises edge-on from the foot of the hero, turns and fans open. Motion is all CSS.
const METALS = ['silver', 'gold', 'onyx'] as const

export function HeroCards() {
  return (
    <div className="hc" aria-hidden="true">
      {METALS.map((m) => (
        <div key={m} className={`hc-card hc-${m}`}>
          <div className="hc-turn"><Slab metal={m} /></div>
        </div>
      ))}
    </div>
  )
}
