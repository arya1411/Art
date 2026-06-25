import { useState, useEffect } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Menu, X } from 'lucide-react'

const leftLinks = [
  { name: 'Home',    target: 'home' },
  { name: 'About',   target: 'about' },
]

const rightLinks = [
  { name: 'Gallery', target: 'gallery' },
  { name: 'Pricing', target: 'pricing' },
]

// All links combined for mobile menu drawer
const mobileLinks = [
  { name: 'Home',    target: 'home' },
  { name: 'About',   target: 'about' },
  { name: 'Gallery', target: 'gallery' },
  { name: 'Pricing', target: 'pricing' },
  { name: 'Contact', target: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        
        {/* Left Nav Group */}
        <ul className="navbar-links navbar-left-links">
          {leftLinks.map(l => (
            <li key={l.name}>
              <ScrollLink
                to={l.target}
                spy={true}
                smooth={true}
                offset={-72}
                duration={500}
                className="navbar-link"
                activeClass="navbar-link-active"
                style={{ cursor: 'pointer' }}
              >
                {l.name}
              </ScrollLink>
            </li>
          ))}
        </ul>

        {/* Center Logo */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          className="navbar-logo"
          style={{ cursor: 'pointer' }}
        >
          Art And Craft
        </ScrollLink>

        {/* Right Nav Group + CTA */}
        <div className="navbar-right-group">
          <ul className="navbar-links navbar-right-links">
            {rightLinks.map(l => (
              <li key={l.name}>
                <ScrollLink
                  to={l.target}
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  className="navbar-link"
                  activeClass="navbar-link-active"
                  style={{ cursor: 'pointer' }}
                >
                  {l.name}
                </ScrollLink>
              </li>
            ))}
          </ul>
          
          <ScrollLink
            to="contact"
            smooth={true}
            duration={500}
            offset={-72}
            className="navbar-cta"
            style={{ cursor: 'pointer' }}
          >
            Contact Us
          </ScrollLink>
        </div>

        <button
          className="navbar-hamburger"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="navbar-mobile">
          <ul className="navbar-mobile-links">
            {mobileLinks.map(l => (
              <li key={l.name}>
                <ScrollLink
                  to={l.target}
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  className="navbar-mobile-link"
                  activeClass="navbar-link-active"
                  onClick={() => setOpen(false)}
                  style={{ cursor: 'pointer' }}
                >
                  {l.name}
                </ScrollLink>
              </li>
            ))}
          </ul>
          <div className="navbar-mobile-cta">
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              offset={-72}
              className="btn btn-gold"
              style={{ width: '100%', display: 'block', textAlign: 'center', cursor: 'pointer' }}
              onClick={() => setOpen(false)}
            >
              Contact Us
            </ScrollLink>
          </div>
        </div>
      )}
    </nav>
  )
}
