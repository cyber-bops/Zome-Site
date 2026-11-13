'use client'

import { useEffect, useRef } from 'react'
import { clamp, glide, reducedMotion } from '@/lib/rings'

export type Line = { label: string; note?: string; amount: string; gift?: boolean }

// A thermal printer, in 3D: a dark machine set at an angle, the paper rising out of its
// slot header first as you scroll, line by line, as a shop till prints. The printer
// turns to face you as the receipt finishes and the stamp lands. --p (0 to 1) drives
// everything in CSS; it eases toward the scroll so the paper glides. With a mouse, the
// printer leans toward the pointer and the paper's gloss follows it (--mx, --my).
export function Printer({ title, sub, lines, total, totalLabel, foot, stamp = 'PAID' }: {
  title: string; sub: string[]; lines: Line[]; total: string; totalLabel: string; foot: string; stamp?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = reducedMotion()
    let fed = 0, raf = 0, last = 0, stamped = false
    const m = { x: 0, y: 0, tx: 0, ty: 0 }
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
      const k = glide(dt, 5)
      m.x += (m.tx - m.x) * k; m.y += (m.ty - m.y) * k
      const still = Math.abs(m.tx - m.x) < .002 && Math.abs(m.ty - m.y) < .002
      if (still) { m.x = m.tx; m.y = m.ty }
      el.style.setProperty('--p', fed.toFixed(4))
      el.style.setProperty('--mx', m.x.toFixed(3))
      el.style.setProperty('--my', m.y.toFixed(3))
      const now2 = fed > .97
      if (now2 !== stamped) {
        stamped = now2
        el.classList.toggle('stamped', stamped)
        // The stamp lands: the paper takes the hit.
        if (stamped && !reduce) { el.classList.remove('thump'); void el.offsetWidth; el.classList.add('thump') }
      }
      if (fed !== w || !still) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const fine = !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      m.tx = clamp((e.clientX - r.left) / r.width, 0, 1) * 2 - 1
      m.ty = clamp((e.clientY - r.top) / r.height, 0, 1) * 2 - 1
      wake()
    }
    const leave = () => { m.tx = 0; m.ty = 0; wake() }
    if (fine) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave) }
    addEventListener('scroll', wake, { passive: true })
    addEventListener('resize', wake)
    wake()
    return () => {
      cancelAnimationFrame(raf); removeEventListener('scroll', wake); removeEventListener('resize', wake)
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="printer-slot" ref={ref}>
      <div className="scene">
        <div className="feed">
          <div className="receipt" role="img" aria-label={`${title}: ${lines.map(l => `${l.label} ${l.amount}`).join(', ')}. ${totalLabel} ${total}.`}>
            <div className="zig" />
            <div className="gloss" aria-hidden="true" />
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
      <div className="lid"><span className="cutter" /><span className="screw l" /><span className="screw r" /></div>
      <div className="mouth" />
      <div className="face"><span className="led" /><span className="brand">ZOME</span><span className="vent" /></div>
      <span className="leg l" /><span className="leg r" />
    </div>
  )
}
