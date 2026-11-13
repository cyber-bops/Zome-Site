'use client'

import { useEffect, useRef } from 'react'

export type QA = [q: string, a: React.ReactNode]

// Questions as an accordion, one open at a time. With a mouse, resting on a question
// rolls its answer out and moving away rolls it back; nothing needs a click. A short
// pause before opening stops answers flickering open as the pointer passes over them.
// Touch and keyboard open and close with a tap or Enter, as usual.
const OPEN_AFTER = 140
const CLOSE_AFTER = 260

export function Faq({ items }: { items: QA[] }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    el.classList.add('by-hover')
    let openT = 0, closeT = 0
    const all = () => [...document.querySelectorAll<HTMLDetailsElement>('.faq details')]
    const show = (d: HTMLDetailsElement) => all().forEach(x => { x.open = x === d })
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const d = e.currentTarget as HTMLDetailsElement
      clearTimeout(closeT); clearTimeout(openT)
      if (!d.open) openT = window.setTimeout(() => show(d), OPEN_AFTER)
    }
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      clearTimeout(openT)
      closeT = window.setTimeout(() => el.querySelectorAll('details').forEach(x => { x.open = false }), CLOSE_AFTER)
    }
    const stay = () => clearTimeout(closeT)
    // A mouse click would only undo what the hover just did, so it does nothing.
    const click = (e: MouseEvent) => { if (e.detail > 0) e.preventDefault() }
    const ds = [...el.querySelectorAll<HTMLDetailsElement>('details')]
    ds.forEach(d => {
      d.addEventListener('pointerenter', enter)
      d.querySelector('summary')?.addEventListener('click', click)
    })
    el.addEventListener('pointerenter', stay)
    el.addEventListener('pointerleave', leave)
    return () => {
      clearTimeout(openT); clearTimeout(closeT)
      ds.forEach(d => {
        d.removeEventListener('pointerenter', enter)
        d.querySelector('summary')?.removeEventListener('click', click)
      })
      el.removeEventListener('pointerenter', stay)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])

  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const opened = e.currentTarget
    if (!opened.open) return
    document.querySelectorAll<HTMLDetailsElement>('.faq details[open]').forEach(d => { if (d !== opened) d.open = false })
  }
  return (
    <div className="faq" ref={box}>
      {items.map(([q, a]) => (
        <details key={q} name="faq" onToggle={onToggle}>
          <summary>{q}<i aria-hidden="true" /></summary>
          <div className="ans">{a}</div>
        </details>
      ))}
    </div>
  )
}
