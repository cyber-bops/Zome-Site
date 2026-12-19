import { ZomeLogo } from './Mark'

// The Care Card exactly as the app draws it (zome-web purse-card, its final look):
// an even metal with one soft light, the logo in the card's own ink, the tier at the
// right edge. No name, no chip, no rule.
export type Metal = 'silver' | 'gold' | 'onyx'
const CLASS: Record<Metal, string> = { silver: 'plain', gold: 'gold', onyx: 'biz' }
const TIER: Record<Metal, string> = { silver: 'Silver', gold: 'Gold', onyx: 'Onyx' }

export function Card({ metal, className }: { metal: Metal; className?: string }) {
  return (
    <div className={`purse-card ${CLASS[metal]} ${className ?? ''}`} role="img" aria-label={`Zome ${TIER[metal]} card`}>
      <span className="pc-glitter" />
      <span className="pc-top"><span className="pc-brand"><ZomeLogo className="zl" /></span><span className="pc-tier">{TIER[metal]}</span></span>
    </div>
  )
}
