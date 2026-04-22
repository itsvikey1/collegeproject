import React, { useState } from 'react';

function FindResources() {
  const [resourceType, setResourceType] = useState('hospital');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);

  const resourcesData = {
    hospital: [
      { id: 1, name: 'City Hospital', address: 'MG Road, Bangalore', phone: '080-12345678', distance: '1.2 km', available: 'Emergency: Available', rating: 4.5 },
      { id: 2, name: 'Apollo Hospital', address: 'Bannerghatta Road', phone: '080-87654321', distance: '2.5 km', available: 'ICU: 5 beds', rating: 4.8 },
      { id: 3, name: 'Manipal Hospital', address: 'Old Airport Road', phone: '080-23456789', distance: '3.1 km', available: 'General: 10 beds', rating: 4.3 }
    ],
    blood: [
      { id: 4, name: 'Red Cross Blood Bank', address: 'JC Road', phone: '080-34567890', distance: '1.8 km', available: 'O+: 5 units', rating: 4.6 },
      { id: 5, name: 'Lions Blood Bank', address: 'Majestic', phone: '080-45678901', distance: '2.2 km', available: 'B+: 4 units', rating: 4.2 }
    ],
    oxygen: [
      { id: 6, name: 'Oxygen Supply Center', address: 'Whitefield', phone: '080-56789012', distance: '4.5 km', available: 'Cylinders: 10', rating: 4.0 }
    ],
    ambulance: [
      { id: 7, name: '108 Emergency Services', address: '24/7 Service', phone: '108', distance: 'Immediate', available: 'Available now', rating: 5.0 }
    ]
  };

  const handleSearch = () => {
    setSearching(true);
    setTimeout(() => {
      setResults(resourcesData[resourceType] || []);
      setSearching(false);
    }, 1000);
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          alert(`Location detected!\nLatitude: ${position.coords.latitude}\nLongitude: ${position.coords.longitude}`);
        },
        () => {
          alert('Please enable location access');
        }
      );
    } else {
      alert('Geolocation not supported');
    }
  };

  return (
    <div>
      <div className="card">
        <h1 style={{ marginBottom: '20px' }}>🔍 Find Emergency Resources</h1>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <select 
            value={resourceType} 
            onChange={(e) => setResourceType(e.target.value)}
            style={{ padding: '12px', fontSize: '16px', flex: 1, minWidth: '200px', borderRadius: '5px', border: '1px solid #ddd' }}
          >
            <option value="hospital">🏥 Hospitals</option>
            <option value="blood">🩸 Blood Banks</option>
            <option value="oxygen">💨 Oxygen Suppliers</option>
            <option value="ambulance">🚑 Ambulance</option>
          </select>
          
          <button onClick={getLocation} className="btn btn-primary">
            📍 My Location
          </button>
          
          <button onClick={handleSearch} className="btn btn-success">
            {searching ? 'Searching...' : 'Search'}
          </button>
        </div>

        {searching && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <div className="loader" style={{ border: '3px solid #f3f3f3', borderTop: '3px solid #dc3545', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
            <p style={{ marginTop: '10px' }}>Finding nearest resources...</p>
          </div>
        )}

        {!searching && results.length > 0 && (
          <div>
            <h3 style={{ marginBottom: '15px' }}>Found {results.length} resources near you</h3>
            <div className="grid">
              {results.map(resource => (
                <div key={resource.id} className="card">
                  {resource.rating >= 4.5 && (
                    <span style={{ backgroundColor: '#ffd700', padding: '3px 8px', borderRadius: '3px', fontSize: '12px', display: 'inline-block', marginBottom: '10px' }}>
                      ⭐ Recommended
                    </span>
                  )}
                  <h3 style={{ marginBottom: '10px' }}>{resource.name}</h3>
                  <p>📍 {resource.address}</p>
                  <p>📞 {resource.phone}</p>
                  <p>📏 Distance: {resource.distance}</p>
                  <p style={{ color: '#28a745' }}>🟢 {resource.available}</p>
                  <a href={`tel:${resource.phone}`} className="btn btn-success" style={{ display: 'inline-block', marginTop: '10px' }}>
                    Call Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {!searching && results.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h2>🔍 Search for resources</h2>
            <p>Select resource type and click Search to find nearby help</p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>⚠️ Emergency Tips</h3>
        <ul style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li>Always call before visiting to confirm availability</li>
          <li>Keep emergency numbers saved in your phone</li>
          <li>Share your location with family members</li>
          <li>Carry your ID and medical records</li>
        </ul>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default FindResources;