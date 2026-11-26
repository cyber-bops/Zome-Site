'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { links } from '@/lib/links'
import { Mark, Wordmark } from './Mark'

// Kuda's switch, centred: the whole site is either Personal or Merchant. On a phone the
// header is just the logo and the menu button; opening the menu brings Help and Sign in
// into the bar, and the Personal / Merchant switch heads the menu. On a wide screen,
// scrolling turns the bar into a dark glass pill (see globals.css, "Floating pill").
export function Header() {
  const path = usePathname() || '/'
  const merchant = path.startsWith('/merchant')
  const to = merchant ? links.merchant : links.personal
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => { setOpen(false) }, [path])
  // Superpower's bar: once the page moves, the bar gathers into a floating glass pill.
  useEffect(() => {
    let raf = 0
    const check = () => { raf = 0; setScrolled(scrollY > 12) }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [path])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [open])

  return (
    <header className={`site${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap bar">
        <Link href={merchant ? '/merchant' : '/'} className="logo" aria-label={merchant ? 'Zome Merchant home' : 'Zome home'}>
          <Mark />
          <Wordmark className="word" />
          {merchant && <span className="sub">Merchant</span>}
        </Link>
        <nav className="glass switch in-bar" aria-label="Who Zome is for">
          <Link href="/" aria-current={!merchant ? 'page' : undefined}>Personal</Link>
          <Link href="/merchant" aria-current={merchant ? 'page' : undefined}>Merchant</Link>
        </nav>
        <div className="glass actions">
          <Link className="plain" href="/help">Help</Link>
          <a className="plain" href={to.signIn}>Sign in</a>
          <a className="cta" href={to.start}>Get started</a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(o => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <div className="wrap menu-in">
          <nav className="glass switch in-menu" aria-label="Who Zome is for">
            <Link href="/" aria-current={!merchant ? 'page' : undefined}>Personal</Link>
            <Link href="/merchant" aria-current={merchant ? 'page' : undefined}>Merchant</Link>
          </nav>
          <a className="cta wide" href={to.start}>Get started</a>
          <nav className="menu-links" aria-label="Pages">
            <Link href="/care-fund">Care Fund</Link>
            <Link href="/help">Help</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
