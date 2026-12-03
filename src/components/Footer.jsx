import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { email, instagram, whatsapp } from '../contact'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="frame">
        <div className="footer-main">
          <div>
            <h2>Have a photo?</h2>
            <p>Send it on WhatsApp to start your portrait.</p>
          </div>
          <a className="action" href={whatsapp()} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-meta" id="about">
          <p>Art &amp; Craft · Portrait studio in India</p>
          <nav aria-label="Contact and site links">
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={`mailto:${email}`}>Email <ArrowUpRight size={14} aria-hidden="true" /></a>
            <a href="#index">Top <ArrowUp size={14} aria-hidden="true" /></a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
