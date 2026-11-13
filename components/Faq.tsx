'use client'

import { useRef } from 'react'

export type QA = [q: string, a: React.ReactNode]

// Questions as an accordion: opening one closes any other on the page. Browsers that
// know <details name> do it themselves; the toggle handler does it for the rest.
export function Faq({ items }: { items: QA[] }) {
  const box = useRef<HTMLDivElement>(null)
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
