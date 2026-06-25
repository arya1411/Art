import { Link as ScrollLink } from 'react-scroll'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa'

const footerLinks = [
  { name: 'Home',    target: 'home' },
  { name: 'About',   target: 'about' },
  { name: 'Gallery', target: 'gallery' },
  { name: 'Pricing', target: 'pricing' },
  { name: 'Contact', target: 'contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              className="footer-logo"
              style={{ cursor: 'pointer' }}
            >
              Art And Craft
            </ScrollLink>
            <p className="footer-tagline">Turning Memories Into Timeless Art</p>
          </div>

          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {footerLinks.map(l => (
                <li key={l.name}>
                  <ScrollLink
                    to={l.target}
                    smooth={true}
                    offset={-72}
                    duration={500}
                    className="footer-link"
                    style={{ cursor: 'pointer' }}
                  >
                    {l.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Follow Us</div>
            <ul className="footer-links">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link footer-social-link">
                  <FaInstagram size={13} /> Instagram
                </a>
              </li>
              <li>
                <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="footer-link footer-social-link">
                  <FaWhatsapp size={13} /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {year} Art And Craft. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
