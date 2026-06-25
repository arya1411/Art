import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const artworks = [
  { id: 1, src: '/images/pencil_portrait.png', title: 'Lady Portrait', category: 'Pencil Portraits' },
  { id: 2, src: '/images/pencil_portrait.png', title: 'Man Portrait', category: 'Pencil Portraits' },
  { id: 3, src: '/images/couple_portrait.png', title: 'Romantic Couple', category: 'Couple Portraits' },
  { id: 4, src: '/images/family_portrait.png', title: 'Happy Family', category: 'Family Portraits' },
  { id: 5, src: '/images/pet_portrait.png', title: 'Pet Portrait', category: 'Pet Portraits' },
  { id: 6, src: '/images/custom_art.png', title: 'Floral Art', category: 'Custom Art' },
  { id: 7, src: '/images/pencil_portrait.png', title: 'Gentleman', category: 'Pencil Portraits' },
  { id: 8, src: '/images/couple_portrait.png', title: 'Couple Sketch', category: 'Couple Portraits' },
  { id: 9, src: '/images/family_portrait.png', title: 'Family Sketch', category: 'Family Portraits' },
]

const categories = ['All', 'Pencil Portraits', 'Couple Portraits', 'Family Portraits', 'Pet Portraits', 'Custom Art']

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visible, setVisible] = useState(9)

  const filtered = activeCategory === 'All'
    ? artworks
    : artworks.filter(a => a.category === activeCategory)

  return (
    <section id="gallery" className="py-section" style={{ background: 'var(--cream-2)' }}>
      <div className="container">
        <motion.div className="sec-header" {...fade(0)}>
          <div className="sec-label">Our Portfolio</div>
          <h2 className="sec-title">Art Gallery</h2>
          <p className="sec-subtitle">Explore our custom handmade sketches and portraits</p>
          <div className="sec-divider" />
        </motion.div>

        {/* Filter Tabs */}
        <div className="filter-row">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn${activeCategory === cat ? ' active' : ''}`}
              onClick={() => { setActiveCategory(cat); setVisible(9); }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-masonry">
          <AnimatePresence mode="popLayout">
            {filtered.slice(0, visible).map((art, i) => (
              <motion.div
                key={art.id}
                className="gal-item"
                layout
                {...fade(i * 0.05)}
              >
                <div className="gal-card">
                  <img src={art.src} alt={art.title} />
                  <div className="gal-overlay">
                    <span className="gal-title">{art.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visible < filtered.length && (
          <div className="text-center mt-12">
            <button
              className="btn btn-gold"
              onClick={() => setVisible(v => v + 6)}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
