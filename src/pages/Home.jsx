import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import About from './About'
import Gallery from './Gallery'
import Pricing from './Pricing'
import Contact from './Contact'

const whyItems = [
  { icon: '✦', name: '100% Handmade', desc: 'Every portrait is hand-drawn with care and precision.' },
  { icon: '◈', name: 'High Attention To Detail', desc: 'Made exactly the way you are imagining and desire.' },
  { icon: '□', name: 'Custom Portraits', desc: 'Top-quality materials for long lasting artworks.' },
  { icon: '✿', name: 'Premium Quality', desc: 'Top-quality materials for long lasting artworks.' },
  { icon: '♡', name: 'Trusted By Customers', desc: 'Thousands of happy customers who love our work.' },
]

const processSteps = [
  { num: '01', icon: '📷', name: 'Share Your Photo', desc: 'Send us your photo via WhatsApp or Instagram.' },
  { num: '02', icon: '✏️', name: 'We Create Your Portrait', desc: 'Our artist will create your portrait with perfection.' },
  { num: '03', icon: '📦', name: 'Receive Your Artwork', desc: 'Get your handmade masterpiece delivered to your doorstep.' },
]

const testimonials = [
  { quote: 'Absolutely stunning work! The details are incredible, our sketch looks great. Just like the photo. Great quality!', name: 'Priya Sharma' },
  { quote: 'Amazing talent! The portrait was beyond my expectations. Great communication and fast delivery.', name: 'Rohit Verma' },
  { quote: 'The best handmade sketches I have ever seen. Perfect gift for my anniversary!', name: 'Sneha & Arjun' },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function Home() {
  return (
    <div className="page-wrap">

      {/* ── HERO ── */}
      <section id="home" className="hero">
        <div className="hero-inner">
          <motion.div className="hero-text" {...fade(0)}>
            <div className="hero-badge">Premium Handmade Portraits</div>
            <h1 className="hero-h1">
              Turn Your Favorite <br />
              Moments Into <br />
              <em>Beautiful</em> Handcrafted <br />
              Portraits
            </h1>
            <p className="hero-desc">
              Custom handmade sketches created with passion, precision, and artistic excellence.
            </p>
            <div className="hero-actions">
              <ScrollLink
                to="gallery"
                smooth={true}
                duration={500}
                offset={-72}
                className="btn btn-gold"
                style={{ cursor: 'pointer' }}
              >
                View Gallery
              </ScrollLink>
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                offset={-72}
                className="btn btn-ghost"
                style={{ cursor: 'pointer' }}
              >
                Contact Us
              </ScrollLink>
            </div>
          </motion.div>

          <motion.div className="hero-visual" {...fade(0.15)}>
            <div className="hero-frame">
              <img src="/images/hero_sketch.png" alt="Handcrafted pencil portrait" />
              <div className="hero-corner hero-corner-tl" />
              <div className="hero-corner hero-corner-tr" />
              <div className="hero-corner hero-corner-bl" />
              <div className="hero-corner hero-corner-br" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <About />

      {/* ── GALLERY SECTION ── */}
      <Gallery />

      {/* ── PROCESS ── */}
      <section id="process" className="sec-process">
        <div className="container">
          <motion.div className="sec-header" {...fade(0)}>
            <div className="sec-label">How It Works</div>
            <h2 className="sec-title">Our Process</h2>
            <p className="sec-subtitle">Simple steps to get your beautiful portrait</p>
            <div className="sec-divider" />
          </motion.div>

          <div className="process-grid">
            {processSteps.map((s, i) => (
              <motion.div key={i} className="process-card" {...fade(i * 0.1)}>
                <div className="process-num">{s.num}</div>
                <div className="process-icon">{s.icon}</div>
                <div className="process-name">{s.name}</div>
                <p className="process-desc">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section className="sec-why">
        <div className="container">
          <motion.div className="sec-header" {...fade(0)}>
            <div className="sec-label">Why Us</div>
            <h2 className="sec-title">Why Choose Art And Craft</h2>
            <p className="sec-subtitle">Simple steps to get your beautiful portrait</p>
            <div className="sec-divider" />
          </motion.div>

          <div className="why-grid">
            {whyItems.map((w, i) => (
              <motion.div key={i} className="why-card" {...fade(i * 0.08)}>
                <div className="why-icon-wrap">{w.icon}</div>
                <div className="why-name">{w.name}</div>
                <p className="why-desc">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING SECTION ── */}
      <Pricing />

      {/* ── TESTIMONIALS ── */}
      <section className="sec-testimonials">
        <div className="container">
          <motion.div className="sec-header" {...fade(0)}>
            <div className="sec-label">Reviews</div>
            <h2 className="sec-title">What Our Customers Say</h2>
            <div className="sec-divider" />
          </motion.div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="test-card" {...fade(i * 0.1)}>
                <div className="test-stars">★★★★★</div>
                <p className="test-quote">{t.quote}</p>
                <div className="test-divider" />
                <div className="test-name">— {t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <Contact />

    </div>
  )
}
