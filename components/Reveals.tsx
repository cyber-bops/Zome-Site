'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Cypher's reveals: headlines rise line by line, section lines wipe in, copy fades up,
// list rows arrive one by one. Only armed when script runs and motion is welcome, so
// the page is whole without it. Nothing may stay hidden: content that arrives late
// (a slow phone, a page switched to mid-load) is watched for, and anything on screen
// that still hasn't shown after a moment is shown.
const WAITING = '.rise:not(.in), .fade:not(.in), .sect-head:not(.in), .rows:not(.in), .focus:not(.in)'

export function Reveals() {
  const path = usePathname()
  useEffect(() => {
    const root = document.documentElement
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    root.classList.add('armed')
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -6% 0px' })
    const watch = () => document.querySelectorAll(WAITING).forEach(el => { if (!seen.has(el)) { seen.add(el); io.observe(el) } })
    watch()
    const content = document.getElementById('content')
    const mo = new MutationObserver(watch)
    if (content) mo.observe(content, { childList: true, subtree: true })
    const showOnScreen = () => document.querySelectorAll(WAITING).forEach(el => {
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('in')
    })
    const timers = [setTimeout(showOnScreen, 1500), setTimeout(showOnScreen, 4000)]
    return () => { io.disconnect(); mo.disconnect(); timers.forEach(clearTimeout) }
  }, [path])
  return null
}

