'use client'

import { useEffect, useState } from 'react'

// Small motions that make the business page feel like a working day: scroll
// tells the dashboard shots to rise and settle, photos drift a little, and in
// the hero new payments keep arriving. All of it stays still for anyone who
// asks for less motion.

/** Writes each [data-scroll] element's progress through the screen (0 below, 1 settled) to --p. */
export function ScrollMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll]'))
    let raf = 0
    const draw = () => {
      raf = 0
      const h = innerHeight
      for (const el of els) {
        const r = el.getBoundingClientRect()
        // 0 when its top is at the bottom of the screen, 1 when it reaches 30% from the top
        const p = Math.min(1, Math.max(0, (h - r.top) / (h * 0.7)))
        el.style.setProperty('--p', p.toFixed(3))
        // how far its middle is from the screen's middle, -1 … 1, for drift
        const d = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h))
        el.style.setProperty('--d', d.toFixed(3))
      }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }
    draw()
    // place cards: the colour photo opens from wherever the pointer comes in
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.places figure'))
    const place = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect()
      el.style.setProperty('--x', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
      el.style.setProperty('--y', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
    }
    const at = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement, photo = el.querySelector<HTMLElement>('img:not(.dith)')
      if (e.type === 'pointerenter') {
        // jump the closed circle to the pointer with no animation, then open it from there
        el.classList.add('snap'); place(e); if (photo) void photo.offsetWidth; el.classList.remove('snap')
        requestAnimationFrame(() => el.classList.add('open'))
      } else { place(e); el.classList.remove('open') }
    }
    cards.forEach(c => { c.addEventListener('pointerenter', at); c.addEventListener('pointerleave', at) })
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    document.documentElement.classList.add('alive')
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick); cards.forEach(c => { c.removeEventListener('pointerenter', at); c.removeEventListener('pointerleave', at) }) }
  }, [])
  return null
}

const PAYMENTS = [
  ['₦12,500.00', 'Consultation', 'A. Okafor'],
  ['₦4,800.00', 'Amoxicillin and paracetamol', 'K. Danjuma'],
  ['₦28,000.00', 'Ultrasound scan', 'B. Adeyemi'],
  ['₦6,500.00', 'Malaria test', 'U. Nwosu'],
  ['₦18,000.00', 'Dental check-up', 'S. Bello'],
] as const

/** A payment notice that arrives, stays a moment and makes way for the next. */
export function PayToast() {
  const [i, setI] = useState(0)
  const [still, setStill] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return }
    const t = setInterval(() => setI(n => (n + 1) % PAYMENTS.length), 3400)
    return () => clearInterval(t)
  }, [])
  const [amount, what, who] = PAYMENTS[i]
  return (
    <div className="pay-toast" aria-hidden="true">
      <div className={`pay-toast-in${still ? ' still' : ''}`} key={i}>
        <span className="pay-tick">✓</span>
        <span className="pay-txt"><b>{amount} paid</b><span>{what} · {who}</span></span>
        <span className="pay-now">just now</span>
      </div>
    </div>
  )
}
