import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import './index.css'

export default function App() {
  return (
    <div className="shell">
      <Routes>
        <Route
          path="/"
          element={(
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          )}
        />
        <Route
          path="/gallery"
          element={(
            <>
              <Navbar />
              <Gallery />
            </>
          )}
        />
      </Routes>
    </div>
  )
}
