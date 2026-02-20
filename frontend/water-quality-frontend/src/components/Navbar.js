import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMap, FiUsers, FiPlusCircle, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { MdWaterDrop } from 'react-icons/md';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const user = { name: "admin", email: "admin@123" };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo and Brand Section */}
        <div className="navbar-brand">
          <div className="brand-logo">
            <MdWaterDrop className="water-icon" />
          </div>
          <div className="brand-text">
            <h1 className="brand-title">Water Quality Monitor</h1>
            <span className="brand-subtitle">Water Quality Monitor</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link to="/map" className={`nav-link ${isActive('/map') ? 'active' : ''}`}>
            <FiMap className="nav-icon" />
            <span>Map View</span>
          </Link>
          
          <Link to="/reports" className={`nav-link ${isActive('/reports') ? 'active' : ''}`}>
            <FiUsers className="nav-icon" />
            <span>NGO Reports</span>
          </Link>
          
          <Link to="/report" className={`nav-link create-report ${isActive('/report') ? 'active' : ''}`}>
            <FiPlusCircle className="nav-icon" />
            <span>Create Report</span>
          </Link>
        </div>

        {/* Right Side - User & Actions */}
        <div className="navbar-right" >
          {/* Alert Button */}
          <Link to="/alerts" className={`nav-link create-report ${isActive('/alerts') ? 'active' : ''}`}>
          
          <button className="alert-button">
            <FiBell className="alert-icon" />
            <span className="alert-badge">3</span>
          </button>
          </Link>

          {/* User Profile */}
          <div className="user-profile">
            <div className="user-avatar">
              <FiUser />
            </div>
            <div className="user-dropdown">
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-email">{user.email}</span>
              </div>
              <button className="logout-button">
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;