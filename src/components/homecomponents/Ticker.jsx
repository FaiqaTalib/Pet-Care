import React, { useEffect, useState } from 'react'
import './ticker.css'

const Ticker = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString())
  const [visitorCount, setVisitorCount] = useState(0)
  const [location, setLocation] = useState('Detecting location...')

  useEffect(() => {
    function updateTicker() {
      // Time
      const currentDate = new Date();
      const hours = currentDate.getHours();   
      const minutes = currentDate.getMinutes(); 
      const seconds = currentDate.getSeconds();
      setTime(`${hours}:${minutes}:${seconds}`);

      const count = Math.floor(Math.random() * 1000) + 1000
      setVisitorCount(count)

      const locations = ['Karachi, Sindh', 'Peshawar, KPK', 'Lahore, Punjab', 'Islamabad, Punjab', 'Quetta, Balochistan']
      const randomLocation = locations[Math.floor(Math.random() * locations.length)]
      setLocation(randomLocation)
    }

    updateTicker();
    const interval = setInterval(updateTicker, 1000); 

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="ticker" id="ticker">
      <div className="container">
        <div className="ticker-container">
          <div className="ticker-item">
            <i className="fas fa-clock ticker-icon"></i>
            <span className='text-light'>{time}</span>
          </div>
          <div className="ticker-item">
            <i className="fas fa-map-marker-alt ticker-icon"></i>
            <span>{location}</span>
          </div>
          <div className="ticker-item">
            <i className="fas fa-users ticker-icon"></i>
            <span>{visitorCount.toLocaleString()} active users</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ticker
