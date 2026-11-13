'use client'

import { useEffect, useRef } from 'react'
import { clamp, glide, reducedMotion } from '@/lib/rings'

export type Line = { label: string; note?: string; amount: string; gift?: boolean }

// A thermal printer, in 3D: a dark machine set at an angle, the paper rising out of its
// slot header first as you scroll, line by line, as a shop till prints. The printer
// turns to face you as the receipt finishes and the stamp lands. --p (0 to 1) drives
// everything in CSS; it eases toward the scroll so the paper glides.
export function Printer({ title, sub, lines, total, totalLabel, foot, stamp = 'PAID' }: {
  title: string; sub: string[]; lines: Line[]; total: string; totalLabel: string; foot: string; stamp?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = reducedMotion()
    let fed = 0, raf = 0, last = 0
    const want = () => {
      if (reduce) return 1
      const r = el.getBoundingClientRect(), H = innerHeight
      return clamp((H * .95 - r.top) / (r.height * .72 + H * .12))
    }
    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(.05, last ? (now - last) / 1000 : 1 / 60); last = now
      const w = want()
      fed += (w - fed) * (reduce ? 1 : glide(dt, 7))
      if (Math.abs(w - fed) < .0008) fed = w
      el.style.setProperty('--p', fed.toFixed(4))
      el.classList.toggle('stamped', fed > .97)
      if (fed !== w) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame) }
    addEventListener('scroll', wake, { passive: true })
    addEventListener('resize', wake)
    wake()
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', wake); removeEventListener('resize', wake) }
  }, [])

  return (
    <div className="printer-slot" ref={ref}>
      <div className="scene">
        <div className="feed">
          <div className="receipt" role="img" aria-label={`${title}: ${lines.map(l => `${l.label} ${l.amount}`).join(', ')}. ${totalLabel} ${total}.`}>
            <div className="zig" />
            <div className="rh"><b>{title}</b>{sub.map(s => <span key={s}>{s}</span>)}</div>
            {lines.map(l => (
              <div key={l.label + l.amount} className={`rl${l.gift ? ' in' : ''}`}>
                <span>{l.label}{l.note && <><br />{l.note}</>}</span><span>{l.amount}</span>
              </div>
            ))}
            <div className="tot"><span>{totalLabel}</span><span>{total}</span></div>
            <div className="rf">{foot}</div>
            <div className="bars" />
            <div className="stamp">{stamp}</div>
          </div>
        </div>
        <Machine />
      </div>
      <div className="floor" aria-hidden="true" />
    </div>
  )
}

export function Machine() {
  return (
    <div className="machine" aria-hidden="true">
      <div className="mouth" />
      <div className="lid" />
      <div className="face"><span className="led" /><span className="brand">ZOME</span><span className="vent" /></div>
    </div>
  )
}
