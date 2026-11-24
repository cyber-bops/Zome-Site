'use client'

import { useEffect, useRef, useState } from 'react'
import { AgentFace, type AgentID } from './AgentFace'

// The three billing agents on parade: a strip that steps along every so often,
// each agent growing in at the right, standing full size in the middle, and
// shrinking away at the left, each at its own tilt. The one arriving in the middle
// looks pleased with itself. Only while on screen; still for less motion.
const ORDER: AgentID[] = ['checker', 'appeals', 'followup']
const TILT = [-10, 7, -4, 12, -7, 3, 9, -12, 5]
const SIZE = 64, GAP = 12, STEP = SIZE + GAP
// Scale by slot: 0 just entered … 5 about to leave.
const SCALE = [0, .5, 1, 1, .5, 0]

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
    const t = setInterval(() => setStep(s => s + 1), 1400)
    return () => clearInterval(t)
  }, [live])

  const items = Array.from({ length: 8 }, (_, k) => step - 1 + k)
  return (
    <div ref={ref} className="parade" aria-hidden="true">
      <div className="parade-track" style={{ transform: `translateX(${-step * STEP}px)` }}>
        {items.map(i => {
          const slot = i - step
          const scale = slot >= 0 && slot < SCALE.length ? SCALE[slot] : 0
          return (
            <div key={i} className="parade-item" style={{ left: i * STEP, transform: `scale(${scale})` }}>
              <div style={{ transform: `rotate(${TILT[((i % TILT.length) + TILT.length) % TILT.length]}deg)` }}>
                <AgentFace agent={ORDER[((i % 3) + 3) % 3]} size={SIZE} mood={live && slot === 2 ? 'happy' : 'live'} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
