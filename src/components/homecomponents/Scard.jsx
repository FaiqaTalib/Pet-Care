import React from 'react'
import  './Scard.css'
const Scard = () => {
  return (
    <>
     <section className="services">
  <div className="container">
    <div className="section-header">
      <h2 className="section-title">Our Services</h2>
      <p className="section-subtitle">Comprehensive care for all your pet's needs from routine checkups to specialized treatments</p>
    </div>
    <div className="services-grid">
      {/* Pet Care Card */}
      <div className="service-card">
        <div className="service-icon icon-1">
          <i className="fas fa-paw" />
        </div>
        <h3 className="service-title">Pet Care</h3>
        <p className="service-description">Complete management for your pet's daily needs and wellness</p>
        <ul className="service-features">
          <li className="service-feature"><i className="fas fa-check" /> Health profiles &amp; records</li>
          <li className="service-feature"><i className="fas fa-check" /> Feeding schedules &amp; guides</li>
          <li className="service-feature"><i className="fas fa-check" /> Grooming tutorials &amp; tracking</li>
        </ul>
      </div>
      {/* Pet Products Card */}
      <div className="service-card">
        <div className="service-icon icon-2">
          <i className="fas fa-shopping-cart" />
        </div>
        <h3 className="service-title">Pet Products</h3>
        <p className="service-description">Premium supplies curated by pet health experts</p>
        <ul className="service-features">
          <li className="service-feature"><i className="fas fa-check" /> Nutritionally balanced food</li>
          <li className="service-feature"><i className="fas fa-check" /> Engaging toys &amp; accessories</li>
          <li className="service-feature"><i className="fas fa-check" /> Grooming &amp; healthcare supplies</li>
        </ul>
      </div>
      {/* Veterinarian Support Card */}
      <div className="service-card">
        <div className="service-icon icon-3">
          <i className="fas fa-user-md" />
        </div>
        <h3 className="service-title">Veterinarian Support</h3>
        <p className="service-description">Professional healthcare guidance for your pets</p>
        <ul className="service-features">
          <li className="service-feature"><i className="fas fa-check" /> Expert vet profiles</li>
          <li className="service-feature"><i className="fas fa-check" /> Easy appointment booking</li>
          <li className="service-feature"><i className="fas fa-check" /> Medical case studies</li>
        </ul>
      </div>
      {/* Pet Adoption Card */}
     
    </div>
  </div>
</section>

    </>
  )
}

export default Scard
