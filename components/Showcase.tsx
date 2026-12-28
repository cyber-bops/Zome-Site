'use client'

import { useEffect, useRef, useState } from 'react'
import { Card, type Metal } from './Card'
import { Film } from './Film'

// The cards, as a product reveal under the Milky Way. The section is tall and its
// stage stays pinned while you scroll: the metals rise out of the dark, each
// takes the centre in turn, then they settle side by side.
//
// To feel like objects rather than pictures, each has a metal edge you see as it
// turns, the light on its face follows its angle, and it casts a soft shadow on the
// floor below. They move only with the scroll, frame for frame.
// Each card is its own 3D object (no shared space), so cards never pass through
// one another; the nearer is drawn over the farther. Frames are drawn straight to the elements, not through React. Anyone who asks
// for less motion sees the last frame, still.

export type Metal3 = { metal: Metal; name: string; line: string; price: string; has: string[]; go: string; href: string }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t: number) => 1 - Math.pow(1 - t, 3)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; o: number; b: number; zi: number }

function pose(i: number, n: number, p: number, wide: boolean): Pose {
  const mid = (n - 1) / 2
  // 0 → .12: rise. .12 → .8: each card takes the centre. .8 → .95: side by side.
  const rise = ease(clamp(p / .12))
  const t = clamp((p - .12) / .58) * (n - 1)
  const fan = ease(clamp((p - .8) / .15))
  const d = i - t, ad = Math.abs(d)
  const step = wide ? 58 : 70
  // Each card keeps its own lane: as two pass, they part sideways far enough that
  // they never overlap, and the one leaving sinks back before the next comes in.
  const part = ad < 1 ? Math.sin(ad * Math.PI) * (wide ? 24 : 18) * Math.sign(d) : 0
  const lx = d * step + part, lz = -ad * 320, lry = -d * 32, lb = clamp(1 - ad * .45, .4, 1)
  const fx = wide ? (i - mid) * (n === 2 ? 108 : 74) : (i - mid) * 6
  const fy = wide ? (i === 1 ? -4 : 2) : (i - mid) * (n === 2 ? 62 : 44)
  const fz = i === 1 ? 60 : -40, fry = wide ? (mid - i) * 8 : 0, frz = wide ? (i - mid) * 3 : (i - mid) * -5
  return {
    x: mix(lx, fx, fan), y: mix(0, fy, fan) + (1 - rise) * 70 + i * (1 - rise) * 12, z: mix(lz, fz, fan),
    rx: (1 - rise) * 55, ry: mix(lry, fry, fan), rz: mix(0, frz, fan),
    o: clamp(rise * 1.4 - i * .15 * (1 - rise)), b: mix(lb, 1, fan),
    zi: fan > .5 ? (i === 1 ? 30 : 20) : Math.round(100 - ad * 30),
  }
}

// One card as an object: its face, a metal edge built from thin layers behind it,
// a gloss that follows the light, and its shadow on the floor.
const EDGE = 9
export function Slab({ metal }: { metal: Metal }) {
  return (
    <div className="slab">
      {Array.from({ length: EDGE }, (_, k) => <i key={k} className={`slab-edge e-${metal}`} style={{ transform: `translateZ(${-(k + 1) * .55}px)` }} />)}
      <Card metal={metal} />
      <span className="c-light" />
      <span className="c-gloss" />
    </div>
  )
}

// Draws one card's frame: position on the wrapper, turn on the tilt, light on the
// face, and the shadow scaled to how far the card is above the floor.
function draw(pos: HTMLElement, tilt: HTMLElement, shadow: HTMLElement | null, q: Pose) {
  const rx = q.rx, ry = q.ry
  // Depth by scale, not by a shared 3D space: each card is its own object and the
  // nearer one is simply drawn over the farther, so they can never cut through.
  const s = 1700 / (1700 - q.z)
  pos.style.transform = `translate(${q.x}%, ${q.y}%) scale(${s.toFixed(4)})`
  pos.style.opacity = String(q.o)
  pos.style.zIndex = String(q.zi)
  tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${q.rz}deg)`
  // Light from the upper left: a face turned toward it is brighter, away darker.
  const lit = q.b * (1 + clamp(-ry / 40, -1, 1) * .12 - Math.abs(rx) / 200)
  tilt.style.filter = `brightness(${lit.toFixed(3)})`
  tilt.style.setProperty('--sweep', `${clamp(50 + ry * 2.6 + q.rx * .8, -20, 120)}%`)
  tilt.style.setProperty('--gx', `${clamp(30 - ry * 2.2, -20, 120)}%`)
  tilt.style.setProperty('--gy', `${clamp(20 + rx * 2, -20, 120)}%`)
  if (shadow) {
    const up = clamp(q.y / 80)
    shadow.style.opacity = String(q.o * (1 - up) * .9)
    shadow.style.transform = `translateX(-50%) scale(${(1 - up * .4).toFixed(3)}, 1)`
  }
}

// Scroll is the timeline: every frame is drawn from where the page is, at once,
// forwards or backwards, and nothing moves when the page doesn't.
function useStage(box: React.RefObject<HTMLElement | null>, frame: (p: number) => void, onP?: (p: number) => void) {
  useEffect(() => {
    const el = box.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { frame(1); onP?.(1); return }
    let raf = 0
    const read = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = clamp(-r.top / ((r.height - innerHeight) || 1))
      frame(p); onP?.(p)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [box, frame, onP])
}

// On phones the reveal gives way to a plain sideways swipe: the browser's own
// scrolling with a snap on each card, so it behaves the way a thumb expects.
function Swipe({ metals, end }: { metals: Metal3[]; end: { title: string; line: string; go: string; href: string } }) {
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const slides = () => Array.from(track.current?.children ?? []) as HTMLElement[]
  const read = () => {
    const t = track.current
    if (!t) return
    const mid = t.getBoundingClientRect().left + t.clientWidth / 2
    const far = slides().map(el => { const r = el.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid) })
    setAt(far.indexOf(Math.min(...far)))
  }
  const go = (i: number) => slides()[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  return (
    <section className="swipe" aria-label="The Zome card, in Silver and Gold">
      <p className="swipe-kicker">The Zome Card</p>
      <div ref={track} className="swipe-track" onScroll={read}>
        {metals.map(x => (
          <article key={x.metal} className={`slide s-${x.metal}`}>
            <div className="slide-card"><Slab metal={x.metal} /></div>
            <h3>{x.name}</h3>
            <p className="slide-line">{x.line}</p>
            <p className="slide-price">{x.price}</p>
            <ul>{x.has.map(h => <li key={h}>{h}</li>)}</ul>
            <a className="btn pink" href={x.href}>{x.go}</a>
          </article>
        ))}
      </div>
      <div className="swipe-dots">
        {metals.map((x, i) => <button key={x.metal} type="button" aria-label={`Show ${x.name}`} aria-current={i === at} onClick={() => go(i)}><i /></button>)}
      </div>
      <div className="swipe-end"><h2 className="h2"><span>{end.title}</span></h2><p>{end.line}</p></div>
    </section>
  )
}

export function Showcase({ metals, end }: { metals: Metal3[]; end: { title: string; line: string; go: string; href: string } }) {
  const box = useRef<HTMLElement>(null)
  const pos = useRef<(HTMLDivElement | null)[]>([])
  const tilt = useRef<(HTMLDivElement | null)[]>([])
  const shadow = useRef<(HTMLDivElement | null)[]>([])
  const glow = useRef<HTMLDivElement>(null)
  const kicker = useRef<HTMLParagraphElement>(null)
  const [at, setAt] = useState(0)
  const [done, setDone] = useState(false)
  const [shown, setShown] = useState(false)

  const frame = useRef((p: number) => {
    const wide = innerWidth >= 900
    const rise = clamp(p / .12)
    if (kicker.current) kicker.current.style.opacity = String(1 - rise)
    if (glow.current) glow.current.style.opacity = String(rise)
    const n = metals.length
    for (let i = 0; i < n; i++) {
      const a = pos.current[i], b = tilt.current[i]
      if (!a || !b) continue
      draw(a, b, shadow.current[i], pose(i, n, p, wide))
    }
  }).current
  const onP = useRef((p: number) => {
    setAt(Math.round(clamp((p - .12) / .58) * (metals.length - 1)))
    setDone(p > .82)
    setShown(clamp(p / .12) > .6)
  }).current
  useStage(box, frame, onP)

  const m = metals[at]
  return (
    <>
    <span id="cards" />
    <Swipe metals={metals} end={end} />
    <section ref={box} className="show" aria-label="The Zome card, in Silver and Gold">
      <div className="show-stage">
        <Film name="milky-way" className="show-film" />
        <div className="show-shade" />
        <div className="show-floor" />
        <div ref={glow} className={`show-glow g-${done ? 'all' : m?.metal}`} />
        <div className="show-grain" />
        <p ref={kicker} className="show-kicker">The Zome Card</p>
        <div className="show-cards" aria-hidden="true">
          {metals.map((x, i) => (
            <div key={x.metal} ref={el => { pos.current[i] = el }} className="show-card">
              <div ref={el => { shadow.current[i] = el }} className="show-shadow" />
              <div ref={el => { tilt.current[i] = el }} className="show-tilt"><Slab metal={x.metal} /></div>
            </div>
          ))}
        </div>
        <div className={`show-say${!done && shown ? ' on' : ''}`} aria-live="polite">
          {metals.map((x, i) => (
            <div key={x.metal} className={`say${i === at ? ' on' : ''}`} aria-hidden={i !== at}>
              <p className="say-n">N° 0{i + 1}</p>
              <h3>{x.name}</h3>
              <p className="say-line">{x.line}</p>
              <p className="say-price">{x.price}</p>
            </div>
          ))}
        </div>
        <div className={`show-end${done ? ' on' : ''}`}>
          <h2 className="h2"><span>{end.title}</span></h2>
          <p>{end.line}</p>
          <div className="btns center"><a className="btn pink" href={end.href}>{end.go}</a></div>
        </div>
        <div className="show-dots" aria-hidden="true">{metals.map((x, i) => <i key={x.metal} className={!done && i === at ? 'on' : ''} />)}</div>
      </div>
      <div className="show-list">
        {metals.map(x => (
          <article key={x.metal}><h3>{x.name}</h3><p>{x.line}</p><ul>{x.has.map(h => <li key={h}>{h}</li>)}</ul><p>{x.price}</p></article>
        ))}
      </div>
    </section>
    </>
  )
}

// One card alone on a dark stage: it rises and turns as you scroll past, beside a
// few plain lines. Enterprise uses it for Onyx.
export function Spotlight({ metal, film, children }: { metal: Metal; film: 'moonrise' | 'milky-way'; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null)
  const pos = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const frame = useRef((p: number) => {
    if (!pos.current || !tilt.current) return
    const r = ease(clamp(p / .45))
    draw(pos.current, tilt.current, shadow.current, {
      x: 0, y: (1 - r) * 40, z: 0, rx: (1 - r) * 40, ry: mix(-38, 14, ease(clamp(p / .9))), rz: mix(-8, -4, r), o: .2 + r * .8, b: 1, zi: 1,
    })
  }).current
  useStage(box, frame)
  return (
    <section ref={box} className="spot">
      <div className="spot-stage">
        <Film name={film} className="show-film" />
        <div className="show-shade" />
        <div className="show-floor" />
        <div className={`show-glow g-${metal}`} />
        <div className="show-grain" />
        <div className="wrap spot-in">
          <div className="spot-copy">{children}</div>
          <div className="spot-card" aria-hidden="true">
            <div ref={pos} className="show-card">
              <div ref={shadow} className="show-shadow" />
              <div ref={tilt} className="show-tilt"><Slab metal={metal} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
