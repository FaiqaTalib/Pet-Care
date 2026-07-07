import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './VetForm.css';

const Accountvet = () => {
  const [vetData, setVetData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    specialization: '',
    experience: '',
    licenseNumber: '',
    bio: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const savedData = localStorage.getItem('vetData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setVetData(parsedData);
      } catch (error) {
        console.error('Error parsing saved data:', error);
      }
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!vetData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!vetData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!vetData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(vetData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!vetData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!vetData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!vetData.specialization.trim()) {
      newErrors.specialization = 'Specialization is required';
    }
    
    if (!vetData.experience || parseInt(vetData.experience) <= 0) {
      newErrors.experience = 'Please enter valid years of experience';
    }
    
    if (!vetData.licenseNumber.trim()) {
      newErrors.licenseNumber = 'License number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVetData(prev => ({
      ...prev,
      [name]: value
    }));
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
    const dataToSave = {
      ...vetData,
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('vetData', JSON.stringify(dataToSave));
    localStorage.setItem('firstName', vetData.firstName);
    setIsSubmitted(true);
    
    setTimeout(() => {
      navigate('/vet');
    }, 2000);
  };

  return (
    <div className="vet-form-container">
      <div className="vet-form-card">
        <div className="vet-form-header">
          <div className="vet-logo">
            <i className="fas fa-paw"></i>
            <span>Fur<span>Ever</span> Care</span>
          </div>
          <h2>Veterinarian Registration</h2>
          <p>Create your veterinary account to manage appointments and patient records</p>
        </div>

        {isSubmitted ? (
          <div className="vet-success-message">
            <i className="fas fa-check-circle"></i>
            <h3>Registration Successful!</h3>
            <p>Your veterinary account has been created. Redirecting to dashboard...</p>
          </div>
        ) : (
          <form className="vet-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">
                  <i className="fas fa-user"></i> First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder="Enter your first name"
                  value={vetData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && <span className="error-text">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="lastName">
                  <i className="fas fa-user"></i> Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder="Enter your last name"
                  value={vetData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && <span className="error-text">{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope"></i> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter email address"
                  value={vetData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  <i className="fas fa-phone"></i> Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter phone number"
                  value={vetData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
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
                placeholder="Enter your clinic address"
                value={vetData.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="specialization">
                  <i className="fas fa-stethoscope"></i> Specialization
                </label>
                <select
                  id="specialization"
                  name="specialization"
                  value={vetData.specialization}
                  onChange={handleChange}
                  className={errors.specialization ? 'error' : ''}
                >
                  <option value="">Select your specialization</option>
                  <option value="Small Animals">Small Animals</option>
                  <option value="Large Animals">Large Animals</option>
                  <option value="Exotic Animals">Exotic Animals</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Dentistry">Dentistry</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Ophthalmology">Ophthalmology</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Other">Other</option>
                </select>
                {errors.specialization && <span className="error-text">{errors.specialization}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="experience">
                  <i className="fas fa-graduation-cap"></i> Years of Experience
                </label>
                <input
                  type="number"
                  id="experience"
                  name="experience"
                  placeholder="Years of experience"
                  min="0"
                  max="50"
                  value={vetData.experience}
                  onChange={handleChange}
                  className={errors.experience ? 'error' : ''}
                />
                {errors.experience && <span className="error-text">{errors.experience}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="licenseNumber">
                <i className="fas fa-id-card"></i> License Number
              </label>
              <input
                type="text"
                id="licenseNumber"
                name="licenseNumber"
                placeholder="Enter your veterinary license number"
                value={vetData.licenseNumber}
                onChange={handleChange}
                className={errors.licenseNumber ? 'error' : ''}
              />
              {errors.licenseNumber && <span className="error-text">{errors.licenseNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bio">
                <i className="fas fa-file-alt"></i> Bio (Optional)
              </label>
              <textarea
                id="bio"
                name="bio"
                placeholder="Tell us about your experience, specialties, and approach to veterinary care..."
                value={vetData.bio}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <button type="submit" className="vet-submit-btn">
              Create Veterinary Account <i className="fas fa-arrow-right"></i>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Accountvet;