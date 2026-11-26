'use client'

import { useEffect, useRef, useState } from 'react'
import { MARK, clamp, drawRings, inOut, reducedMotion } from '@/lib/rings'
import { Wordmark } from './Mark'

// The opening, once a visit: each ring turns from edge-on into place, one after another,
// then the mark shrinks into the logo's place in the header while the white fades away.
// A tap skips it. The layout's inline script hides it before paint on later visits.
// It leaves by React unmounting it, never by removing its own node (React would then
// fail to remove it again when you change page).
export function Intro() {
  const [show, setShow] = useState(true)
  const box = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = box.current, canvas = cv.current
    const root = document.documentElement
    if (!el || !canvas || root.classList.contains('no-intro') || reducedMotion()) { setShow(false); return }
    try { sessionStorage.setItem('zome.intro', '1') } catch { /* it plays again next time; fine */ }
    const ctx = canvas.getContext('2d')
    const logo = document.querySelector<SVGElement>('.logo svg')
    if (!ctx) { setShow(false); return }
    root.classList.add('intro-on')
    let t0 = 0, done = false, raf = 0
    const frame = (now: number) => {
      if (done) return
      if (!t0) t0 = now
      const t = (now - t0) / 1000
      ctx.clearRect(0, 0, 320, 440)
      const rings = MARK.map((m, i) => {
        const k = inOut(clamp((t - .1 - i * .16) / 1.25))
        return { dy: m.dy * (1 + (1 - k) * .9), tilt: m.tilt + (1 - k) * (i - 1) * .5, squash: .03 + .39 * k, scale: .85 + .15 * k, alpha: clamp(k * 1.6) }
      })
      drawRings(ctx, 160, 220, 120, rings, { steps: 36, shadow: false })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const timers: ReturnType<typeof setTimeout>[] = []
    const finish = () => {
      if (done) return
      done = true
      cancelAnimationFrame(raf)
      root.classList.remove('intro-on')
      el.classList.add('gone')
      timers.push(setTimeout(() => setShow(false), 900))
    }
    const dock = () => {
      if (!logo || done) return
      const a = canvas.getBoundingClientRect(), b = logo.getBoundingClientRect()
      const scale = b.height / (a.height * .62)
      canvas.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(${scale})`
      el.classList.add('docking')
    }
    timers.push(setTimeout(dock, 1900), setTimeout(finish, 2750))
    el.addEventListener('click', finish)
    // Leaving the page mid-opening must not leave the logo or the hero hidden.
    return () => {
      timers.forEach(clearTimeout); done = true; cancelAnimationFrame(raf)
      el.removeEventListener('click', finish)
      root.classList.remove('intro-on')
    }
  }, [])
  if (!show) return null
  return (
    <div id="intro" ref={box} role="presentation" title="Tap to skip">
      <canvas ref={cv} width={320} height={440} aria-hidden="true" />
      <div className="word" aria-hidden="true"><Wordmark /></div>
    </div>
  )
}
