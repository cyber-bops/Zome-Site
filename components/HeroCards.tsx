'use client'

import { useEffect, useRef, useState } from 'react'
import { Slab } from './Showcase'
import { startCards } from './heroGL'

// The three cards as real objects, lit in WebGL: the site's own card artwork
// (public/cards) on thin metal plates that rise edge-on, turn and fan open.
// Without WebGL the same cards are drawn flat in CSS.
const METALS = ['silver', 'gold', 'onyx'] as const

export function HeroCards() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [flat, setFlat] = useState(false)
  useEffect(() => {
    if (!canvas.current) return
    return startCards(canvas.current, () => setFlat(true))
  }, [])

  if (!flat) return <canvas ref={canvas} className="hero-gl" role="img" aria-label="Zome Silver, Gold and Onyx cards" />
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
