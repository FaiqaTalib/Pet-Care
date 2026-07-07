import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './indexpage.css'
import '../../components/Navbar.css'

const Index = () => {
  const [role, setRole] = useState('')
  const navigate = useNavigate()

  const handleStart = () => {
    let dashboardPath = ''
    let formPath = ''

    if (role === 'pet-owner') {
      dashboardPath = '/owner'
      formPath = '/accountowner'
    }
    if (role === 'veterinarian') {
      dashboardPath = '/vet'
      formPath = '/accountvet'
    }
    if (role === 'shelter') {
      dashboardPath = '/shelter'
      formPath = '/accountshelter'
    }
    if (role === 'visitor') {
      dashboardPath = '/home' // visitor dashboard = home
      formPath = '/home'      // no form for visitors
    }

    // Save role & dashboard path for Navbar
    localStorage.setItem('role', role)
    localStorage.setItem('dashboardPath', dashboardPath)

    // Redirect to role’s form or visitor home
    navigate(formPath)
  }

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

        <h2 className="welcome-title">
          Welcome to your pet's best friend! <span>Which describes your role?</span>
        </h2>

        <div className="input-group">
          <label>I am a:</label>
          <div className="category-buttons">
            <button
              className={`category-btn ${role === 'pet-owner' ? 'selected' : ''}`}
              onClick={() => setRole('pet-owner')}
            >
              Pet Parent
            </button>
            <button
              className={`category-btn ${role === 'veterinarian' ? 'selected' : ''}`}
              onClick={() => setRole('veterinarian')}
            >
              Veterinarian
            </button>
            <button
              className={`category-btn ${role === 'shelter' ? 'selected' : ''}`}
              onClick={() => setRole('shelter')}
            >
              Animal Shelter
            </button>
            <button
              className={`category-btn ${role === 'visitor' ? 'selected' : ''}`}
              onClick={() => setRole('visitor')}
            >
              Visitor
            </button>
          </div>
        </div>

        <button
          className="start-btn"
          id="startBtn"
          onClick={handleStart}
          disabled={!role}
        >
          Let's Get Started!
        </button>
      </div>
    </div>
  )
}

export default Index
