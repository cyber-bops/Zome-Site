'use client'

import { useEffect, useRef, useState } from 'react'

const naira = (k: number) => '₦' + Math.round(k).toLocaleString('en-NG')

function useSeen<T extends Element>(once = true) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect() } }, { threshold: .35 })
    io.observe(el)
    return () => io.disconnect()
  }, [once])
  return [ref, seen] as const
}

// A number that counts up to its value the first time it is seen.
export function CountUp({ to, cents = false, className }: { to: number; cents?: boolean; className?: string }) {
  const [ref, seen] = useSeen<HTMLSpanElement>()
  const [v, setV] = useState(to)
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0
    const t0 = performance.now(), d = 1600
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 4)
      setV(to * e)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    setV(0); raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref} className={className}>{naira(v)}{cents && <small>.00</small>}</span>
}

// The purse's latest few moments, one at a time, like notifications arriving.
export type Moment = { who: string; what: string; amount: string; out?: boolean; mark: string }
export function Moments({ items, every = 2800 }: { items: Moment[]; every?: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>(false)
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (!seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setAt(a => (a + 1) % items.length), every)
    return () => clearInterval(t)
  }, [seen, items.length, every])
  return (
    <div ref={ref} className="moments" aria-live="off">
      {items.map((m, i) => (
        <div key={i} className={`moment${i === at ? ' on' : i === (at + items.length - 1) % items.length ? ' gone' : ''}`} aria-hidden={i !== at}>
          <span className="m-ic">{m.mark}</span>
          <span className="m-t"><b>{m.who}</b><span>{m.what}</span></span>
          <em className={m.out ? 'out' : 'in'}>{m.amount}</em>
        </div>
      ))}
    </div>
  )
}

// Bars that rise one after another when seen: gifts arriving on a Care Fund.
export function Rise({ values, className }: { values: number[]; className?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>()
  const max = Math.max(...values)
  return (
    <div ref={ref} className={`rise-bars${seen ? ' up' : ''} ${className ?? ''}`} aria-hidden="true">
      {values.map((v, i) => <i key={i} className={`b${i} v${Math.max(1, Math.round((v / max) * 20))}`} />)}
    </div>
  )
}
