'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { links } from '@/lib/links'
import { ZomeLogo } from './Mark'
import { Pair } from './Stands'

// Plasma's bar: the logo, a few words in the middle, sign in and one pink button.
// Over a film it is white on nothing; once the page moves it settles into glass,
// milk over the page and night over anything dark beneath it. On Enterprise the
// buttons lead to Zome for Teams.
const DARK = '.hero, .waste, .show, .swipe, .compare, .spot, .filmband, .last, .panel.night, .gold-band'

export function Header() {
  const path = usePathname() || '/'
  const teams = path.startsWith('/enterprise')
  const to = teams ? links.teams : links.personal
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)
  const [fit, setFit] = useState(false)

  useEffect(() => { setOpen(false); setFit(false) }, [path])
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

  useEffect(() => {
    if (!fit) return
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setFit(false) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [fit])

  const film = dark && !open && !fit
  const nav = [['/', 'Personal'], ['/enterprise', 'Enterprise'], ['/#cards', 'Care Card'], ['/help', 'Help']]
  return (
    <header className={`site${film ? ' on-film' : ''}${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}${fit ? ' fit' : ''}`} onMouseLeave={() => setFit(false)}>
      <div className="bar">
        <Link href="/" className="logo" aria-label="Zome home"><ZomeLogo className="zl" /></Link>
        <nav className="mid" aria-label="Pages">
          {nav.map(([h, l]) => h === '/' ? (
            <span key={h} className="has-fit" onMouseEnter={() => setFit(true)}>
              <Link href={h} aria-current={path === h ? 'page' : undefined} onClick={() => setFit(false)}>{l}</Link>
              <button type="button" className="fit-btn" aria-expanded={fit} aria-controls="fit" aria-label="Show the cards" onClick={() => setFit(v => !v)}><i /></button>
            </span>
          ) : <Link key={h} href={h} aria-current={path === h ? 'page' : undefined} onMouseEnter={() => setFit(false)}>{l}</Link>)}
        </nav>
        <div className="end">
          <a className="plain" href={to.signIn}>Sign in</a>
          <a className="btn pink sm" href={to.start}><span className="cta-long">{teams ? 'Get Your Team Started' : 'Get Your Care Card'}</span><span className="cta-short">{teams ? 'Get started' : 'Get Card'}</span></a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(o => !o)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="fit" className="fit-panel" hidden={!fit}>
        <div className="fit-show">
          <p className="fit-label">The Zome Card</p>
          <Pair />
          <p className="fit-title">Find your <em>fit.</em></p>
          <p className="fit-line">Silver or Gold. One card, one Care Purse.</p>
          <Link className="btn milk sm" href="/#compare" onClick={() => setFit(false)}>Compare cards</Link>
        </div>
        <div className="fit-list">
          <p className="fit-label">Personal</p>
          <Link href="/#compare" onClick={() => setFit(false)}><b>Silver</b><span>Your Care Purse, free to open</span></Link>
          <Link href="/#compare" onClick={() => setFit(false)}><b>Gold</b><span>Hospital cover, on your card</span></Link>
          <a className="fit-go" href={links.personal.start}>Get Zome →</a>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Pages">
          {nav.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{l}</Link>)}
          <Link href="/#compare" onClick={() => setOpen(false)}>Compare cards</Link>
          <a href={to.signIn}>Sign in</a>
        </nav>
        <a className="btn pink wide" href={to.start}>{teams ? 'Get started' : 'Get Zome'}</a>
      </div>
    </header>
  )
}
