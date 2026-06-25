import { BrowserRouter as Router } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import './index.css'

function App() {
  return (
    <Router>
      <SmoothScroll>
        <div className="site-wrapper">
          <Navbar />
          <main className="site-main">
            <Home />
          </main>
          <Footer />
          <a
            href="https://wa.me/911234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="wa-float"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>
      </SmoothScroll>
    </Router>
  )
}

export default App
