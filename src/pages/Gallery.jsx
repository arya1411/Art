import { Link } from 'react-router-dom'

const galleryImages = [
  '/photos/3FB8601B-5AAC-480D-852F-83B473361D2E.JPG',
  '/photos/IMG_0178.jpg',
  '/photos/IMG_0179.jpg',
  '/photos/IMG_0297.jpg',
  '/photos/IMG_0405.jpg',
  '/photos/IMG_0411.jpg',
  '/photos/IMG_0440.jpg',
  '/photos/IMG_0651.jpg',
  '/photos/IMG_0752.jpg',
  '/photos/IMG_0838.PNG',
  '/photos/IMG_0840.PNG',
  '/photos/IMG_1014.jpg',
  '/photos/IMG_1079.jpg',
  '/photos/IMG_1171.JPG',
  '/photos/IMG_1176.JPG',
  '/photos/IMG_1177.JPG',
  '/photos/IMG_1178.JPG',
  '/photos/IMG_1179.JPG',
  '/photos/IMG_1180.JPG',
  '/photos/IMG_1184.JPG',
  '/photos/IMG_1219.jpg',
  '/photos/IMG_1270.JPG',
  '/photos/IMG_9814.jpg',
  '/photos/IMG_9872.jpg',
]

export default function Gallery() {
  return (
    <main className="gallery-page">
      <section className="gallery-shell" aria-label="Gallery of work">
        <div className="gallery-head">
          <Link to="/" className="btn btn-secondary gallery-back">
            Back home
          </Link>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((src, index) => (
            <figure key={src} className={`gallery-tile gallery-tile-${(index % 6) + 1}`}>
              <img src={src} alt="" loading="lazy" />
            </figure>
          ))}
        </div>
      </section>
    </main>
  )
}