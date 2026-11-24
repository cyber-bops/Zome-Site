'use client'

import { useEffect, useRef } from 'react'
import { links } from '@/lib/links'
import { HandPhone } from './HandPhone'

// Care Purse: a hand reaches up into the screen holding the phone, the app playing on
// it. The section holds still while it's read; the hand rises in from below as it
// arrives, settles, and lowers away as it leaves. The arm always ends at the edges of
// the screen (its left and bottom), so the photograph is never cut on the page.
const ease = (x: number) => 1 - Math.pow(1 - x, 3)
const clamp = (v: number) => Math.min(1, Math.max(0, v))

export function PurseScene() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('moving')
    let raf = 0
    const draw = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight))
      // 1 = below the screen, 0 = in place.
      const h = r.top > 0 ? 1 - ease(clamp(1 - r.top / innerHeight)) * .55 // still arriving: the first lift
        : p < .22 ? (1 - ease(p / .22)) * .45                               // the rest of the lift
        : p > .8 ? ease((p - .8) / .2)                                      // lowering away
        : 0
      el.style.setProperty('--h', h.toFixed(4))
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
    draw()
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick) }
  }, [])

  return (
    <section ref={ref} className="ps" id="purse" aria-labelledby="purse-h">
      <div className="ps-pin">
        <div className="ps-hand"><HandPhone /></div>
        <div className="ps-copy">
          <span className="tag">Care Purse</span>
          <h2 className="h2" id="purse-h"><span className="soft">Your health money,</span><span>ready at the counter.</span></h2>
          <p className="lead">Save at your own pace, let family add to it, and pay any clinic, pharmacy or lab on Zome from the app.</p>
          <div className="hm-notes" aria-hidden="true">
            <div className="ph-toast"><span className="ph-tk">₦</span><span className="ph-tt"><b>From Mum</b><span>“For your check-up”</span></span><span className="ph-amt in">+₦10,000</span></div>
            <div className="ph-toast"><span className="ph-tk">✓</span><span className="ph-tt"><b>Paid Lagoon Hospital</b><span>Receipt sent to you both</span></span></div>
          </div>
          <div><a className="pill-btn" href={links.personal.start}><span className="dot" />Get started</a></div>
        </div>
      </div>
    </section>
  )
}
