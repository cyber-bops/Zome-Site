'use client'

import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '@/lib/rings'
import { Machine } from './Printer'

// The merchant's till: payments keep printing at the slot and push the older ones up
// until they fade. Example payments, not real ones.
const PEOPLE: [string, string][] = [['Ada O.', 'Pay code'], ['Mum’s knee surgery', 'Care Fund'], ['Tunde B.', 'Bill approved'], ['Chiamaka E.', 'Pay code'], ['Family of Bayo', 'Care Fund'], ['Ngozi A.', 'Bill approved'], ['Ifeanyi K.', 'Pay code']]
const AMOUNTS = [5000, 100000, 12800, 3500, 45000, 22000, 7600, 15000, 2500]
type Row = { id: number; who: string; how: string; amount: number; at: string }
const make = (n: number): Row => {
  const [who, how] = PEOPLE[n % PEOPLE.length]
  const hh = 9 + Math.floor(n / 2) % 8, mm = (n * 7) % 60
  return { id: n, who, how, amount: AMOUNTS[n % AMOUNTS.length], at: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}` }
}

export function Till() {
  const [rows, setRows] = useState<Row[]>(() => Array.from({ length: 7 }, (_, i) => make(i)))
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    let n = 7, visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    if (box.current) io.observe(box.current)
    const t = setInterval(() => {
      if (!visible || document.hidden) return
      const row = make(n++)
      setRows(r => [...r.slice(-11), row])
    }, 2600)
    return () => { clearInterval(t); io.disconnect() }
  }, [])
  return (
    <div className="till" ref={box} aria-hidden="true">
      <div className="tape">
        <div className="roll">
          <div className="roll-head"><b>Healing Hands Pharmacy</b><span>TODAY · ZOME PAYMENTS</span></div>
          {rows.map((r, i) => (
            <div key={r.id} className={`ln${i === rows.length - 1 && r.id > 6 ? ' new' : ''}`}>
              <b>{r.who}</b><b>+₦{r.amount.toLocaleString('en-NG')}</b>
              <span>{r.how} · {r.at}</span><span>PAID</span>
            </div>
          ))}
        </div>
      </div>
      <Machine />
    </div>
  )
}

// The pay code on a flip board: every few seconds a new code clatters in.
export function Flip() {
  const [code, setCode] = useState('917633')
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return
    const t = setInterval(() => {
      if (document.hidden) return
      setCode(String(Math.floor(Math.random() * 1e6)).padStart(6, '0'))
      setTick(x => x + 1)
    }, 4200)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flip" role="img" aria-label="A six-digit pay code">
      {code.split('').map((d, i) => (
        <span key={`${i}-${tick}`} className={`d${i === 3 ? ' gap' : ''}${tick ? ' go' : ''}`}>
          <span style={{ animationDelay: `${i * 90}ms` }}>{d}</span>
        </span>
      ))}
    </div>
  )
}
