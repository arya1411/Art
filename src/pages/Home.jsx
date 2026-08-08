import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3, Mail, MessageCircle, Pencil, PackageCheck, Sparkles } from 'lucide-react'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

const WA = 'https://wa.me/9429249053'

const gallery = [
  { src: '/images/img4.jpg',  title: 'Grand Father',    type: 'Anniversary' },
  { src: '/images/img5.jpg',  title: 'Marriage Photo',  type: 'Marriage'    },
  { src: '/images/img6.jpg',  title: 'Couple Portrait', type: 'Gift'        },
  { src: '/images/img8.PNG',  title: 'Personal Sketch', type: 'Custom'      },
]

const process = [
  {
    step: '01',
    icon: <MessageCircle size={20} />,
    title: 'Send the reference',
    text:  'Share your photo on WhatsApp. Tell us the size, mood, and who it is for — that is all we need to begin.',
  },
  {
    step: '02',
    icon: <Pencil size={20} />,
    title: 'We confirm the board',
    text:  'Paper size, framing option, and delivery timeline are locked in before a single line is drawn.',
  },
  {
    step: '03',
    icon: <PackageCheck size={20} />,
    title: 'Drawn, packed, shipped',
    text:  'The portrait is hand-drawn with care, wrapped safely, and delivered right to your door.',
  },
]

const packages = [
  {
    name: 'A4',
    size: '21 × 29.7 cm',
    withFrame: '₹649',
    withoutFrame: '₹499',
    note: 'Perfect compact size for single portraits and thoughtful gifts.',
  },
  {
    name: 'A3',
    size: '29.7 × 42 cm',
    withFrame: '₹1,099',
    withoutFrame: '₹699',
    note: 'The go-to format for couples, anniversaries, and family pieces.',
    featured: true,
  },
  {
    name: 'A2',
    size: '42 × 59.4 cm',
    withFrame: '₹1,699',
    withoutFrame: '₹1,399',
    note: 'A large statement piece — commands presence on any wall.',
  },
]

const tickerItems = [
  'Hand-drawn portraits',
  'No prints, no filters',
  'Delivered across India',
  'WhatsApp ordering',
  'Framed & unframed',
  'Custom sizes available',
  '100+ portraits delivered',
  'Est. 2022',
]

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 18 },
  whileInView:{ opacity: 1, y: 0  },
  viewport:   { once: true, amount: 0.2 },
  transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Home() {
  return (
    <main className="folio">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section id="index" className="hero-stage">
        <div className="hero-rail">
          <p className="hero-kicker">Handmade · Portrait Sketch · India</p>

          <h1>
            Portraits built<br />
            like <em>keepsakes.</em>
          </h1>

          <p className="hero-copy">
            Every face is different. Every portrait is drawn by hand — no filters,
            no prints, no shortcuts. Send a photo, choose your format, and receive
            a piece worth keeping.
          </p>

          <div className="hero-actions">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Start on WhatsApp
              <ArrowUpRight size={16} />
            </a>
            <a href="#gallery" className="btn btn-secondary">
              View gallery
            </a>
          </div>

          <div className="hero-metrics" aria-label="Studio stats">
            <div>
              <strong>100+</strong>
              <span>Portraits delivered</span>
            </div>
            <div>
              <strong>82+</strong>
              <span>Happy clients</span>
            </div>
            <div>
              <strong>4.3 / 5</strong>
              <span>Average rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ticker ───────────────────────────────────────── */}
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="ticker-item">{item}</span>
          ))}
        </div>
      </div>

      {/* ── About ────────────────────────────────────────── */}
      <section id="about" className="chapter chapter-split">
        <aside className="chapter-rail">
          <figure className="studio-photo" aria-hidden="true">
            <img
              src="/images/preet.jpeg"
              alt="Artist at work"
              loading="lazy"
            />
          </figure>
        </aside>

        <div className="chapter-stack">
          <div>
            <p className="section-label">About the studio</p>
            <h2 style={{ fontSize: 'clamp(1.6rem,4vw,2.4rem)', marginTop: '10px' }}>
              Art &amp; Craft — a focused portrait studio in India.
            </h2>
          </div>

          <div className="detail-grid">
            <motion.div className="detail-card" {...fadeUp(0)}>
              <Sparkles size={18} />
              <strong>Every line, by hand</strong>
              <p>No digital shortcuts. Each portrait is shaped around the subject using pencil and paper.</p>
            </motion.div>
            <motion.div className="detail-card" {...fadeUp(0.07)}>
              <MessageCircle size={18} />
              <strong>WhatsApp-first workflow</strong>
              <p>Approvals, progress updates, and delivery all happen on WhatsApp — fast and friction-free.</p>
            </motion.div>
          </div>

          <motion.div className="portrait-note" {...fadeUp(0.12)}>
            <div className="portrait-note-copy">
              <p className="section-label" style={{ marginBottom: '8px' }}>Artist note</p>
              <p>
                No automation. No bulk orders. Just focused linework, careful shading,
                and a finished portrait you will actually hang on the wall.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────── */}
      <section id="gallery" className="chapter chapter-gallery">
        <div className="chapter-head">
          <div className="chapter-head-copy">
            <p className="section-label">Selected work</p>
            <h2>Every piece, a one-off.</h2>
            <Link
              to="https://drive.google.com/file/d/1p9Iha6Pop9AiKajoc3TZpo8HK0zJNXOp/view?usp=sharing"
              className="btn btn-secondary chapter-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Full portfolio
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <p>
            Click any piece to open it. Each portrait is drawn to order — no two are alike.
          </p>
        </div>

        <PhotoProvider>
          <div className="gallery-rail">
            {gallery.map((item, index) => (
              <motion.article
                key={item.title}
                className="gallery-card"
                {...fadeUp(index * 0.06)}
              >
                <PhotoView src={item.src}>
                  <button type="button" className="gallery-trigger" aria-label={`Open ${item.title}`}>
                    <img src={item.src} alt={item.title} loading="lazy" />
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

      {/* ── Process ──────────────────────────────────────── */}
      <section id="process" className="chapter chapter-process">
        <div className="chapter-head">
          <div>
            <p className="section-label">How it works</p>
            <h2>Three steps. Zero confusion.</h2>
          </div>
          <p>Simple enough to read in one glance — structured enough to trust.</p>
        </div>

        <div className="timeline">
          {process.map((item, i) => (
            <motion.article
              key={item.step}
              className="timeline-item"
              {...fadeUp(i * 0.08)}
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

      {/* ── Pricing ──────────────────────────────────────── */}
      <section id="pricing" className="chapter chapter-pricing">
        <div className="chapter-head">
          <div>
            <p className="section-label">Pricing</p>
            <h2>Straightforward. Framed or unframed.</h2>
          </div>
          <p>Pick your size, choose framing, and you are done. No hidden charges.</p>
        </div>

        <p className="pricing-scroll-hint" aria-hidden="true">
          <ArrowUpRight size={12} style={{ transform: 'rotate(90deg)' }} />
          Swipe to compare
        </p>

        <div className="pricing-board">
          {packages.map((item, i) => (
            <motion.article
              key={item.name}
              className={item.featured ? 'pricing-card pricing-card-featured' : 'pricing-card'}
              {...fadeUp(i * 0.07)}
            >
              <div className="pricing-top">
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.size}</span>
                </div>
                {item.featured && <em>Most chosen</em>}
              </div>

              <p>{item.note}</p>

              <div className="pricing-lines">
                <span>With frame <b>{item.withFrame}</b></span>
                <span>Without frame <b>{item.withoutFrame}</b></span>
              </div>

              <div className="pricing-cta">
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={item.featured ? 'btn btn-primary' : 'btn btn-secondary'}
                  style={{ fontSize: '0.82rem', minHeight: '40px', padding: '0 16px' }}
                >
                  Order {item.name}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section id="contact" className="chapter chapter-contact">
        <div className="contact-board">
          <div>
            <p className="section-label">Contact</p>
            <h2>Ready to commission<br />your portrait?</h2>
            <p>
              Send the reference photo, pick a size, and place the order in minutes.
              We reply on WhatsApp within hours.
            </p>
          </div>

          <div className="contact-actions">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              WhatsApp order
              <Clock3 size={15} />
            </a>
            <a href="mailto:patelprit1199@gmail.com" className="btn btn-secondary">
              Email us
              <Mail size={15} />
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
            <a
              href="https://www.instagram.com/portrait_sketch_0411?igsh=MXhyamxqYjNjY2huZg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              @portrait_sketch_0411
            </a>
          </li>
          <li>
            <span>Email</span>
            <a href="mailto:patelprit1199@gmail.com">patelprit1199@gmail.com</a>
          </li>
        </ul>
      </section>

    </main>
  )
}
