import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './indexpage.css';

const AccountOwner = () => {
  const [ownerName, setOwnerName] = useState('');
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petSpecies, setPetSpecies] = useState('');
  const [petBreed, setPetBreed] = useState('');
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!ownerName.trim()) {
      newErrors.ownerName = 'Please enter your name';
    }
    
    if (!petName.trim()) {
      newErrors.petName = 'Please enter your pet\'s name';
    }
    
    if (!petAge || parseInt(petAge) <= 0) {
      newErrors.petAge = 'Please enter a valid age';
    }
    
    if (!petSpecies.trim()) {
      newErrors.petSpecies = 'Please enter your pet\'s species';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStart = () => {
    if (!validateForm()) {
      return;
    }
    
    const petData = {
      ownerName,
      petName,
      petAge,
      petSpecies,
      petBreed,
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('petOwnerData', JSON.stringify(petData));
    
    navigate('/owner');
  };

  React.useEffect(() => {
    const savedData = localStorage.getItem('petOwnerData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setOwnerName(parsedData.ownerName || '');
        setPetName(parsedData.petName || '');
        setPetAge(parsedData.petAge || '');
        setPetSpecies(parsedData.petSpecies || '');
        setPetBreed(parsedData.petBreed || '');
      } catch (error) {
        console.error('Error parsing saved data:', error);
      }
    }
  }, []);

  return (
    <div id="welcomePage" className="welcome-container">
      <div className="floating-paw paw-1">🐾</div>
      <div className="floating-paw paw-2">🐾</div>
      <div className="floating-paw paw-3">🐾</div>
      <div className="floating-paw paw-4">🐾</div>

      <div className="welcome-card">
        <div className="logo">
          <div className="logo-icon">
            <i className="fas fa-paw" />
          </div>
          <div className="logo-text">
            Fur<span>Ever</span> Care
          </div>
        </div>

        <h2 className="welcome-title">Welcome as a Pet Owner</h2>

        <div className="input-group">
          <label htmlFor="ownerName">
            <span style={{ marginRight: '8px' }}>
              <i className="fas fa-user" />
            </span>
            What's your name?
          </label>
          <input
            type="text"
            id="ownerName"
            placeholder="Enter your name..."
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            className={errors.ownerName ? 'error' : ''}
          />
          {errors.ownerName && <div className="error-message">{errors.ownerName}</div>}
        </div>

        <div className="pet-info-form">
          <h3 style={{ marginBottom: '20px', color: '#2D5016' }}>
            <i className="fas fa-paw" style={{ marginRight: '10px' }} />
            Tell us about your pet
          </h3>

          <div className="input-group">
            <label htmlFor="petName">
              <span style={{ marginRight: '8px' }}>
                <i className="fas fa-dog" />
              </span>
              Pet Name
            </label>
            <input
              type="text"
              id="petName"
              placeholder="Enter your pet's name..."
              value={petName}
              onChange={e => setPetName(e.target.value)}
              className={errors.petName ? 'error' : ''}
            />
            {errors.petName && <div className="error-message">{errors.petName}</div>}
          </div>

          <div className="input-group">
            <label htmlFor="petAge">
              <span style={{ marginRight: '8px' }}>
                <i className="fas fa-calendar" />
              </span>
              Pet Age (years)
            </label>
            <input
              type="number"
              id="petAge"
              placeholder="Enter your pet's age..."
              min="0"
              max="30"
              value={petAge}
              onChange={e => setPetAge(e.target.value)}
              className={errors.petAge ? 'error' : ''}
            />
            {errors.petAge && <div className="error-message">{errors.petAge}</div>}
          </div>

          <div className="input-group">
            <label htmlFor="petSpecies">
              <span style={{ marginRight: '8px' }}>
                <i className="fas fa-paw" />
              </span>
              Pet Species
            </label>
            <select
              id="petSpecies"
              value={petSpecies}
              onChange={e => setPetSpecies(e.target.value)}
              className={errors.petSpecies ? 'error' : ''}
            >
              <option value="">Select a species</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Hamster">Hamster</option>
              <option value="Other">Other</option>
            </select>
            {errors.petSpecies && <div className="error-message">{errors.petSpecies}</div>}
          </div>

          <div className="input-group">
            <label htmlFor="petBreed">
              <span style={{ marginRight: '8px' }}>
                <i className="fas fa-dna" />
              </span>
              Pet Breed (optional)
            </label>
            <input
              type="text"
              id="petBreed"
              placeholder="Enter your pet's breed..."
              value={petBreed}
              onChange={e => setPetBreed(e.target.value)}
            />
          </div>

          <button
            className="start-btn"
            id="startBtn"
            onClick={handleStart}
          >
            Let's Get Started! <i className="fas fa-arrow-right" style={{ marginLeft: '8px' }} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountOwner;