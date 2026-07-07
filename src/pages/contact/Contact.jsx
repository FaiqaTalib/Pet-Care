import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';
import Map from '../../components/Map'


const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [alerts, setAlerts] = useState([]);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

 
  const regexPatterns = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^(\+\d{1,3})?[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{1,4}[\s.-]?\d{1,9}$/,
    message: /^[\s\S]{10,1000}$/
  };

  
  useEffect(() => {
   
  
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

 
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return regexPatterns.name.test(value)
          ? ""
          : "Name must be 2-50 characters (letters, spaces, hyphens, apostrophes)";
      case "email":
        return regexPatterns.email.test(value)
          ? ""
          : "Invalid email format";
      case "phone":
        return value && !regexPatterns.phone.test(value)
          ? "Invalid phone number"
          : "";
      case "subject":
        return value ? "" : "Please select a subject";
      case "message":
        return regexPatterns.message.test(value)
          ? ""
          : "Message must be 10-1000 characters";
      default:
        return "";
    }
  };

  // Handle field blur (validate on blur)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      newErrors[key] = validateField(key, formData[key]);
    });
    
    setErrors(newErrors);
    
    // Check if form is valid
    const isValid = Object.values(newErrors).every(error => error === "");
    
    if (isValid) {
      // Form is valid - show success message
      setAlerts(prev => [...prev, { 
        id: Date.now(), 
        type: "success", 
        message: `Thank you, ${formData.name}! Your message has been sent.` 
      }]);
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } else {
      // Form has errors - show error message
      setAlerts(prev => [...prev, { 
        id: Date.now(), 
        type: "danger", 
        message: "Please correct the errors in the form." 
      }]);
    }
  };

  // Remove alert
  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <div className="contact-page">
      {/* Alerts */}
      <div className="alert-container">
        {alerts.map(alert => (
          <div key={alert.id} className={`alert alert-${alert.type}`}>
            <span>{alert.message}</span>
            <button 
              className="alert-close" 
              onClick={() => removeAlert(alert.id)}
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2>Get in Touch With Us</h2>
          <p>
            FurEver Care is a fully licensed and safe pharmacy located in Pakistan, Karachi. 
            We've been serving pets and their families since 1995.
          </p>
        </div>
      </section>

      <div className="container">
        {/* Contact Section */}
        <section className="contact-section">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>Our Contact Information</h3>
            
            <div className="info-item">
              <div className="icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="info-details">
                <h4>Address</h4>
                <p>Gulistan-E-Johar, Pakistan, Sindh Karachi</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="info-details">
                <h4>Phone Number</h4>
                <p>+92 6666666666</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="info-details">
                <h4>Email Address</h4>
                <p>furevercare@gmail.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="info-details">
                <h4>Business Hours</h4>
                <p>Monday-Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name ? 'error' : ''}
                  required
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email ? 'error' : ''}
                  required
                />
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Your Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <div className="error-message">{errors.phone}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.subject ? 'error' : ''}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="products">Product Information</option>
                  <option value="services">Services</option>
                  <option value="support">Customer Support</option>
                  <option value="other">Other</option>
                </select>
                {errors.subject && <div className="error-message">{errors.subject}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={5}
                  className={errors.message ? 'error' : ''}
                  required
                ></textarea>
                {errors.message && <div className="error-message">{errors.message}</div>}
              </div>
              
              <button type="submit" className="btn-submit">
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <div className="map-header">
            <h3>Find Us Here</h3>
            <p>
              Visit our pharmacy in Gulistan-E-Johar, Karachi. 
              We're easy to find and there's ample parking available.
            </p>
          </div>
          <div >
            <Map />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;