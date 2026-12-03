import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'
import { whatsapp } from '../contact'

const featured = {
  src: '/images/img5.jpg',
  preview: '/images/optimized/wedding-preview.webp',
  mobilePreview: '/images/optimized/wedding-preview-sm.webp',
  title: 'Wedding portrait',
  alt: 'Pencil drawing of a bride and groom leaning their heads together',
}

const gallery = [
  {
    src: '/images/img4.jpg',
    preview: '/images/optimized/grandfather-preview.webp',
    title: 'Grandfather',
    alt: 'Pencil drawing of an older man wearing a cap and glasses',
  },
  {
    src: '/images/img6.jpg',
    preview: '/images/optimized/couple-preview.webp',
    title: 'Couple portrait',
    alt: 'Pencil drawing of a couple standing together in formal clothes',
  },
  {
    src: '/images/img3.jpg',
    preview: '/images/optimized/pet-preview.webp',
    title: 'Pet portrait',
    alt: 'Pencil drawing of a woman holding a dog close to her face',
  },
  {
    src: '/images/img8.PNG',
    preview: '/images/optimized/personal-preview.webp',
    title: 'Individual portrait',
    alt: 'Pencil drawing of a man wearing a patterned turban and sunglasses',
  },
]

const prices = [
  { size: 'A4', dimensions: '21 × 29.7 cm', unframed: '₹499', framed: '₹649', use: 'One face, a desk frame, or a small gift.' },
  { size: 'A3', dimensions: '29.7 × 42 cm', unframed: '₹699', framed: '₹1,099', use: 'A couple or small family, with more room for detail.' },
  { size: 'A2', dimensions: '42 × 59.4 cm', unframed: '₹1,399', framed: '₹1,699', use: 'A group portrait or a larger piece for the wall.' },
]

const steps = [
  { title: 'Send a photo', text: 'Share the clearest photo you have on WhatsApp. Tell us who to include and mention any details you want us to keep, such as jewellery or an outfit.' },
  { title: 'Confirm the details', text: 'We’ll confirm the paper size, framing, and delivery estimate before drawing. If it’s a gift, include the date you need it and the delivery PIN code.' },
  { title: 'We draw and ship', text: 'We draw your portrait in pencil on paper, pack it, and ship it to your address in India.' },
]

const questions = [
  {
    question: 'What kind of photo works best?',
    answer: 'Send the original photo if you have it. Look for clear facial features and even lighting. For an old print, photograph it straight on with as little glare as possible. If it’s blurry, send it anyway so we can check what detail is visible.',
  },
  {
    question: 'Can I use more than one reference photo?',
    answer: 'Send the photos together and tell us who should appear in the portrait. We’ll check whether the angles and lighting can work together before confirming the order.',
  },
  {
    question: 'Is the listed size for the paper or the frame?',
    answer: 'A4, A3, and A2 refer to the drawing paper. If you’re fitting the portrait into a specific space, ask for the outside dimensions of the frame before ordering.',
  },
  {
    question: 'When will my portrait arrive?',
    answer: 'Send your delivery PIN code and any deadline when you get in touch. We’ll confirm the drawing and delivery estimate for your order on WhatsApp.',
  },
]

const portfolio = 'https://drive.google.com/file/d/1p9Iha6Pop9AiKajoc3TZpo8HK0zJNXOp/view?usp=sharing'

function Artwork({ item, eager = false }) {
  return (
    <figure className="artwork">
      <PhotoView src={item.src}>
        <button className="artwork-trigger" type="button" aria-label={`Enlarge ${item.title.toLowerCase()}`}>
          <picture>
            {item.mobilePreview && <source media="(max-width: 679px)" srcSet={item.mobilePreview} />}
            <img
              src={item.preview}
              alt={item.alt}
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : 'auto'}
            />
          </picture>
          <span className="artwork-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </button>
      </PhotoView>
      <figcaption>
        {item.title}
        {eager && <span>Pencil on paper</span>}
      </figcaption>
    </figure>
  )
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <PhotoProvider>
        <section className="frame hero" aria-labelledby="hero-title">
          <div className="hero-intro">
            <p className="eyebrow">Custom pencil portraits</p>
            <h1 id="hero-title">Drawn<br />by hand<span>.</span></h1>
            <p className="hero-description">Send a photo. We’ll draw it in pencil and deliver it anywhere in India.</p>
          </div>
          <div className="hero-art">
            <Artwork item={featured} eager />
          </div>
          <div className="hero-actions">
            <a className="action" href={whatsapp()} target="_blank" rel="noopener noreferrer">
              Order on WhatsApp <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <a className="text-link" href="#gallery">
              See work <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
        <section className="frame section work" id="gallery" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <a className="text-link portfolio-link" href={portfolio} target="_blank" rel="noopener noreferrer">
              Full portfolio <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="gallery-grid">
            {gallery.map(item => <Artwork item={item} key={item.src} />)}
          </div>
        </section>
      </PhotoProvider>

      <div className="frame order-details">
        <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
          <h2 id="pricing-title">Sizes &amp; prices</h2>
          <table className="price-table" aria-labelledby="pricing-title">
            <thead>
              <tr>
                <th scope="col">Paper</th>
                <th scope="col">Unframed</th>
                <th scope="col">Framed</th>
                <th scope="col" className="price-order">Order</th>
              </tr>
            </thead>
            <tbody>
              {prices.map(({ size, dimensions, unframed, framed }) => (
                <tr key={size}>
                  <th scope="row"><strong>{size}</strong><small>{dimensions}</small></th>
                  <td>{unframed}</td>
                  <td>{framed}</td>
                  <td className="price-order">
                    <a href={whatsapp(size)} target="_blank" rel="noopener noreferrer" aria-label={`Order ${size} on WhatsApp`}>
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="size-guide">
            <h3>Choosing a size</h3>
            <dl>
              {prices.map(({ size, use }) => (
                <div key={size}>
                  <dt>{size}</dt>
                  <dd>{use}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section process" id="process" aria-labelledby="process-title">
          <h2 id="process-title">How to order</h2>
          <ol className="steps">
            {steps.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="faq-band">
        <section className="frame faq" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Before you order</h2>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
