import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo */}
        <Link to="/" className="footer-logo">
          <div className="logo-icon">
            <i className="fas fa-paw" />
          </div>
          <div className="logo-text">
            Fur<span>Ever</span> Care
          </div>
        </Link>

        {/* Footer Links */}
        <ul className="footer-links">
          <li><Link to="/" className="footer-link">Home</Link></li>
          <li><Link to="/about" className="footer-link">About</Link></li>
          <li><Link to="/contact" className="footer-link">Contact</Link></li>
        </ul>

        {/* Social Icons */}
        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram" /></a>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} FurEver Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
