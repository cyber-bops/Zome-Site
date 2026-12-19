'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { links } from '@/lib/links'
import { ZomeLogo } from './Mark'

// Plasma's bar: the logo, a few words in the middle, sign in and one pink button.
// Over a film it is white on nothing; once the page moves it settles into glass,
// milk over the page and night over anything dark beneath it. On Enterprise the
// buttons lead to Zome for Teams.
const DARK = '.hero, .show, .spot, .filmband, .last, .panel.night, .gold-band'

export function Header() {
  const path = usePathname() || '/'
  const teams = path.startsWith('/enterprise')
  const to = teams ? links.teams : links.personal
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      setScrolled(scrollY > 24)
      const y = 34
      const purse = document.querySelector('.purse')?.getBoundingClientRect()
      setDark((!!purse && purse.top <= y && purse.top + purse.height * .3 > y) ||
        [...document.querySelectorAll(DARK)].some(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y }))
    }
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

  const film = dark && !open
  const nav = [['/', 'Personal'], ['/enterprise', 'Enterprise'], ['/care-fund', 'Care Fund'], ['/help', 'Help']]
  return (
    <header className={`site${film ? ' on-film' : ''}${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="bar">
        <Link href="/" className="logo" aria-label="Zome home"><ZomeLogo className="zl" /></Link>
        <nav className="mid" aria-label="Pages">
          {nav.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{l}</Link>)}
        </nav>
        <div className="end">
          <a className="plain" href={to.signIn}>Sign in</a>
          <a className="btn pink sm" href={to.start}>{teams ? 'Get started' : 'Get Zome'}</a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(o => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Pages">
          {nav.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{l}</Link>)}
          <a href={to.signIn}>Sign in</a>
        </nav>
        <a className="btn pink wide" href={to.start}>{teams ? 'Get started' : 'Get Zome'}</a>
      </div>
    </header>
  )
}
