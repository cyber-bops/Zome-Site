'use client'

import { useEffect, useRef } from 'react'

// A looping film with no sound. It plays only while on screen (and never for anyone
// who asks for less motion, who sees the still instead), so a page of films costs
// one decoder at a time.
export function Film({ name, className }: { name: 'milky-way' | 'moonrise' | 'lagos' | 'clinician'; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { rootMargin: '120px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} className={`film ${className ?? ''}`} src={`/media/${name}.mp4`} poster={`/media/${name}-poster.jpg`}
      muted loop playsInline autoPlay preload="metadata" aria-hidden="true" tabIndex={-1} />
  )
}
