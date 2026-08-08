import { useState, useEffect } from 'react'

const links = [
  { href: '#about',   label: 'About'   },
  { href: '#gallery', label: 'Gallery' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className="topbar">
        <div className="topbar-main">
          <a href="#index" className="topbar-brand" onClick={close}>
            Portrait<span>&nbsp;Sketch</span>
          </a>

          {/* Desktop nav */}
          <nav className="topbar-nav" aria-label="Primary">
            {links.map(l => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href="https://wa.me/9429249053"
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-cta"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.845L.057 23.273a.75.75 0 0 0 .92.92l5.42-1.47A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.693-.514-5.228-1.41l-.374-.217-3.868 1.048 1.048-3.836-.235-.386A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </a>

            {/* Mobile hamburger */}
            <button
              className="topbar-hamburger"
              onClick={() => setOpen(o => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span style={{ transform: open ? 'rotate(45deg) translate(4px, 5px)' : 'none' }} />
              <span style={{ opacity: open ? 0 : 1, width: open ? '0%' : '70%' }} />
              <span style={{ transform: open ? 'rotate(-45deg) translate(4px, -5px)' : 'none' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div className={`mobile-menu${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="mobile-menu-close" onClick={close} aria-label="Close menu">✕</button>
        <nav>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
        </nav>
        <a
          href="https://wa.me/9429249053"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          onClick={close}
          style={{ marginTop: '20px', fontSize: '0.9rem' }}
        >
          Order on WhatsApp
        </a>
      </div>
    </>
  )
}
