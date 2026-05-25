import { useEffect, useState } from 'react'
import './Navbar.css'

const navLinks = ['Product', 'Solutions', 'Security', 'Customers', 'Company']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <ul className="navbar-links">
          {navLinks.map(link => (
            <li key={link}>
              <a href="#" className="navbar-link">{link}</a>
            </li>
          ))}
        </ul>

        <a href="/" className="navbar-logo">Legora</a>

        <div className="navbar-actions">
          <a href="#" className="navbar-login">Log in</a>
          <a href="#" className="btn-demo">
            Book a demo
            <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
