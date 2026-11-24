'use client'

import { useEffect, useRef } from 'react'
import { MARK, clamp, drawRings, glide, reducedMotion, smooth, type Ring } from '@/lib/rings'
import type { Rings3D } from '@/lib/rings3d'

// The rings behind the home page. In the hero the mark sits large; through the stage
// (#stage) it opens up and lights one ring at a time, and the matching pane shows.
// Every value glides toward where the scroll says it should be, so nothing jumps;
// drawing stops when the rings are gone or the tab is hidden. Where WebGL is there,
// the rings are real 3D chrome (three.js, loaded after the page); otherwise, or for
// anyone who asks for less motion, the flat drawing stands in.
export function Rings() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const stage = document.getElementById('stage')
    if (!cv || !stage) return
    const reduce = reducedMotion()
    let ctx: CanvasRenderingContext2D | null = null
    let gl: Rings3D | null = null
    let gone = false, none = false
    const panes = [...document.querySelectorAll<HTMLElement>('.pane')]
    const fill = document.getElementById('fill')
    let W = 0, H = 0, narrow = false, paneTop = 0
    const panesEl = document.querySelector<HTMLElement>('.panes')
    const size = () => {
      W = innerWidth; H = innerHeight; narrow = W < 860
      paneTop = panesEl ? panesEl.offsetTop : H * .5 // where the words start in the pinned stage
      if (gl) { gl.resize(W, H); return }
      if (!ctx) return
      const d = Math.min(devicePixelRatio || 1, narrow ? 1.75 : 2)
      cv.width = Math.round(W * d); cv.height = Math.round(H * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    W = innerWidth; H = innerHeight; narrow = W < 860; paneTop = panesEl ? panesEl.offsetTop : H * .5
    const flat = () => { ctx = cv.getContext('2d'); none = !ctx; size(); wake() }

    const s = { cx: 0, cy: 0, spread: 0, scale: 1, a: [1, 1, 1], f: [0, 0, 0], ready: false }
    let lit = -1, raf = 0, last = 0, idle = 0, wasVisible = false

    const frame = (now: number) => {
      raf = 0
      const t = reduce ? 0 : now / 1000
      const dt = Math.min(.05, last ? (now - last) / 1000 : 1 / 60); last = now
      const g = reduce ? 1 : glide(dt, 6)
      const r = stage.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - H))
      // On a phone: as large as the space allows. In the hero, a third of the screen's width;
      // in the stage, the whole gap between the header and the words, the rings centred in it.
      const top = 76, bottom = paneTop - 18
      const stageS = Math.min(W * .34, Math.max(60, (bottom - top) / 2.1))
      const S = narrow ? Math.min(W * .36, 152) : Math.min(H * .25, W * .14, 210)
      const e = smooth(clamp((H - r.top) / H))
      let target: { cx: number; cy: number; spread: number; scale: number }
      // On a phone the rings never cross the words: they ride with the page above the
      // headline, fade as the hero leaves, and come back in the empty top of the stage,
      // then scroll away with the stage when it lets go.
      let dip = 1
      if (narrow) {
        const k = smooth(clamp((H * .7 - r.top) / (H * .7)))
        const heroY = 64 + S * 1.4 - scrollY
        const stageY = Math.max(r.top, 0) + Math.min(r.bottom - H, 0) + (top + bottom) / 2
        dip = smooth(clamp((Math.abs(k - .5) - .04) / .22)) // the rings shrink away and grow back, never fade
        target = { cx: W / 2, cy: k < .5 ? heroY : stageY, spread: k * .18, scale: k < .5 ? 1 : stageS / S }
      } else {
        const heroY = H * .5 - scrollY * .15, stageY = H * .5 + Math.min(r.bottom - H, 0)
        target = { cx: W * .73, cy: heroY + (stageY - heroY) * e, spread: e * .55, scale: 1 }
      }

      const n = Math.min(2, Math.floor(p * 3 * .999))
      if (n !== lit) { lit = n; panes.forEach((el, i) => el.classList.toggle('on', i === lit)) }
      if (fill) fill.style.transform = `scaleX(${p.toFixed(3)})`

      const base = r.bottom > -S * 2 ? 1 : 0 // solid until they've scrolled off with the stage
      if (!s.ready) { Object.assign(s, target); s.ready = true }
      s.cx += (target.cx - s.cx) * g
      // Rings that ride the page move with it exactly; only the hero-to-stage move glides.
      s.cy = narrow || r.bottom < H ? target.cy : s.cy + (target.cy - s.cy) * g
      s.spread += (target.spread - s.spread) * g; s.scale += (target.scale - s.scale) * g
      let moving = Math.abs(target.cy - s.cy) > .3 || Math.abs(target.cx - s.cx) > .3
      for (let i = 0; i < 3; i++) {
        const focused = e > .2 && i === lit
        const wantA = base
        s.a[i] = wantA // never see-through: a ring is either there or not drawn
        s.f[i] += ((focused ? 1 : 0) - s.f[i]) * g * .8
        if (Math.abs(wantA - s.a[i]) > .005) moving = true
      }

      if (!ctx && !gl) { if (!none) raf = requestAnimationFrame(frame); return } // the 3D drawing is still loading
      ctx?.clearRect(0, 0, W, H)
      const visible = Math.max(...s.a) > .01 && dip > .01
      if (visible) {
        const rings: Ring[] = MARK.map((m, i) => ({
          dy: m.dy * (1 + s.spread),
          // A slow breath: each ring tips a little, out of step with the others.
          tilt: m.tilt * (1 - s.spread * .3) + Math.sin(t * .5 + i * 1.7) * .035,
          squash: .42 + Math.sin(t * .4 + i * 2.3) * .035 + s.f[i] * .05,
          // The ring in focus comes forward; the others step back. All stay solid.
          scale: dip * (1 + s.f[i] * .18 - (e > .2 ? (1 - s.f[i]) * .13 : 0)),
          alpha: s.a[i],
        }))
        if (gl) gl.render(s.cx, s.cy, S * s.scale, rings, t)
        else if (ctx) drawRings(ctx, s.cx, s.cy, S * s.scale, rings, { steps: narrow ? 22 : 40, shadow: !narrow })
      } else if (gl && wasVisible) gl.render(s.cx, s.cy, S * s.scale, [], t)
      wasVisible = visible
      // Keep going while the rings are on screen (they breathe) or still settling.
      idle = visible || moving ? 0 : idle + 1
      if (!reduce && !document.hidden && idle < 2) raf = requestAnimationFrame(frame)
    }
    const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame) } }
    const onResize = () => { size(); wake() }
    addEventListener('scroll', wake, { passive: true })
    addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', wake)
    wake()
    if (reduce) flat()
    else import('@/lib/rings3d').then(m => {
      if (gone) return
      if (!m.canRender3D()) return flat()
      try { gl = m.createRings3D(cv, narrow); size(); wake() } catch { gl = null; flat() }
    }, flat)
    return () => {
      gone = true
      gl?.dispose()
      cancelAnimationFrame(raf)
      removeEventListener('scroll', wake)
      removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', wake)
    }
  }, [])
  return <canvas ref={ref} className="rings-canvas" aria-hidden="true" />
}
