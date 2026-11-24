'use client'

import { useEffect, useRef } from 'react'
import { links } from '@/lib/links'
import { Arrow } from './Mark'
import { HandPhone } from './HandPhone'

// The home page opens on a studio photograph: a hand holding the phone, the app
// playing on it, in a panel the colour of the photograph's backdrop. The panel sits
// inset under the header; as the page scrolls it grows until it fills the screen,
// the hand growing with it, then the page moves on to the rings. For less motion
// it simply fills the first screen.
const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (x: number) => 1 - Math.pow(1 - x, 3)

export function HeroScene() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('moving')
    let raf = 0
    const draw = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = ease(clamp(-r.top / (innerHeight * .75)))   // 0 inset … 1 full screen
      el.style.setProperty('--g', (1 - p).toFixed(4))
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
    draw()
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick) }
  }, [])

  return (
    <section ref={ref} className="hs" aria-labelledby="hero-h">
      <div className="hs-pin">
        <div className="hs-card">
          <div className="hs-hand"><HandPhone /></div>
          <div className="hs-copy">
            <h1 className="h1" id="hero-h"><span>Be ready for</span><span className="soft">the cost of care.</span></h1>
            <p className="lead">Save for healthcare, pay when you need it, and get help from the people around you.</p>
            <div className="hm-notes" aria-hidden="true">
              <div className="ph-toast"><span className="ph-tk">₦</span><span className="ph-tt"><b>From Mum</b><span>“For your check-up”</span></span><span className="ph-amt in">+₦10,000</span></div>
              <div className="ph-toast"><span className="ph-tk">✓</span><span className="ph-tt"><b>Paid Lagoon Hospital</b><span>Receipt sent to you both</span></span></div>
            </div>
            <div className="go">
              <a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a>
              <a className="ulink" href="#stage">How it works <Arrow /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
