import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [stats, setStats] = useState({
    alerts: 3,
    contacts: 5,
    resources: 12
  });

  // Mock recent activity
  const recentActivity = [
    { id: 1, type: 'sos', message: 'SOS Alert sent', time: 'Today, 10:30 AM' },
    { id: 2, type: 'resource', message: 'Found City Hospital', time: 'Yesterday, 5:20 PM' },
    { id: 3, type: 'contact', message: 'Added emergency contact', time: '2 days ago' }
  ];

  return (
    <div>
      <div className="card">
        <h1>Welcome, Guest User! 👋</h1>
        <p>Here's your emergency preparedness summary</p>
      </div>

      {/* Stats */}
      <div className="grid">
        <div className="card stat-card">
          <div className="stat-number" style={{ color: '#dc3545' }}>{stats.alerts}</div>
          <div className="stat-label">Emergency Alerts</div>
        </div>
        <div className="card stat-card">
          <div className="stat-number" style={{ color: '#28a745' }}>{stats.contacts}</div>
          <div className="stat-label">Saved Contacts</div>
        </div>
        <div className="card stat-card">
          <div className="stat-number" style={{ color: '#007bff' }}>{stats.resources}</div>
          <div className="stat-label">Nearby Resources</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Recent Activity</h2>
        {recentActivity.map(activity => (
          <div key={activity.id} style={{ 
            padding: '12px 0', 
            borderBottom: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              {activity.type === 'sos' && '🆘 '}
              {activity.type === 'resource' && '🏥 '}
              {activity.type === 'contact' && '📞 '}
              {activity.message}
            </div>
            <div style={{ color: '#666', fontSize: '14px' }}>{activity.time}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid">
        <Link to="/sos" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', backgroundColor: '#dc3545', color: 'white', cursor: 'pointer' }}>
            <h2 style={{ fontSize: '32px' }}>🆘</h2>
            <h3>Send SOS</h3>
          </div>
        </Link>
        <Link to="/find-resources" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' }}>
            <h2 style={{ fontSize: '32px' }}>🔍</h2>
            <h3>Find Help</h3>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;