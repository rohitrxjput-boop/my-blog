import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-text">Portfolio</span>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/about" className="nav-link">About</Link>
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {mobileOpen && (
            <div className="mobile-menu">
              <Link to="/" className="nav-link mobile" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link to="/projects" className="nav-link mobile" onClick={() => setMobileOpen(false)}>Projects</Link>
              <Link to="/about" className="nav-link mobile" onClick={() => setMobileOpen(false)}>About</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header

