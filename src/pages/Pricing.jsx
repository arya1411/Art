import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Basic',
    sub: 'Single Person\nA4 Size',
    price: '₹499',
    popular: false,
    features: [
      'Hand-drawn Portrait',
      'A4 Size (8.3 × 11.7 inch)',
      'High Quality Sketch',
      'Safe Packaging',
      '5–7 Days Delivery',
    ],
  },
  {
    name: 'Standard',
    sub: 'Up To 2 People\nA4 Size',
    price: '₹999',
    popular: true,
    features: [
      'Hand-drawn Portrait',
      'A4 Size (8.3 × 11.7 inch)',
      'High Quality Sketch',
      'Safe Packaging',
      '4–5 Days Delivery',
    ],
  },
  {
    name: 'Premium',
    sub: 'Multiple People\nCustom Size',
    price: '₹1999',
    popular: false,
    features: [
      'Hand-drawn Portrait',
      'Custom Size',
      'High Quality Sketch',
      'Premium Packaging',
      '3–4 Days Delivery',
    ],
  },
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 0.61, 0.36, 1] },
})

export default function Pricing() {
  return (
    <section id="pricing" className="py-section" style={{ background: 'var(--cream)' }}>
      <div className="container">
        <motion.div className="sec-header" {...fade(0)}>
          <div className="sec-label">Our Packages</div>
          <h2 className="sec-title">Choose Your Perfect Plan</h2>
          <p className="sec-subtitle">Transparent pricing, no hidden fees</p>
          <div className="sec-divider" />
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`price-card${plan.popular ? ' popular' : ''}`}
              {...fade(i * 0.1)}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <div className="price-name">{plan.name}</div>
              <div className="price-sub" style={{ whiteSpace: 'pre-line' }}>{plan.sub}</div>
              <div className="price-amount">{plan.price}</div>
              <div className="price-divider" />
              <ul className="price-features">
                {plan.features.map((f, j) => (
                  <li key={j} className="price-feature">
                    <span className="price-check">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-gold price-btn">Contact Us</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
