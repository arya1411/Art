import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

const WA = 'https://wa.me/9429249053'

const work = [
  { src: '/images/pencil_portrait.png', title: 'Lady Portrait', type: 'Pencil' },
  { src: '/images/couple_portrait.png', title: 'Romantic Couple', type: 'Couple' },
  { src: '/images/family_portrait.png', title: 'Happy Family', type: 'Family' },
  { src: '/images/pet_portrait.png', title: 'Pet Portrait', type: 'Pet' },
  { src: '/images/custom_art.png', title: 'Floral Art', type: 'Custom' },
  { src: '/images/pencil_portrait.png', title: 'Gentleman', type: 'Pencil' },
]

const prices = [
  { name: 'Basic', amount: '₹499', detail: '1 person, A4, 5–7 days' },
  { name: 'Standard', amount: '₹999', detail: '2 people, A4, 4–5 days', pick: true },
  { name: 'Premium', amount: '₹1999', detail: 'Group, custom size, 3–4 days' },
]

const words = [
  { q: 'The details are incredible. Our sketch looks just like the photo.', n: 'Priya Sharma' },
  { q: 'Beyond my expectations. Great communication and fast delivery.', n: 'Rohit Verma' },
  { q: 'Best handmade sketch I have ever seen.', n: 'Sneha & Arjun' },
]

export default function Home() {
  return (
    <main className="main">
      <section id="index" className="intro">
        <p className="intro-kicker">Handmade portrait studio</p>
        <h1>Portraits that feel personal.</h1>
        <p className="intro-body">
          Send your photo on WhatsApp. We sketch it by hand in pencil or charcoal
          and deliver it safely to your doorstep.
        </p>
        <figure className="main-piece">
          <img src="/images/hero_sketch.png" alt="Main portrait artwork" loading="eager" />
        </figure>
        <div className="intro-actions">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Order on WhatsApp
          </a>
          <a href="#info" className="btn btn-ghost">Know More</a>
        </div>
        <ul className="intro-stats" aria-label="Studio statistics">
          <li><strong>1200+</strong><span>Portraits</span></li>
          <li><strong>800+</strong><span>Happy clients</span></li>
          <li><strong>4.9/5</strong><span>Average rating</span></li>
        </ul>
      </section>

      <section id="info" className="block">
        <div className="block-label">Info</div>

        <div className="prose">
          <p>
            Art And Craft is a focused portrait studio in India. No prints, no filters,
            no automation. Every piece is hand-drawn and made to order.
          </p>
          <p>Simple process, clear communication, and reliable delivery.</p>
        </div>

        <ol className="steps">
          <li>
            <span>01</span>
            Send your photo on WhatsApp
          </li>
          <li>
            <span>02</span>
            Approve size, style, and timeline
          </li>
          <li>
            <span>03</span>
            We draw, pack, and ship to you
          </li>
        </ol>

        <ul className="quotes">
          {words.map((w, i) => (
            <li key={i}>
              <p>{w.q}</p>
              <span>{w.n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" className="block block-work">
        <div className="block-label">Work</div>
        <PhotoProvider>
          <ul className="gallery">
            {work.map((item, i) => (
              <li key={i} className="gallery-card">
                <PhotoView src={item.src}>
                  <button type="button" className="gallery-img" aria-label={`Open ${item.title}`}>
                    <img src={item.src} alt={item.title} loading="lazy" />
                  </button>
                </PhotoView>
                <div className="gallery-meta">
                  <h3>{item.title}</h3>
                  <p>{item.type}</p>
                </div>
              </li>
            ))}
          </ul>
        </PhotoProvider>
      </section>

      <section id="price" className="block">
        <div className="block-label">Price</div>
        <p className="prose">Simple pricing. All plans include hand-drawing and secure packaging.</p>

        <ul className="price-cards" aria-label="Pricing cards">
          {prices.map(p => (
            <li key={p.name} className={p.pick ? 'price-card price-pick' : 'price-card'}>
              <div>
                <strong>{p.name}</strong>
                <p>{p.detail}</p>
              </div>
              <span>{p.amount}</span>
            </li>
          ))}
        </ul>

        <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Start an order
        </a>
      </section>

      <section id="contact" className="block block-last">
        <div className="block-label">Contact</div>
        <ul className="reach">
          <li>
            <a href={WA} target="_blank" rel="noopener noreferrer">+91 94292 49053</a>
            <span>WhatsApp — fastest</span>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">@artandcraft</a>
            <span>Instagram</span>
          </li>
          <li>
            <a href="mailto:artandcraft@email.com">artandcraft@email.com</a>
            <span>Email</span>
          </li>
        </ul>
        <p className="hours">Mon – Sat, 10am – 8pm · Ships across India</p>
      </section>
    </main>
  )
}
