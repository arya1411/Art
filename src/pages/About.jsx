import { motion } from 'framer-motion'

const stats = [
  { num: '1,200+', lbl: 'Portraits Completed' },
  { num: '800+',   lbl: 'Happy Customers' },
  { num: '4.9 ★',  lbl: 'Average Rating' },
  { num: '3+',     lbl: 'Years Experience' },
]

const values = [
  { icon: '♡', name: 'Passion',     desc: 'We pour love and emotions in hours and hours in our art.' },
  { icon: '◈', name: 'Dedication',  desc: 'Every portrait is created with dedication.' },
  { icon: '✦', name: 'Quality',     desc: 'We never compromise on quality.' },
  { icon: '✓', name: 'Trust',       desc: 'Our customers trust us in our artistry.' },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function About() {
  return (
    <section id="about" className="py-section" style={{ background: 'var(--cream)' }}>
      <div className="container">
        <motion.div className="sec-header" {...fade(0)}>
          <div className="sec-label">Our Story</div>
          <h2 className="sec-title">About Us</h2>
          <p className="sec-subtitle">Turning memories into timeless art since 2021</p>
          <div className="sec-divider" />
        </motion.div>

        <div className="about-layout">
          {/* Photo */}
          <motion.div className="about-photo-wrap" {...fade(0.1)}>
            <img src="/images/artist_studio.png" alt="Artist at work" />
            <div className="about-photo-frame" />
          </motion.div>

          {/* Text */}
          <motion.div {...fade(0.2)}>
            <p className="about-body">
              Art And Craft was born out of a simple idea — to turn precious moments into beautiful memories through art. What started as a small passion project has become a journey of creating thousands of beautiful memories.
            </p>
            <p className="about-body">
              Each portrait is crafted by hand with the finest pencils and papers, capturing the essence of the person and the emotion of the moment. We believe that art is the most intimate way to preserve what matters most.
            </p>
            <span className="about-signature">The Artist</span>

            <div className="values-grid">
              {values.map((v, i) => (
                <div key={i} className="value-card">
                  <div className="value-icon">{v.icon}</div>
                  <div className="value-name">{v.name}</div>
                  <p className="value-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="stats-strip" style={{ marginTop: '56px' }}>
          {stats.map((s, i) => (
            <motion.div key={i} className="stat-item" {...fade(i * 0.1)}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-lbl">{s.lbl}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
