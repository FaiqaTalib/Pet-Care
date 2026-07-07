import React, { useEffect, useRef, useState } from 'react';
import './LeafletMap.css';

const Map = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [markers, setMarkers] = useState([]);

  const locations = [
    {
      id: 1,
      name: "Central Park Veterinary Clinic",
      position: [40.7812, -73.9665],
      type: "vet",
      address: "123 Park Avenue, New York, NY"
    },
    {
      id: 2,
      name: "Animal Emergency Hospital",
      position: [40.7589, -73.9851],
      type: "emergency",
      address: "456 Broadway, New York, NY"
    },
    {
      id: 3,
      name: "Pet Supplies Unlimited",
      position: [40.7505, -73.9934],
      type: "store",
      address: "789 5th Avenue, New York, NY"
    },
    {
      id: 4,
      name: "Doggy Daycare Center",
      position: [40.7355, -74.0027],
      type: "daycare",
      address: "321 Hudson Street, New York, NY"
    }
  ];

  useEffect(() => {
    const loadLeaflet = async () => {
      try {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.7.1/dist/leaflet.css';
        link.integrity = 'sha512-xodZBNTC5n17Xt2atTPuE1HxjVMSvLVW9ocqUKLsCC5CXdbqCmblAshOMAS6/keqq/sMZMZ19scR4PsZChSR7A==';
        link.crossOrigin = '';
        document.head.appendChild(link);

        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.7.1/dist/leaflet.js';
          script.integrity = 'sha512-XQoYMqMTK8LvdxXYG3nZ448hOEQiglfqkJs1NOQV44cWnUrBc8PkAOcXy20w0vlaXaVUearIOBhiXZ5V3ynxwA==';
          script.crossOrigin = '';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });

        setIsMapLoaded(true);
      } catch (error) {
        console.error('Failed to load Leaflet:', error);
      }
    };

    loadLeaflet();
  }, []);

  useEffect(() => {
    if (!isMapLoaded || !window.L) return;

    mapInstance.current = window.L.map(mapRef.current).setView([40.7580, -73.9855], 13);

   
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstance.current);

   
    const newMarkers = locations.map(location => {
      let iconColor;
      switch (location.type) {
        case 'vet': iconColor = 'blue'; break;
        case 'emergency': iconColor = 'red'; break;
        case 'store': iconColor = 'green'; break;
        case 'daycare': iconColor = 'orange'; break;
        default: iconColor = 'blue';
      }

      const icon = window.L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${iconColor}; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px;">
                <i class="fas ${location.type === 'vet' ? 'fa-clinic-medical' : location.type === 'emergency' ? 'fa-ambulance' : location.type === 'store' ? 'fa-shopping-cart' : 'fa-paw'}"></i>
              </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = window.L.marker(location.position, { icon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div class="popup-content">
            <h3>${location.name}</h3>
            <p>${location.address}</p>
            <div class="popup-buttons">
              <button class="popup-btn directions-btn" data-lat="${location.position[0]}" data-lng="${location.position[1]}">
                <i class="fas fa-directions"></i> Directions
              </button>
              <button class="popup-btn call-btn">
                <i class="fas fa-phone"></i> Call
              </button>
            </div>
          </div>
        `);

      return marker;
    });

    setMarkers(newMarkers);

    setTimeout(() => {
      document.querySelectorAll('.directions-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const lat = e.target.getAttribute('data-lat') || e.target.parentElement.getAttribute('data-lat');
          const lng = e.target.getAttribute('data-lng') || e.target.parentElement.getAttribute('data-lng');
          window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
        });
      });

      document.querySelectorAll('.call-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          alert('Calling the location...');
        });
      });
    }, 1000);

    // Clean up function
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
      }
    };
  }, [isMapLoaded]);

  const zoomToLocation = (index) => {
    if (mapInstance.current && markers[index]) {
      mapInstance.current.setView(locations[index].position, 15);
      markers[index].openPopup();
    }
  };

  return (
    <div className="leaflet-map-container">
      <div className="map-sidebar">
        <h2>Pet Care Locations</h2>
        <div className="location-list">
          {locations.map((location, index) => (
            <div 
              key={location.id} 
              className="location-item"
              onClick={() => zoomToLocation(index)}
            >
              <div className="location-icon">
                <i className={`fas ${
                  location.type === 'vet' ? 'fa-clinic-medical' : 
                  location.type === 'emergency' ? 'fa-ambulance' : 
                  location.type === 'store' ? 'fa-shopping-cart' : 'fa-paw'
                }`}></i>
              </div>
              <div className="location-info">
                <h4>{location.name}</h4>
                <p>{location.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="map-container">
        <div ref={mapRef} className="map" id="map"></div>
        
        {!isMapLoaded && (
          <div className="map-loading">
            <div className="loading-spinner"></div>
            <p>Loading map...</p>
          </div>
        )}
        
        <div className="map-controls">
          <button 
            className="control-btn" 
            onClick={() => mapInstance.current && mapInstance.current.zoomIn()}
          >
            <i className="fas fa-plus"></i>
          </button>
          <button 
            className="control-btn" 
            onClick={() => mapInstance.current && mapInstance.current.zoomOut()}
          >
            <i className="fas fa-minus"></i>
          </button>
          <button 
            className="control-btn" 
            onClick={() => mapInstance.current && mapInstance.current.locate().on('locationfound', (e) => {
              mapInstance.current.setView(e.latlng, 15);
              window.L.marker(e.latlng)
                .addTo(mapInstance.current)
                .bindPopup('You are here!')
                .openPopup();
            })}
          >
            <i className="fas fa-location-arrow"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Map;