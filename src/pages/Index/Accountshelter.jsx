import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ShelterForm.css';

const Accountshelter = () => {
  const [shelterData, setShelterData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    capacity: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Load saved data from localStorage if it exists
    const savedData = localStorage.getItem('shelterData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setShelterData(parsedData);
      } catch (error) {
        console.error('Error parsing saved data:', error);
      }
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!shelterData.name.trim()) {
      newErrors.name = 'Shelter name is required';
    }
    
    if (!shelterData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(shelterData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!shelterData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!shelterData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!shelterData.capacity || parseInt(shelterData.capacity) <= 0) {
      newErrors.capacity = 'Please enter a valid capacity';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShelterData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Save to localStorage
    const dataToSave = {
      ...shelterData,
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('shelterData', JSON.stringify(dataToSave));
    setIsSubmitted(true);
    
    // Redirect after a short delay
    setTimeout(() => {
      navigate('/shelter');
    }, 2000);
  };

  return (
    <div className="shelter-form-container">
      <div className="shelter-form-card">
        <div className="shelter-form-header">
          <div className="shelter-logo">
            <i className="fas fa-paw"></i>
            <span>Fur<span>Ever</span> Care</span>
          </div>
          <h2>Shelter Registration</h2>
          <p>Create your shelter account to start managing pets and connecting with adopters</p>
        </div>

        {isSubmitted ? (
          <div className="shelter-success-message">
            <i className="fas fa-check-circle"></i>
            <h3>Registration Successful!</h3>
            <p>Your shelter account has been created. Redirecting to dashboard...</p>
          </div>
        ) : (
          <form className="shelter-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">
                  <i className="fas fa-building"></i> Shelter Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter shelter name"
                  value={shelterData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter email address"
                  value={shelterData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="address">
                <i className="fas fa-map-marker-alt"></i> Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Enter full address"
                value={shelterData.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">
                  <i className="fas fa-phone"></i> Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={shelterData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="capacity">
                  <i className="fas fa-paw"></i> Animal Capacity
                </label>
                <input
                  type="number"
                  id="capacity"
                  name="capacity"
                  placeholder="How many animals can you host?"
                  min="1"
                  value={shelterData.capacity}
                  onChange={handleChange}
                  className={errors.capacity ? 'error' : ''}
                />
                {errors.capacity && <span className="error-text">{errors.capacity}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">
                <i className="fas fa-file-alt"></i> Description (Optional)
              </label>
              <textarea
                id="description"
                name="description"
                placeholder="Tell us about your shelter, mission, and any special requirements..."
                value={shelterData.description}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <button type="submit" className="shelter-submit-btn">
              Create Shelter Account <i className="fas fa-arrow-right"></i>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Accountshelter;