import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import FindResources from './pages/FindResources';
import SOS from './pages/SOS';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/find-resources" element={<FindResources />} />
            <Route path="/sos" element={<SOS />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

// Navbar Component
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">🚨 Sahayata</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/find-resources">Resources</Link>
          <Link to="/sos">SOS</Link>
        </div>
      </div>
    </nav>
  );
}

export default App;