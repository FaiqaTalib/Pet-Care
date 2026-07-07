import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './owner.css'
import Map from '../../components/Map'

const Owner = () => {
  const [petData, setPetData] = useState(null);
  const [ownerData, setOwnerData] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const savedPetData = localStorage.getItem('petOwnerData');
    if (savedPetData) {
      try {
        const parsedData = JSON.parse(savedPetData);
        setOwnerData(parsedData);
        
        const mockPetData = {
          name: parsedData.petName,
          breed: parsedData.petBreed || "Mixed breed",
          age: `${parsedData.petAge} years`,
          species: parsedData.petSpecies,
          lastVaccination: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days ago
          feedingSchedule: {
            morning: { time: "8:00 AM", amount: "1 cup" },
            noon: { time: "1:00 PM", amount: "1/2 cup" },
            evening: { time: "6:00 PM", amount: "1 cup" }
          },
          groomingVideos: [
            { title: "Basic Brushing", duration: "5:23",link:"https://youtu.be/CrHPiQYcCos?si=SxqPC66VvyLa4P5O" },
            { title: "Bath Time Tips", duration: "7:45",link:"https://www.youtube.com/watch?v=S0DlV8mZTd8" },
            { title: "Nail Trimming", duration: "4:12",link:"https://www.youtube.com/watch?v=VnJafu_NMoQ" },
            
          ],
          healthTips: [
            { icon: "heart", title: "Regular Exercise", description: "Daily walks for 30 minutes" },
            { icon: "stethoscope", title: "Annual Checkups", description: "Visit vet once a year" },
            { icon: "shield-alt", title: "Vaccinations", description: "Keep vaccinations up to date" }
          ],
          trainingTips: [
            { icon: "graduation-cap", title: "Basic Commands", description: "Teach sit, stay, and come" },
            { icon: "bone", title: "Positive Reinforcement", description: "Use treats for good behavior" },
            { icon: "clock", title: "Consistency", description: "Stick to a regular schedule" }
          ],
          emergencyContacts: [
            { icon: "ambulance", name: "24/7 Emergency Vet", number: "(555) 123-4567" },
            { icon: "skull-crossbones", name: "Poison Control", number: "(555) 555-POISON" },
            { icon: "hospital", name: "Animal Hospital", number: "(555) 987-6543" }
          ],
          products: [
            { name: "Premium Dog Food", category: "Food", price: 49.99, icon: "bone" },
            { name: "Chew Toy", category: "Toys", price: 12.99, icon: "bone" },
            { name: "Grooming Brush", category: "Grooming", price: 15.99, icon: "brush" },
            { name: "Dental Chews", category: "Health", price: 19.99, icon: "teeth" },
            { name: "Pet Bed", category: "Accessories", price: 39.99, icon: "bed" },
            { name: "Training Treats", category: "Food", price: 9.99, icon: "cookie" }
          ]
        };
        
        setPetData(mockPetData);
      } catch (error) {
        console.error("Error parsing pet data from localStorage:", error);
      }
    } else {
      console.error("No pet data found in localStorage");
    }
  }, []);

  if (!petData || !ownerData) {
    return <div>Loading pet data...</div>;
  }

  const filteredProducts = petData.products
    ? petData.products.filter((product) => {
        const matchesCategory =
          activeFilter === "all" || product.category === activeFilter;
        const matchesSearch = product.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
      })
    : [];
  const addToCart = () => {
    alert("Added to cart!");
  };

  return (
    <div className="petowner-dashboard-wrapper">
      {/* Sidebar */}
      <aside className="petowner-navigation-sidebar">
        <div className="petowner-sidebar-top-section">
          <div className="petowner-brand-logo">
            <div className="petowner-logo-symbol">
              <i className="fas fa-paw" />
            </div>
            <div className="petowner-logo-title">Fur<span>Ever</span></div>
          </div>
          <div className="petowner-profile-info">
            <div className="petowner-profile-picture">PO</div>
            <div className="petowner-profile-data">
              <h3>{ownerData.ownerName}</h3>
              <p>Pet Owner</p>
            </div>
          </div>
        </div>
        <ul className="petowner-navigation-menu">
          <li className="petowner-menu-item"><a href="#" className="petowner-menu-link petowner-active-link"><i className="fas fa-home" /> Dashboard</a></li>
          <li className="petowner-menu-item"><a href="#pet-details" className="petowner-menu-link"><i className="fas fa-paw" /> My Pets</a></li>
          <li className="petowner-menu-item"><a href="#Feed" className="petowner-menu-link"><i className="fas fa-fa-solid fa-bowl-food" /> Feeding Guide</a></li>
          <li className="petowner-menu-item"><a href="#products" className="petowner-menu-link"><i className="fas fa-shopping-cart" /> Products</a></li>
          <li className="petowner-menu-item"><a href="#Tips" className="petowner-menu-link"><i className="fas fa-heartbeat" />  Tips</a></li>
          <li className="petowner-menu-item"><a href="#" className="petowner-menu-link"><i className="fas fa-sign-out-alt" /> Logout</a></li>
        </ul>
      </aside>
    
      {/* Main Content */}
      <main className="petowner-primary-content" id='pet-details'>
        <div className="petowner-page-header">
          <h1 className="petowner-main-title">Pet Owner Dashboard</h1>
          <div className="petowner-header-buttons">
            <button className="petowner-action-btn petowner-primary-btn"><i className="fas fa-bell" /> Notifications</button>
            <button className="petowner-action-btn petowner-primary-btn"><i className="fas fa-question-circle" /> Help</button>
          </div>
        </div>

        {/* Pet Profile Card */}
        <div className="petowner-content-card">
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading" >Pet Profile</h2>
            <Link to="/accountowner" className="petowner-card-link">Edit</Link>
          </div>
          <div className="petowner-animal-profile">
            <div className="petowner-animal-image">
              <i className="fas fa-dog" />
            </div>
            <div className="petowner-animal-info">
              <h3>{petData.name}</h3>
              <p>{petData.breed} • {petData.age}</p>
            </div>
          </div>
          <div className="petowner-animal-details">
            <div className="petowner-detail-item">
              <span className="petowner-detail-label">Species</span>
              <span className="petowner-detail-value">{petData.species}</span>
            </div>
            <div className="petowner-detail-item">
              <span className="petowner-detail-label">Breed</span>
              <span className="petowner-detail-value">{petData.breed}</span>
            </div>
            <div className="petowner-detail-item">
              <span className="petowner-detail-label">Age</span>
              <span className="petowner-detail-value">{petData.age}</span>
            </div>
            <div className="petowner-detail-item"id='Feed'>
              <span className="petowner-detail-label">Last Vaccination</span>
              <span className="petowner-detail-value">{new Date(petData.lastVaccination).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Feeding Guide Card */}
        <div className="petowner-content-card" >
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading">Feeding Guide</h2>
            <a href="#" className="petowner-card-link">View All</a>
          </div>
          <div className="petowner-meal-chart">
            <div className="petowner-chart-column" style={{height: '70%'}}>
              <div className="petowner-chart-text">Morning</div>
            </div>
            <div className="petowner-chart-column" style={{height: '40%'}}>
              <div className="petowner-chart-text">Noon</div>
            </div>
            <div className="petowner-chart-column" style={{height: '85%'}}>
              <div className="petowner-chart-text">Evening</div>
            </div>
          </div>
          <p style={{textAlign: 'center', marginTop: 30, fontSize: 14, color: 'var(--gray)'}}>
            <i className="fas fa-utensils" /> Next feeding: {petData.feedingSchedule.evening.amount} at {petData.feedingSchedule.evening.time}
          </p>
        </div>

        {/* Grooming Videos Card */}
        <div className="petowner-content-card">
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading">Grooming Videos</h2>
            <a href="#" className="petowner-card-link">View All</a>
          </div>
          <div className="petowner-video-layout">
            {petData.groomingVideos.map((video, index) => (
              <div className="petowner-video-block" key={index}>
                <div className="petowner-video-preview">
                  <i className="fas fa-play-circle" />
                </div>
                <div className="petowner-video-details">
                  <h4 className="petowner-video-name"><a href={video.link} target="_blank" className="petowner-video-name" rel="noopener noreferrer">{video.title}  </a></h4>
                  <p className="petowner-video-length"id='Tips'>{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Tips Card */}
        <div className="petowner-content-card" >
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading">Health Tips</h2>
            <a href="#" className="petowner-card-link">View All</a>
          </div>
          <div className="petowner-tips-grid">
            {petData.healthTips.map((tip, index) => (
              <div className="petowner-tip-block" key={index}>
                <div className="petowner-tip-symbol">
                  <i className={`fas fa-${tip.icon}`} />
                </div>
                <div className="petowner-tip-text">
                  <h4>{tip.title}</h4>
                  <p>{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Training Tips Card */}
        <div className="petowner-content-card" style={{marginBottom: 30}}>
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading">Training Tips</h2>
            <a href="#" className="petowner-card-link">View All</a>
          </div>
          <div className="petowner-tips-grid">
            {petData.trainingTips.map((tip, index) => (
              <div className="petowner-tip-block" key={index}>
                <div className="petowner-tip-symbol">
                  <i className={`fas fa-${tip.icon}`} />
                </div>
                <div className="petowner-tip-text">
                  <h4>{tip.title}</h4>
                  <p>{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts Card */}
        <div className="petowner-content-card">
          <div className="petowner-card-top">
            <h2 className="petowner-card-heading">Emergency Contacts</h2>
          </div>
          <div className="petowner-contact-list">
            {petData.emergencyContacts.map((contact, index) => (
              <div className="petowner-contact-block" key={index}>
                <div className="petowner-contact-symbol">
                  <i className={`fas fa-${contact.icon}`} />
                </div>
                <div className="petowner-contact-data">
                  <h4>{contact.name}</h4>
                  <p>{contact.number}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Product Showcase Card */}
        <div className="card" style={{ marginBottom: 30 }} id="products">
          <div className="card-header">
            <h2 className="card-title">Recommended Products</h2>
            <a href="#" className="card-action">
              View All
            </a>
          </div>

          {/* Filter Buttons */}
          <div className="product-filters">
            {["all", "Food", "Toys", "Grooming", "Health"].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${
                  activeFilter === cat ? "active" : ""
                }`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}

            {/* Search Box */}
            <div className="search-box">
              <i className="fas fa-search search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filtered Products */}
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <div className="product-card" key={index}>
                  <div className="product-image">
                    <i className={`fas fa-${product.icon || "box"}`} />
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-price">${product.price}</div>
                    <button className="product-btn" onClick={() => addToCart(product)}>Add to Cart</button>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: "center", marginTop: 20 }}>
                No products found.
              </p>
            )}
          </div>
        </div>

        {/* Feedback Form Card */}
        <div className="card" style={{marginBottom: 30}}>
          <div className="card-header">
            <h2 className="card-title">Send Feedback</h2>
          </div>
          <form className="feedback-form">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" className="form-input" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" placeholder="Your email" />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" className="form-input" placeholder="Feedback subject" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" placeholder="Your feedback message" defaultValue={""} />
            </div>
            <button type="submit" className="form-submit">Send Feedback</button>
          </form>
        </div>
        
        {/* Contact & Map Card */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Contact Us</h2>
          </div>
          <div style={{marginBottom: 20}}>
            <p><strong>FurEver Care Veterinary Clinic</strong></p>
            <p>123 Pet Care Avenue, New York, NY 10001</p>
            <p>Phone: (555) 123-4567 | Email: info@furevercare.com</p>
            <p>Hours: Mon-Fri 8am-8pm, Sat-Sun 9am-5pm</p>
          </div>
          <div className="map-container">
            <Map />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Owner;