import React from 'react'
import { services } from '../../../public/data/services'
const Services = () => {
  return (
    <>
     <section className="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive care for all your pet's needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className={`service-icon service-icon-${service.category}`}>
                <i className={`fas ${service.faIcon}`}></i>
              </div>
              <h3 className="service-title">{service.name}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default Services
