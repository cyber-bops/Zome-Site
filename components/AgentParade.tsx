'use client'

import { useEffect, useRef, useState } from 'react'
import { AgentFace, type AgentID } from './AgentFace'

// The billing agents in a strip, the way Gumloop's hero shows its characters: small,
// close together, stepping along every so often on a snappy ease; each grows in at
// the right, sits full size in the middle three places, and shrinks away at the
// left, at its own slight tilt. Only while on screen; still for less motion.
const ORDER: AgentID[] = ['checker', 'appeals', 'followup']
const TILT = [-14, 9, -6, 16, -10, 4, 12, -16, 7, -3]
const SIZE = 44, GAP = 4, STEP = SIZE + GAP
// Scale by place in the strip: 0 leaving (left), 2 the middle, 4 arriving (right).
const SCALE = [0, .6, 1, .6, 0]

export function AgentParade() {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: .3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setStep(s => s + 1), 1150)
    return () => clearInterval(t)
  }, [live])

  const items = Array.from({ length: SCALE.length + 1 }, (_, k) => step + k)
  return (
    <div ref={ref} className="parade" aria-hidden="true">
      <div className="parade-track" style={{ transform: `translateX(${-step * STEP}px)` }}>
        {items.map(i => {
          const slot = i - step
          const scale = SCALE[slot] ?? 0
          const wrap = (n: number, m: number) => ((n % m) + m) % m
          return (
            <div key={i} className="parade-item" style={{ left: i * STEP, transform: `scale(${scale})` }}>
              <div className="parade-tilt" style={{ transform: `rotate(${TILT[wrap(i, TILT.length)]}deg)` }}>
                <AgentFace agent={ORDER[wrap(i, 3)]} size={SIZE} mood={live && slot === 2 ? 'happy' : 'live'} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
