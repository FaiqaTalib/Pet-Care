import React from 'react'
import './home.css'
import SCard from '../../components/homecomponents/Scard'
import Cta from '../../components/homecomponents/Cta'
import Ticker from '../../components/homecomponents/Ticker'

const Home = () => {

  return (
    <>
      <Ticker />

      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <i className="fas fa-star" /> Trusted by thousands of pet owners
            </div>
            <h1 className="hero-title">Premium Healthcare for Your <span>Beloved Pets</span></h1>
            <p className="hero-subtitle">At FurEver Care, we provide comprehensive pet care services with compassion and expertise. Your pet's health and happiness is our highest priority.</p>
            <div className="hero-buttons">
              <a href="#" className="btn btn-primary">
                <i className="fas fa-calendar-check" /> Book Appointment
              </a>
              <a href="#" className="btn btn-secondary">
                <i className="fas fa-video" /> Virtual Consultation
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-value">500+</div>
                <div className="stat-label">Happy Pets</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">98%</div>
                <div className="stat-label">Satisfaction Rate</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src="https://images.unsplash.com/photo-1535930749574-1399327ce78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Happy dog with veterinarian" className="main-image" />
              <div className="floating-element floating-1">
                <div className="floating-icon icon-1">
                  <i className="fas fa-clock" />
                </div>
                <div className="floating-text">Emergency<br />Services</div>
              </div>
              <div className="floating-element floating-2">
                <div className="floating-icon icon-2">
                  <i className="fas fa-stethoscope" />
                </div>
                <div className="floating-text">Expert<br />Veterinarians</div>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <i className="fas fa-chevron-down" />
        </div>
      </section>
      <SCard />
      <Cta />
    </>
  )
}

export default Home
