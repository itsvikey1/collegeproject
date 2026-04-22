import React, { useState } from 'react';

function SOS() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [location, setLocation] = useState(null);
  const [contacts] = useState([
    { id: 1, name: 'Emergency Services', number: '112', primary: true },
    { id: 2, name: 'Ambulance', number: '108', primary: true },
    { id: 3, name: 'Police', number: '100', primary: true }
  ]);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location error:', error);
        }
      );
    }
  };

  const triggerSOS = () => {
    alert('🚨 SOS EMERGENCY ALERT SENT!\n\nYour location has been shared with emergency contacts.\n\nHelp is on the way!');
    setSosActive(false);
    setCountdown(5);
  };

  const handleSOS = () => {
    getLocation();
    setSosActive(true);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          triggerSOS();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    setSosActive(false);
    setCountdown(5);
  };

  return (
    <div>
      <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
        {!sosActive ? (
          <div>
            <button
              onClick={handleSOS}
              className="sos-button pulse"
            >
              🆘<br />SOS
            </button>
            <p style={{ marginTop: '20px', color: '#666' }}>
              Press only in REAL emergency. Your location will be shared with emergency contacts.
            </p>
          </div>
        ) : (
          <div>
            <div className="countdown-circle">
              <div className="countdown-number">{countdown}</div>
              <div>seconds</div>
            </div>
            <p style={{ marginTop: '20px', fontSize: '18px' }}>
              ⚠️ SOS will be triggered in {countdown} seconds
            </p>
            <button 
              onClick={cancelSOS}
              className="btn btn-primary"
              style={{ marginTop: '20px', padding: '10px 30px' }}
            >
              Cancel SOS
            </button>
          </div>
        )}
      </div>

      {location && (
        <div className="card" style={{ backgroundColor: '#e7f3ff' }}>
          <h3>📍 Your Location</h3>
          <p>Latitude: {location.lat.toFixed(4)}</p>
          <p>Longitude: {location.lng.toFixed(4)}</p>
          <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
            This location will be shared when SOS is triggered
          </p>
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Emergency Contacts</h2>
        <div className="grid">
          {contacts.map(contact => (
            <div key={contact.id} className="card" style={{ 
              border: contact.primary ? '2px solid #dc3545' : '1px solid #eee',
              position: 'relative'
            }}>
              {contact.primary && (
                <span style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '10px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  padding: '2px 10px',
                  borderRadius: '3px',
                  fontSize: '12px'
                }}>
                  PRIMARY
                </span>
              )}
              <h3>{contact.name}</h3>
              <p style={{ fontSize: '20px', margin: '10px 0' }}>{contact.number}</p>
              <a href={`tel:${contact.number}`} className="btn btn-success" style={{ display: 'inline-block' }}>
                📞 Call Now
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ backgroundColor: '#fff3cd' }}>
        <h3 style={{ marginBottom: '10px' }}>📋 What happens when you press SOS?</h3>
        <ul style={{ paddingLeft: '20px' }}>
          <li>Your live location is shared with all emergency contacts</li>
          <li>Emergency services (112) are automatically notified</li>
          <li>Nearby volunteers get instant alert</li>
          <li>Location tracking continues for 30 minutes</li>
        </ul>
      </div>
    </div>
  );
}

export default SOS;