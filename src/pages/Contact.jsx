import { motion } from 'framer-motion'

const cards = [
  { icon: '💬', name: 'WhatsApp',      desc: 'Chat with us on WhatsApp',         detail: '+91 12345 67890',       action: 'Chat Now',    href: 'https://wa.me/911234567890' },
  { icon: '📸', name: 'Instagram',     desc: 'Follow our latest artworks',        detail: '@artandcraft',          action: 'Follow Us',   href: 'https://instagram.com' },
  { icon: '📞', name: 'Call Us',       desc: 'Speak directly with us',            detail: '+91 12345 67890',       action: 'Call Now',    href: 'tel:+911234567890' },
  { icon: '✉️', name: 'Email Us',      desc: 'Send us an email anytime',          detail: 'artandcraft@email.com', action: 'Send Email',  href: 'mailto:artandcraft@email.com' },
  { icon: '📍', name: 'Location',      desc: 'Based in India. We deliver all over India', detail: 'India',          action: 'View on Map', href: '#' },
  { icon: '🕐', name: 'Business Hours',desc: 'Mon – Sat',                         detail: '10:00 AM – 8:00 PM',   action: 'Open Every Day', href: '#' },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function Contact() {
  return (
    <section id="contact" className="py-section" style={{ background: 'var(--cream-2)' }}>
      <div className="container">
        <motion.div className="sec-header" {...fade(0)}>
          <div className="sec-label">Get in Touch</div>
          <h2 className="sec-title">Contact Us</h2>
          <p className="sec-subtitle">We would love to hear from you!</p>
          <div className="sec-divider" />
        </motion.div>

        <div className="contact-grid">
          {cards.map((c, i) => (
            <motion.div key={i} className="contact-card" {...fade(i * 0.07)}>
              <div className="contact-icon">{c.icon}</div>
              <div className="contact-name">{c.name}</div>
              <p className="contact-desc">{c.desc}</p>
              <p className="contact-detail">{c.detail}</p>
              <a
                href={c.href}
                className="btn btn-gold contact-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.action}
              </a>
            </motion.div>
          ))}
        </div>

        <div className="map-box">
          <div className="map-content">
            <span className="map-pin">📍</span>
            <div className="map-title">Art And Craft — India</div>
            <p className="map-sub">Turning Memories Into Timeless Art</p>
          </div>
        </div>
      </div>
    </section>
  )
}
