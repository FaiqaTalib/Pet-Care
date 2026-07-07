import React, { useState, useEffect, useRef } from 'react'
import './shelter.css'
import { pets } from '../../../public/data/pets'

const ShelterDashboard = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedPet, setSelectedPet] = useState(null) // spotlight state
  const sectionRefs = useRef([])

  const handleFilterClick = (filter) => {
    setActiveFilter(filter)
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1
          entry.target.style.transform = 'translateY(0)'
        }
      })
    }, { threshold: 0.5 })

    sectionRefs.current.forEach(ref => {
      if (ref) {
        ref.style.opacity = 0
        ref.style.transform = 'translateY(20px)'
        ref.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
        observer.observe(ref)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  const addToSectionRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el)
    }
  }

  const filteredPets = activeFilter === 'all'
    ? pets
    : pets.filter(pet => pet.type === activeFilter)

  return (
    <>
      <div>
        {/* Hero */}
        <section className="shelter-hero-section">
          <div className="shelter-main-container">
            <h1>Find Your New Best Friend</h1>
            <p>We rescue, rehabilitate and rehome animals in need. Every pet deserves a loving home.</p>
            <a href="#pets" className="shelter-primary-btn">Meet Our Pets</a>
          </div>
        </section>

        {/* Adoptable Pets */}
        <section id="pets">
          <div className="shelter-main-container">
            <div className="shelter-section-title-header" ref={addToSectionRefs}>
              <h2>Adoptable Pets</h2>
            </div>

            {/* Filters */}
            <div className="shelter-filter-controls">
              {['all', 'dog', 'cat', 'rabbit'].map(filter => (
                <button
                  key={filter}
                  className={`shelter-filter-button ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => handleFilterClick(filter)}
                >
                  {filter === 'all'
                    ? 'All Pets'
                    : filter.charAt(0).toUpperCase() + filter.slice(1) + 's'}
                </button>
              ))}
            </div>

            {/* Pet Cards */}
            <div className="shelter-pets-grid-layout">
              {filteredPets.map((pet) => (
                <div
                  key={pet.id}
                  className="shelter-pet-card-item"
                >
                  <div
                    className="shelter-pet-image-wrapper"
                    onClick={() => setSelectedPet(pet)} // open spotlight
                  >
                    <img src={pet.img} alt={pet.name} />
                  </div>
                  <div className="shelter-pet-info-content">
                    <h3>{pet.name}</h3>
                    <p><strong>Age:</strong> {pet.age}</p>
                    <p><strong>Breed:</strong> {pet.breed}</p>
                    <p>{pet.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spotlight Overlay */}
        {selectedPet && (
          <div className="spotlight-overlay" onClick={() => setSelectedPet(null)}>
            <div
              className="spotlight-content"
              onClick={(e) => e.stopPropagation()} // stop closing when clicking inside
            >
              <button
                className="close-btn"
                onClick={() => setSelectedPet(null)}
              >
                ✖
              </button>
              <img src={selectedPet.img} alt={selectedPet.name} />
              <h2>{selectedPet.name}</h2>
              <p><strong>Age:</strong> {selectedPet.age}</p>
              <p><strong>Breed:</strong> {selectedPet.breed}</p>
              <p>{selectedPet.description}</p>
            </div>
          </div>
        )}

        <section id="stories" style={{ backgroundColor: '#FFF8E7' }}>
          <div className="shelter-main-container">
            <div className="shelter-section-title-header" ref={addToSectionRefs}>
              <h2>Success Stories</h2>
            </div>
            <div className="shelter-stories-grid-layout">
              {/* Story 1 */}
              <div className="shelter-story-card-item">
                <div className="shelter-story-image-wrapper"><img className='storyimage' src="./public/images/shorthair.jpg" alt="" /></div>
                <div className="shelter-story-content-block">
                  <h3>Max's Journey</h3>
                  <p>Max was found malnourished and scared. After months of care and love, he's now thriving in his forever home with the Johnson family.</p>
                  <p>"We can't imagine our lives without him!" - The Johnsons</p>
                </div>
              </div> {/* Story 2 */}
              <div className="shelter-story-card-item">
                <div className="shelter-story-image-wrapper"><img className='storyimage' src="./public/images/storyluna.jpeg" alt="" /></div>
                <div className="shelter-story-content-block"> <h3>Luna's New Life</h3>
                  <p>Luna was a shy cat who needed special attention. She's now the queen of her home and loves cuddling with her human siblings.</p>
                  <p>"She's brought so much joy to our family!" - The Garcias</p> </div>
              </div> {/* Story 3 */} <div className="shelter-story-card-item">
                  <div className="shelter-story-image-wrapper"><img className='storyimage' src="./public/images/story.jpeg" alt="" /></div>
                  <div className="shelter-story-content-block"> <h3>Buddy's Second Chance</h3>
                    <p>Buddy was rescued from a hoarding situation. He's now enjoying his golden years with a retired couple who spoils him rotten.</p>
                    <p>"He's exactly what we needed in our retirement!" - The Wilsons</p> </div>
                </div> </div> </div> </section>
        {/* Events Section */}
        <section id="events">
          <div className="shelter-main-container">
            <div className="shelter-section-title-header" ref={addToSectionRefs}> <h2>Upcoming Events</h2> 
            </div> <div className="shelter-events-list-wrapper"> {/* Event 1 */}
              <div className="shelter-event-card-item">
                <div className="shelter-event-date-display">June 15, 2023 | 10:00 AM - 2:00 PM</div>
                <h3>Summer Adoption Drive</h3> <p>Join us for our annual summer adoption event! Meet dozens of adorable pets looking for their forever homes. Reduced adoption fees and free goodie bags for adopters!</p> <p><strong>Location:</strong> Main Shelter Campus</p> </div>
              {/* Event 2 */}
              <div className="shelter-event-card-item">
                <div className="shelter-event-date-display">June 22, 2023 | 9:00 AM - 12:00 PM</div>
                <h3>Vaccination &amp; Microchip Clinic</h3> <p>Low-cost vaccinations and microchipping for dogs and cats. No appointment necessary. Protect your pet against common diseases and ensure they can always find their way home.</p> <p><strong>Location:</strong> Shelter Medical Wing</p> </div> {/* Event 3 */}
              <div className="shelter-event-card-item">
                <div className="shelter-event-date-display">July 8, 2023 | 11:00 AM - 3:00 PM</div> <h3>Puppy Training Workshop</h3> <p>Professional dog trainer Sarah Johnson will teach basic obedience and socialization skills. Great for puppies under 1 year. Registration required as spaces are limited.</p> <p><strong>Location:</strong> Community Training Center</p>
              </div> </div> </div>
        </section>
      </div>
    </>
  )
}

export default ShelterDashboard
