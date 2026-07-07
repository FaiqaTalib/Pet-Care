import React from 'react'

const Team = () => {
  return (
    <>
     <section className="team-section">
  <div className="container">
    <div className="section-title">
      <h2>Meet Our Team</h2>
      <p>Our team of certified pet care professionals is dedicated to providing the best care for your furry friends.</p>
    </div>
    <div className="team-grid">
      <div className="team-member">
        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Sarah Johnson" />
        <div className="team-member-info">
          <h3>Sohail Anwar</h3>
          <div className="team-member-role">Founder &amp; CEO</div>
          <p>With over 25 years of experience in pet care, Sohail founded FurEver Care to fulfill his passion for animals.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin" /></a>
          </div>
        </div>
      </div>
      <div className="team-member">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Michael Chen" />
        <div className="team-member-info">
          <h3>Izan Abbas</h3>
          <div className="team-member-role">Head Veterinarian</div>
          <p>Mr. Izan Abbas brings 15 years of veterinary experience and ensures all our practices meet the highest standards.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin" /></a>
          </div>
        </div>
      </div>
      <div className="team-member">
        <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Emily Rodriguez" />
        <div className="team-member-info">
          <h3>Junaid</h3>
          <div className="team-member-role">Head Trainer</div>
          <p>Mr. Junaid is a certified dog trainer with specialties in behavioral training and puppy socialization.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin" /></a>
          </div>
        </div>
      </div>
      <div className="team-member">
        <img src="https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="David Kim" />
        <div className="team-member-info">
          <h3>Shabbir Afzal</h3>
          <div className="team-member-role">Operations Manager</div>
          <p>Mr. Shabbir Afzal ensures our facilities run smoothly and that every pet receives the attention and care they deserve.</p>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin" /></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  )
}

export default Team
