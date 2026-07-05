import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgeIndianRupee, Clock3, Frame, MessageCircle, Palette, ShieldCheck, Sparkles } from 'lucide-react'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

const WA = 'https://wa.me/9429249053'

const gallery = [
  { src: '/images/img4.jpg', title: 'Grand Father', type: 'Anniversary' },
  { src: '/images/img5.jpg', title: 'Marriage Photo', type: 'Marriage' },
  { src: '/images/img6.jpg', title: 'Couple', type: 'Gift' },
  { src: '/images/img8.PNG', title: 'Personal Sketch', type: 'Couple' },
]

const process = [
  {
    step: '01',
    title: 'Send the reference',
    text: 'Share the photo on WhatsApp and mention the size or mood you want.'
  },
  {
    step: '02',
    title: 'Confirm the board',
    text: 'We finalize paper size, framing, and delivery timing before starting.'
  },
  {
    step: '03',
    title: 'Draw and finish',
    text: 'The portrait is hand-drawn, packed safely, and shipped to you.'
  },
]

const packages = [
  {
    name: 'A4',
    size: '21 × 29.7 cm',
    withFrame: '₹649',
    withoutFrame: '₹499',
    note: 'Compact gifting size for single portraits and small moments.',
  },
  {
    name: 'A3',
    size: '29.7 × 42 cm',
    withFrame: '₹1099',
    withoutFrame: '₹699',
    note: 'Balanced format for couples, anniversaries, and family pieces.',
    featured: true,
  },
  {
    name: 'A2',
    size: '42 × 59.4 cm',
    withFrame: '₹1699',
    withoutFrame: '₹1399',
    note: 'Large statement piece with stronger presence on the wall.',
  },
]

export default function Home() {
  return (
    <main className="folio">
      <section id="index" className="hero-stage">
        <div className="hero-rail">
          <p className="hero-kicker">Handmade · Portrait Sketch</p>
          <h1>Portraits built like keepsakes.</h1>
          <p className="hero-copy">
            A new visual system for your studio page: less landing page, more commission board.
            Send a photo, choose a format, and receive a hand-drawn portrait with a framed finish.
          </p>

          <div className="hero-actions">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Start on WhatsApp
              <ArrowUpRight size={16} />
            </a>
            <a href="#process" className="btn btn-secondary">View process</a>
          </div>

          <div className="hero-metrics" aria-label="Studio metrics">
            <div>
              <strong>100+</strong>
              <span>Portraits delivered</span>
            </div>
            <div>
              <strong>82+</strong>
              <span>Happy clients</span>
            </div>
            <div>
              <strong>4.3/5</strong>
              <span>Average rating</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="chapter chapter-split">
        <aside className="chapter-rail">
          <figure className="studio-photo" aria-hidden="true">
            <img src="/images/preet.jpeg" alt="Artist portrait" />
          </figure>
        </aside>

        <div className="chapter-stack">
          <div className="detail-grid">
            <motion.div
              className="detail-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
            >
              <Sparkles size={18} />
              <strong>Custom detail</strong>
              <p>We shape each portrait around the subject, composition, and delivery format.</p>
            </motion.div>
            <motion.div
              className="detail-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <MessageCircle size={18} />
              <strong>Fast coordination</strong>
              <p>WhatsApp is used for approval, updates, and delivery communication.</p>
            </motion.div>
          </div>

          <motion.div
            className="portrait-note"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="portrait-note-copy">
              <p className="section-label">Artist</p>
              <p>
                Art And Craft is a focused portrait studio in India. No filters, no prints,
                no automation. Just linework, shading, and finishing.
              </p>
            </div>
          </motion.div>
        </div>


      </section>

      <section id="gallery" className="chapter chapter-gallery">
        <div className="chapter-head">
          <div className="chapter-head-copy">
            <p className="section-label">Selected work</p>
            <h2>Gallery wall instead of a standard grid.</h2>

            <Link to="https://drive.google.com/file/d/1p9Iha6Pop9AiKajoc3TZpo8HK0zJNXOp/view?usp=sharing" className="btn btn-secondary chapter-link">
              Explore more
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <p>
            Hover the cards, open the pieces, and move through the work like a curated board.
          </p>
        </div>

        <PhotoProvider>
          <div className="gallery-rail">
            {gallery.map((item, index) => (
              <motion.article
                key={item.title}
                className={`gallery-card gallery-card-${(index % 3) + 1}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <PhotoView src={item.src}>
                  <button type="button" className="gallery-trigger" aria-label={`Open ${item.title}`}>
                    <img src={item.src} alt={item.title} />
                  </button>
                </PhotoView>
                <div className="gallery-caption">
                  <strong>{item.title}</strong>
                  <span>{item.type}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </PhotoProvider>
      </section>

      <section id="process" className="chapter chapter-process">
        <div className="chapter-head">
          <div>
            <p className="section-label">Process</p>
            <h2>Three steps, no friction.</h2>
          </div>
          <p>Simple enough to read in one glance, structured enough to feel intentional.</p>
        </div>

        <div className="timeline">
          {process.map(item => (
            <motion.article
              key={item.step}
              className="timeline-item"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
            >
              <span>{item.step}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="pricing" className="chapter chapter-pricing">
        <div className="chapter-head">
          <div>
            <p className="section-label">Pricing</p>
            <h2>Clear packages, framed and unframed.</h2>
          </div>
          <p>Keep the decision simple with a clean side-by-side comparison.</p>
        </div>

        <div className="pricing-board">
          {packages.map(item => (
            <motion.article
              key={item.name}
              className={item.featured ? 'pricing-card pricing-card-featured' : 'pricing-card'}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pricing-top">
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.size}</span>
                </div>
                {item.featured ? <em>Most chosen</em> : null}
              </div>
              <p>{item.note}</p>
              <div className="pricing-lines">
                <span>With frame <b>{item.withFrame}</b></span>
                <span>Without frame <b>{item.withoutFrame}</b></span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="chapter chapter-contact">
        <div className="contact-board">
          <div>
            <p className="section-label">Contact</p>
            <h2>Ready to commission a portrait?</h2>
            <p>
              Send the photo, pick a size, and start the order on WhatsApp or by email.
            </p>
          </div>

          <div className="contact-actions">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              WhatsApp order
              <Clock3 size={16} />
            </a>
            <a href="mailto:artandcraft@email.com" className="btn btn-secondary">
              Email the studio
              <BadgeIndianRupee size={16} />
            </a>
          </div>
        </div>

        <ul className="contact-list">
          <li>
            <span>Phone</span>
            <a href={WA} target="_blank" rel="noopener noreferrer">+91 94292 49053</a>
          </li>
          <li>
            <span>Instagram</span>
            <a href="https://www.instagram.com/portrait_sketch_0411?igsh=MXhyamxqYjNjY2huZg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">@potrait_sketch_0411</a>
          </li>
          <li>
            <span>Email</span>
            <a href="mailto:artandcraft@email.com">patelprit1199@gmail.com</a>
          </li>
        </ul>
      </section>
    </main>
  )
}
