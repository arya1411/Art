import { ArrowUpRight } from 'lucide-react'
import { whatsapp } from '../contact'

export default function Navbar() {
  return (
    <header className="site-header" id="index">
      <div className="frame header-inner">
        <a href="#index" className="wordmark">
          <span className="brand-mark" aria-hidden="true" />
          Portrait Sketch
        </a>
        <nav className="primary-nav" aria-label="Main navigation">
          <a href="#gallery">Work</a>
          <a href="#pricing">Prices</a>
          <a className="process-link" href="#process">How to order</a>
        </nav>
        <a className="header-order" href={whatsapp()} target="_blank" rel="noopener noreferrer">
          WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}
