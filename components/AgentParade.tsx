'use client'

import { useEffect, useRef, useState } from 'react'
import { AgentFace, type AgentID } from './AgentFace'

// The three billing agents in a row, taking turns: the one at work hops, looks
// pleased, and a note under it says what it just did; then the next. Only while on
// screen; still (all three resting, no notes) for less motion.
const CREW: { id: AgentID; name: string; did: string }[] = [
  { id: 'checker', name: 'Claim Checker', did: 'Checked 38 claims' },
  { id: 'appeals', name: 'Appeal Writer', did: 'Wrote 2 appeals' },
  { id: 'followup', name: 'Follow-up', did: 'Chased 3 HMOs' },
]

export function AgentParade() {
  const ref = useRef<HTMLDivElement>(null)
  const [turn, setTurn] = useState(-1)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: .4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!live) return
    setTurn(t => (t < 0 ? 0 : t))
    const t = setInterval(() => setTurn(n => (n + 1) % CREW.length), 2200)
    return () => clearInterval(t)
  }, [live])

  return (
    <div ref={ref} className="crew" aria-hidden="true">
      {CREW.map((a, i) => (
        <div key={a.id} className="crew-one" data-on={live && turn === i || undefined}>
          <span className="crew-face"><AgentFace agent={a.id} size={60} mood={live && turn === i ? 'happy' : 'live'} /></span>
          <b>{a.name}</b>
          <span className="crew-did">{a.did}</span>
        </div>
      ))}
    </div>
  )
}
