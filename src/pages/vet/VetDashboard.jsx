import React from 'react'
import './vet.css'
const VetDashboard = () => {
  return (
   <>
   <main className="vet-container">
  <section className="welcome-section">
    <h2>Welcome, {localStorage.getItem('firstName')}</h2>
    <p>Here's your dashboard for today, Wednesday, May 29. You have 4 appointments scheduled.</p>
  </section>
  <div className="dashboard">
    <div className="card profile-card">
      <h3>Profile</h3>
      <div className="profile-content">
        <img src="public\images\doctor.jpg" alt="Dr" className="profile-image" />
        <div className="profile-details">
          <h4>Dr. {localStorage.getItem('firstName')}</h4>
            <p><strong>Phone:</strong> +12 2876555555</p>
            <p><strong>Address:</strong> New York</p>
        </div>
      </div>
    </div>
    <div className="card slots-card">
      <h3>Appointment Schedule</h3>
      <div className="slots-container">
        <div className="slot-section">
          <h4>Booked Slots</h4>
          <ul className="slot-list">
            <li className="slot-item booked">
              <span>9:00 AM</span>
              <span>Max (Dog)</span>
            </li>
            <li className="slot-item booked">
              <span>10:30 AM</span>
              <span>Whiskers (Cat)</span>
            </li>
            <li className="slot-item booked">
              <span>1:00 PM</span>
              <span>Bella (Dog)</span>
            </li>
            <li className="slot-item booked">
              <span>3:30 PM</span>
              <span>Oreo (Rabbit)</span>
            </li>
          </ul>
        </div>
        <div className="slot-section">
          <h4>Available Slots</h4>
          <ul className="slot-list">
            <li className="slot-item available">
              <span>11:45 AM</span>
              <span>Available</span>
            </li>
            <li className="slot-item available">
              <span>2:15 PM</span>
              <span>Available</span>
            </li>
            <li className="slot-item available">
              <span>4:45 PM</span>
              <span>Available</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div className="card case-studies-card">
      <h3>Medical Case Studies</h3>
      <div className="case-grid">
        <div className="case-item">
          <h4>Canine Hip Dysplasia</h4>
          <p>Successfully managed a severe case of hip dysplasia in a 5-year-old Golden Retriever through a combination of physical therapy and surgical intervention.</p>
          <span className="case-species">Canine</span>
        </div>
        <div className="case-item">
          <h4>Feline Hyperthyroidism</h4>
          <p>Diagnosed and treated a 12-year-old domestic shorthair cat presenting with weight loss and increased appetite using radioiodine therapy.</p>
          <span className="case-species">Feline</span>
        </div>
        <div className="case-item">
          <h4>Avian Beak Malformation</h4>
          <p>Corrected a congenital beak malformation in a young African Grey parrot using specialized orthopedic techniques with excellent functional results.</p>
          <span className="case-species">Avian</span>
        </div>
      </div>
    </div>
  </div>
</main>

   </>
  )
}

export default VetDashboard
