import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import './index.css'

export default function App() {
  return (
    <div className="shell">
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}
