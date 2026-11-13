'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Cypher's reveals: headlines rise line by line, section lines wipe in, copy fades up,
// list rows arrive one by one. Only armed when script runs and motion is welcome, so
// the page is whole without it.
export function Reveals() {
  const path = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('armed')
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -6% 0px' })
    // Anything already on screen when the page opens reveals at once.
    const els = document.querySelectorAll('.rise, .fade, .sect-head, .rows')
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [path])
  return null
}
