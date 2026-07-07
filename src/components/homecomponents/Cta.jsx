import React from 'react'
import './ticker.css'

const Cta = () => {
    
  return (
    <>
     <section className="cta" id="cta">
  <div className="container">
    <div className="cta-content">
      <h2 className="cta-title">Join the FurEver Care Family Today</h2>
      <p className="cta-subtitle">Create an account to access premium features, save your pet's health records, and get personalized recommendations</p>
      <div className="cta-buttons">
        <a href="#" className="btn btn-primary"><i className="fas fa-user-plus" /> Sign Up Now</a>
        <a href="#" className="btn btn-secondary"><i className="fas fa-calendar-check" /> Book Appointment</a>
      </div>
    </div>
  </div>
</section>

    </>
  )
}

export default Cta
