import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Read values from localStorage
  const firstName = localStorage.getItem('firstName') || 'Guest'
  const dashboardPath = localStorage.getItem('dashboardPath') || '/home'

  // Map paths to friendly titles
  const pathTitles = {
    '/owner': 'Pet Owner Dashboard',
    '/vet': 'Veterinarian Dashboard',
    '/shelter': 'Animal Shelter Dashboard',
    '/about': 'About Us',
    '/contact': 'Contact',
    '/home': 'Visitor Home'
  }

  // Display friendly title or fallback
  const currentPage = pathTitles[location.pathname] || location.pathname

  const handleLogout = () => {
    localStorage.clear()
    setMenuOpen(false)
    navigate('/home') // go to visitor home after logout
  }

  // Active link check
  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to={dashboardPath} className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <div className="logo-icon"><i className="fas fa-paw" /></div>
          <div className="logo-text">Fur<span>Ever</span> Care</div>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <i className="fas fa-times" /> : <i className="fas fa-bars" />}
        </button>

        {/* Nav links */}
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link
              to={dashboardPath}
              className={`nav-link ${isActive(dashboardPath) ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/about"
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/contact"
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>

        <div className="user-actions">
          <span className="current-page">📍 {currentPage}</span>
          {firstName === 'Guest' ? (
            <Link to="/" className="btn btn-outline" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-user" />
              <span className="btn-text">Sign up</span>
            </Link>
          ) : (
            <button className="btn btn-outline" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt" />
              <span className="btn-text">{firstName}</span>
              <span className="text-danger">Logout</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
