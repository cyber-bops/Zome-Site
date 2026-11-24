'use client'

import { useEffect, useRef } from 'react'

// A real photograph: a hand holding an iPhone 18 Pro (the "Free iPhone 18 Pro
// Mockup Held at an Angle" scene, built from its PSD). The Zome app plays on the
// screen as a looping recording of the real web app.
//
// Everything is drawn on a stage the size of the PSD's crop (2670 × 2400) and
// scaled to fit. The screen is a plane the size of the iPhone 18 Pro display
// (1206 × 2622, 402 × 874 pt at 3×) mapped onto the four corners the PSD's
// "Change this" smart object uses, and clipped by the PSD's own screen mask, so the
// fingers that rest on the glass stay in front of it.
const STAGE = { w: 2670, h: 2400 }
const MATRIX = 'matrix3d(0.590895519, 0.253472709, 0, -0.000026726, -0.301691017, 0.621672438, 0, -0.000001165, 0, 0, 1, 0, 1869, 1.794096171, 0, 1)'
const MASK = { x: 1128, y: 43, w: 1482, h: 1916 }

export function HandPhone() {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  // Scale the stage to the box, and play only while it can be seen.
  useEffect(() => {
    const el = box.current, v = video.current
    if (!el || !v) return
    const fit = () => el.style.setProperty('--k', String(el.clientWidth / STAGE.w))
    fit()
    const ro = new ResizeObserver(fit); ro.observe(el)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => {
      if (still) return
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause()
    }, { threshold: .2 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  return (
    <div ref={box} className="hm" aria-label="The Zome app on a phone: Care Purse, a pay code, receipts and Care Fund" role="img">
      <div className="hm-stage">
        <img className="hm-photo" src="/mockup/hand.webp" alt="" width={STAGE.w / 2} height={STAGE.h / 2} decoding="async" />
        <div className="hm-screen" style={{
          WebkitMaskImage: 'url(/mockup/hand-screen-mask.png)', maskImage: 'url(/mockup/hand-screen-mask.png)',
          WebkitMaskPosition: `${MASK.x}px ${MASK.y}px`, maskPosition: `${MASK.x}px ${MASK.y}px`,
          WebkitMaskSize: `${MASK.w}px ${MASK.h}px`, maskSize: `${MASK.w}px ${MASK.h}px`,
        }}>
          <div className="hm-plane" style={{ transform: MATRIX }}>
            <div className="hm-status" aria-hidden="true">
              <span className="hm-time">9:41</span>
              <span className="hm-island" />
              <svg className="hm-icons" viewBox="0 0 78 14" aria-hidden="true">
                <rect x="0" y="9" width="3" height="5" rx="1" /><rect x="5" y="6" width="3" height="8" rx="1" />
                <rect x="10" y="3" width="3" height="11" rx="1" /><rect x="15" y="0" width="3" height="14" rx="1" />
                <path d="M33 4.2a11 11 0 0 1 15 0l-1.6 1.7a8.6 8.6 0 0 0-11.8 0zM36.2 7.6a6.4 6.4 0 0 1 8.6 0l-1.6 1.7a4 4 0 0 0-5.4 0zM40.5 13.5l-2.2-2.3a3.1 3.1 0 0 1 4.4 0z" />
                <rect x="53.5" y=".5" width="21" height="13" rx="4" fill="none" stroke="currentColor" opacity=".4" />
                <rect x="55.5" y="2.5" width="17" height="9" rx="2.4" /><path d="M76 5v4a2 2 0 0 0 0-4z" opacity=".4" />
              </svg>
            </div>
            <video ref={video} className="hm-video" muted loop playsInline preload="metadata" poster="/mockup/zome-app-poster.jpg">
              <source src="/mockup/zome-app.webm" type="video/webm" />
              <source src="/mockup/zome-app.mp4" type="video/mp4" />
            </video>
            <span className="hm-home" />
          </div>
        </div>
      </div>
    </div>
  )
}
