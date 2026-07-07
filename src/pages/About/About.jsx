import React from 'react';
import './About.css';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="furever-hero-section">
        <div className="furever-main-container">
          <h1>About FurEver Care</h1>
          <p>Where pets are family and care comes first</p>
        </div>
      </section>

      {/* About Content */}
      <section className="furever-about-content-section">
        <div className="furever-main-container">
          <div className="furever-section-title-block">
            <h2>Our Story</h2>
            <p>Founded in 2010, FurEver Care started as a small local pet sitting service and has grown into a comprehensive pet care provider serving thousands of happy pets and their owners across the country.</p>
          </div>
          <div className="furever-about-grid-layout">
            <div className="furever-about-card-item">
              <div className="furever-about-image-placeholder mission-img"></div>
              <div className="furever-about-card-content-wrapper">
                <h3>Our Mission</h3>
                <p>To provide exceptional pet care services that ensure the health, happiness, and well-being of every pet entrusted to us, treating each one as if they were our own.</p>
              </div>
            </div>
            <div className="furever-about-card-item">
              <div className="furever-about-image-placeholder values-img"></div>
              <div className="furever-about-card-content-wrapper">
                <h3>Our Values</h3>
                <p>Compassion, reliability, and excellence guide everything we do. Your pets deserve the best, and we strive to deliver it every day through our dedicated team.</p>
              </div>
            </div>
            <div className="furever-about-card-item">
              <div className="furever-about-image-placeholder promise-img"></div>
              <div className="furever-about-card-content-wrapper">
                <h3>Our Promise</h3>
                <p>We treat every pet as if they were our own, providing loving care and attention to detail in everything we do, ensuring peace of mind for pet parents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="furever-stats-section-wrapper">
        <div className="furever-main-container">
          <div className="furever-section-title-block">
            <h2>By The Numbers</h2>
            <p>Our impact and reach in the pet care community</p>
          </div>
          <div className="furever-stats-grid-layout">
            <div className="furever-stat-item-card">
              <div className="furever-stat-number-display">15,000+</div>
              <p>Happy Pets Served</p>
            </div>
            <div className="furever-stat-item-card">
              <div className="furever-stat-number-display">14+</div>
              <p>Years of Experience</p>
            </div>
            <div className="furever-stat-item-card">
              <div className="furever-stat-number-display">75+</div>
              <p>Certified Professionals</p>
            </div>
            <div className="furever-stat-item-card">
              <div className="furever-stat-number-display">99%</div>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="furever-team-section-wrapper">
        <div className="furever-main-container">
          <div className="furever-section-title-block">
            <h2>Meet Our Team</h2>
            <p>Our team of certified pet care professionals is dedicated to providing the best care for your furry friends.</p>
          </div>
          <div className="furever-team-grid-layout">
            <div className="furever-team-member-card">
              <div className="furever-team-member-image sohail-img"></div>
              <div className="furever-team-member-info-block">
                <h3>Sohail Anwar</h3>
                <div className="furever-team-member-role-text">Founder & CEO</div>
                <p>With over 14 years of experience in pet care, Sohail founded FurEver Care to fulfill his passion for animals after rescuing his first dog, Max.</p>
                <div className="furever-social-links-container">
                  <a href="#"><i className="fab fa-linkedin"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
            <div className="furever-team-member-card">
              <div className="furever-team-member-image izan-img"></div>
              <div className="furever-team-member-info-block">
                <h3>Izan Abbas</h3>
                <div className="furever-team-member-role-text">Head Veterinarian</div>
                <p>Dr. Izan brings 12 years of veterinary experience and ensures all our practices meet the highest standards of pet healthcare and wellness.</p>
                <div className="furever-social-links-container">
                  <a href="#"><i className="fab fa-linkedin"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
            <div className="furever-team-member-card">
              <div className="furever-team-member-image junaid-img"></div>
              <div className="furever-team-member-info-block">
                <h3>John Doe</h3>
                <div className="furever-team-member-role-text">Head Trainer</div>
                <p>John Doe is a certified dog trainer with specialties in behavioral training and puppy socialization, having trained over 500 dogs in his career.</p>
                <div className="furever-social-links-container">
                  <a href="#"><i className="fab fa-linkedin"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
            <div className="furever-team-member-card">
              <div className="furever-team-member-image shabbir-img"></div>
              <div className="furever-team-member-info-block">
                <h3>loid forger</h3>
                <div className="furever-team-member-role-text">Operations Manager</div>
                <p>Loid ensures our facilities run smoothly and that every pet receives the attention and care they deserve through efficient operational processes.</p>
                <div className="furever-social-links-container">
                  <a href="#"><i className="fab fa-linkedin"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="furever-testimonials-section-wrapper">
        <div className="furever-main-container">
          <div className="furever-section-title-block">
            <h2>What Pet Parents Say</h2>
            <p>Hear from our satisfied customers and their furry family members</p>
          </div>
          <div className="furever-testimonials-grid">
            <div className="furever-testimonial-card">
              <div className="furever-testimonial-content-text">
                "FurEver Care has been a lifesaver for our family. We travel frequently for work, and knowing our golden retriever Bailey is in such good hands gives us peace of mind. The team sends regular updates and photos, which we absolutely love!"
              </div>
              <div className="furever-testimonial-author-info">
                <div className="furever-testimonial-avatar laiba-avatar"></div>
                <div>
                  <h4>Laiba Shahid</h4>
                  <p>Bailey's Human</p>
                </div>
              </div>
            </div>
            <div className="furever-testimonial-card">
              <div className="furever-testimonial-content-text">
                "I was nervous about leaving my anxious cat Milo for the first time, but the staff at FurEver Care were incredible. They followed all his special care instructions and even helped him come out of his shell. He's now a regular!"
              </div>
              <div className="furever-testimonial-author-info">
                <div className="furever-testimonial-avatar nabeel-avatar"></div>
                <div>
                  <h4>Nabeel Riaz</h4>
                  <p>Milo's Human</p>
                </div>
              </div>
            </div>
            <div className="furever-testimonial-card">
              <div className="furever-testimonial-content-text">
                "The grooming services are exceptional! My poodle, Coco, always comes back looking fabulous and happy. The groomers are gentle and truly care about the pets. I wouldn't trust anyone else with my furry baby."
              </div>
              <div className="furever-testimonial-author-info">
                <div className="furever-testimonial-avatar amna-avatar"></div>
                <div>
                  <h4>Amna Khan</h4>
                  <p>Coco's Human</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="furever-cta-section">
        <div className="furever-main-container">
          <h2>Ready to Give Your Pet the Care They Deserve?</h2>
          <p>Join thousands of happy pet parents who trust FurEver Care with their furry family members.</p>
          <div className="furever-cta-buttons">
            <button className="furever-btn-primary">Book a Service</button>
            <button className="furever-btn-secondary">Contact Us</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;