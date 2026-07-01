import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

const WA = 'https://wa.me/9429249053'

const work = [
  { src: '/images/img2.jpg', title: 'Small Kid', type: 'Pencil' },
  { src: '/images/img3.jpg', title: 'Single Potrait ', type: 'Single' },
  { src: '/images/img4.jpg', title: 'Grand Father', type: 'Anniversary' },
  { src: '/images/img5.jpg', title: 'Marriage Photo', type: 'Marriage' },
  { src: '/images/img6.jpg', title: 'Couple', type: 'Gift' },
  { src: '/images/img7.jpg', title: 'Anniversary Gift', type: 'Couple' },
]

const prices = [
  { name: 'A4', a1: '₹649' , a2: '₹499', detail: '21 * 29.7 cm ( Frame Size)' , bestfor : 'Couple , gift , Single Potrait'},
  { name: 'A3', a1: '₹1099' , a2: '₹699', detail: '29.7 * 42 cm ( Frame Size)' ,  bestfor : 'Couple   , gift , Single Potrait'},
  { name: 'A2', a1: '₹1699' , a2: '₹1399', detail: '42 * 59.4 cm ( Frame Size)' , bestfor : 'Couple , gift , Single Potrait' },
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
          <img src="/images/img1.jpg" alt="Main portrait artwork" />
        </figure>
        <div className="intro-actions">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Order on WhatsApp
          </a>
          <a href="#info" className="btn btn-ghost">Know More</a>
        </div>
        <ul className="intro-stats" aria-label="Studio statistics">
          <li><strong>100+</strong><span>Portraits</span></li>
          <li><strong>62+</strong><span>Happy clients</span></li>
          <li><strong>4.3/5</strong><span>Average rating</span></li>
        </ul>
      </section>

      <section id="info" className="block">
        <div className="block-label">Info</div>

        <div className="info-grid">
          <figure className="info-portrait">
            <img src="/images/preet.jpeg" alt="Artist working in the studio" />
          </figure>

          <div className="info-copy">
            <p className="info-kicker">Meet the artist</p>
            <div className="prose">
              <p>
                Art And Craft is a focused portrait studio in India. No prints, no filters,
                no automation. Every piece is hand-drawn and made to order.
              </p>
              <p>
                Behind each artwork is a steady hand, patient detailing, and a process built
                around your photo, your memory, and the mood you want to preserve.
              </p>
            </div>

            <ul className="info-highlights" aria-label="Artist highlights">
              <li>
                <strong>Hand sketching</strong>
                <span>Careful pencil work with layered shading and clean finishing.</span>
              </li>
              <li>
                <strong>Personalized detail</strong>
                <span>Every portrait is adjusted to the photo, size, and occasion.</span>
              </li>
              <li>
                <strong>Reliable delivery</strong>
                <span>Safe packaging and delivery that keeps the artwork protected.</span>
              </li>
            </ul>
          </div>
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

     
      </section>

      <section id="work" className="block block-work">
        <div className="block-label">Work</div>
        <PhotoProvider>
          <ul className="gallery">
            {work.map((item, i) => (
              <li key={i} className="gallery-card">
                <PhotoView src={item.src}>
                  <button type="button" className="gallery-img" aria-label={`Open ${item.title}`}>
                    <img src={item.src} alt={item.title} />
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
              <span>with Frame {p.a1}</span>
              <span>without Frame {p.a2}</span>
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
            <span>Patel Prit </span>
          </li>
          <li>
            <a href="https://www.instagram.com/portrait_sketch_0411?igsh=MXhyamxqYjNjY2huZg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">@potrait_sketch_0411</a>
            <span>Instagram</span>
          </li>
          <li>
            <a href="mailto:artandcraft@email.com">patelprit1199@gmail.com</a>
            <span>Email</span>
          </li>
        </ul>
        <p className="hours">Patel Prit</p>
      </section>
    </main>
  )
}
