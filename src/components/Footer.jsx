const WA = 'https://wa.me/9429249053'
const IG = 'https://www.instagram.com/portrait_sketch_0411?igsh=MXhyamxqYjNjY2huZg%3D%3D&utm_source=qr'

const navLinks = [
  { href: '#about',   label: 'About'   },
  { href: '#gallery', label: 'Gallery' },
  { href: '#process', label: 'Process' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="end">
      <div className="end-inner">

        {/* Brand + tagline */}
        <div>
          <p className="end-brand">
            Portrait<span>&nbsp;Sketch</span>
          </p>
          <p className="end-tagline">
            Hand-drawn portraits from India — no prints, no shortcuts.
          </p>
        </div>

        {/* Nav links */}
        <nav className="end-nav" aria-label="Footer navigation">
          {navLinks.map(l => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        {/* Social / contact row */}
        <div className="end-social">
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.845L.057 23.273a.75.75 0 0 0 .92.92l5.42-1.47A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.693-.514-5.228-1.41l-.374-.217-3.868 1.048 1.048-3.836-.235-.386A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
            </svg>
            WhatsApp
          </a>

          <a
            href={IG}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            Instagram
          </a>

          <a
            href="mailto:patelprit1199@gmail.com"
            className="btn btn-secondary"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <polyline points="2,4 12,13 22,4"/>
            </svg>
            Email
          </a>
        </div>

        <hr className="end-divider" />

        <p className="end-copy">
          © {new Date().getFullYear()} Art and Craft
          <span>✦</span>
          Hand-drawn portraits from India
          <span>✦</span>
          All rights reserved
        </p>

      </div>
    </footer>
  )
}
