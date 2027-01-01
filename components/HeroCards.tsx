'use client'

import { useEffect, useRef, useState } from 'react'
import { startCards } from './heroGL'

// The three cards as real objects, lit in WebGL: the site's own card artwork
// (public/cards) on thin metal plates that rise edge-on, turn and fan open.
// Where WebGL can't run, a photograph of that same finished scene stands in.
export function HeroCards() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (!canvas.current) return
    const again = () => (run < 3 ? setRun(run + 1) : setFailed(true))
    return startCards(canvas.current, () => setFailed(true), again)
  }, [run])

  const label = 'Zome Silver, Gold and Onyx cards'
  if (failed) return (
    <picture>
      <source media="(max-width: 599px)" srcSet="/cards/hero-still-phone.webp" />
      <img className="hero-gl hero-still" src="/cards/hero-still.webp" alt={label} />
    </picture>
  )
  return <canvas key={run} ref={canvas} className="hero-gl" role="img" aria-label={label} />
}
