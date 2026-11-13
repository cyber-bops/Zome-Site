'use client'

import { useEffect, useState } from 'react'

// The contents: sticky beside the text on a wide screen, marking where you are; a
// folding list at the top on a phone, which closes when you pick a section.
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [at, setAt] = useState(items[0]?.id ?? '')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const heads = items.map(i => document.getElementById(i.id)).filter((h): h is HTMLElement => !!h)
    const io = new IntersectionObserver(es => {
      const seen = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (seen[0]) setAt(seen[0].target.id)
    }, { rootMargin: '-80px 0px -70% 0px' })
    heads.forEach(h => io.observe(h))
    return () => io.disconnect()
  }, [items])
  const current = items.find(i => i.id === at)
  return (
    <nav className={`toc${open ? ' open' : ''}`} aria-label="On this page">
      <button type="button" className="toc-toggle" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="tag">On this page</span>
        <span className="toc-now">{current?.text ?? 'Contents'}</span>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <ol>
        {items.map(i => (
          <li key={i.id}><a href={`#${i.id}`} aria-current={i.id === at ? 'location' : undefined} onClick={() => setOpen(false)}>{i.text}</a></li>
        ))}
      </ol>
    </nav>
  )
}
