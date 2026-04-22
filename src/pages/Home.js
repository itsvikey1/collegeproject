import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const emergencyNumbers = [
    { name: 'Police', number: '100' },
    { name: 'Ambulance', number: '108' },
    { name: 'Fire', number: '101' },
    { name: 'Women Helpline', number: '181' },
    { name: 'Child Helpline', number: '1098' },
    { name: 'Disaster Management', number: '1070' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <h1>🚨 Sahayata</h1>
        <p>Emergency Resource Locator - Get Help When You Need It Most</p>
        <Link to="/sos">
          <button className="btn btn-danger pulse" style={{ fontSize: '20px', padding: '12px 30px' }}>
            🆘 SOS EMERGENCY
          </button>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid">
        <Link to="/find-resources" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', cursor: 'pointer', height: '100%' }}>
            <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>🏥</h2>
            <h3>Find Resources</h3>
            <p>Find nearby hospitals, blood banks, and oxygen suppliers</p>
          </div>
        </Link>

        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', cursor: 'pointer', height: '100%' }}>
            <h2 style={{ fontSize: '48px', marginBottom: '10px' }}>📊</h2>
            <h3>Dashboard</h3>
            <p>View your alerts and emergency contacts</p>
          </div>
        </Link>
      </div>

      {/* Emergency Numbers */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>📞 Emergency Numbers</h2>
        <div className="grid">
          {emergencyNumbers.map((item, index) => (
            <div key={index} className="emergency-number">
              <h3>{item.name}</h3>
              <a href={`tel:${item.number}`}>{item.number}</a>
            </div>
          ))}
        </div>
      </div>

      {/* Safety Tips */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>⚠️ Safety Tips</h2>
        <div className="grid">
          <div>
            <h3>📍 Share Location</h3>
            <p>Always share your live location with family during emergencies</p>
          </div>
          <div>
            <h3>📱 Keep Phone Charged</h3>
            <p>Ensure your phone is always charged with emergency contacts saved</p>
          </div>
          <div>
            <h3>🏃 Know Exits</h3>
            <p>Always know emergency exits in buildings and public places</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;