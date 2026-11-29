import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);
  const closeNav = () => setIsNavCollapsed(true);

  const handleLogout = () => {
    logout();
    navigate('/');
    closeNav();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top py-3 shadow-sm">
      <div className="container">
        {/* Brand Logo */}
        <Link
          className="navbar-brand d-flex align-items-center gap-2 brand-logo"
          to={isAuthenticated ? "/dashboard" : "/"}
          onClick={closeNav}
        >
          <span className="fw-bold tracking-tight text-dark">Travel<span className="text-primary">Go</span></span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0"
          type="button"
          aria-expanded={!isNavCollapsed}
          aria-label="Toggle navigation"
          onClick={handleNavCollapse}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="travelGoNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
            {/* 1. GUEST NAVBAR (Outside Account) */}
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/" onClick={closeNav}>
                    <i className="bi bi-house-door me-1"></i> Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/browse" onClick={closeNav}>
                    <i className="bi bi-compass me-1"></i> Browse Travel
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/about" onClick={closeNav}>
                    <i className="bi bi-info-circle me-1"></i> About
                  </NavLink>
                </li>
              </>
            ) : (
              /* 2. MEMBER NAVBAR (Inside Account - No Home or About pages) */
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/dashboard" onClick={closeNav}>
                    <i className="bi bi-grid-fill me-1"></i> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/browse" onClick={closeNav}>
                    <i className="bi bi-compass me-1"></i> Browse Travel
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/reservations" onClick={closeNav}>
                    <i className="bi bi-calendar-check me-1"></i> My Reservations
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link px-3 fw-medium ${isActive ? 'text-primary fw-bold active' : 'text-secondary'}`} to="/chatbot" onClick={closeNav}>
                    <i className="bi bi-chat-dots-fill me-1"></i> Chatbot Assistant
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {/* User Auth Buttons / Dropdown */}
          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            {isAuthenticated ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-primary rounded-pill px-3 py-2 d-flex align-items-center gap-2 dropdown-toggle"
                  type="button"
                  id="userMenuButton"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  onClick={(e) => {
                    const menu = document.getElementById('userDropdownMenu');
                    if (menu) menu.classList.toggle('show');
                  }}
                >
                  <span className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', fontSize: '0.85rem' }}>
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                  <span className="fw-semibold text-truncate" style={{ maxWidth: '120px' }}>{user?.name}</span>
                </button>
                <ul
                  id="userDropdownMenu"
                  className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 mt-2 p-2"
                  style={{ minWidth: '240px' }}
                >
                  <li className="px-3 py-2 border-bottom mb-2 bg-light rounded-3">
                    <small className="text-muted d-block">Signed in as</small>
                    <strong className="text-dark d-block text-truncate">{user?.email}</strong>
                    <div className="mt-1 d-flex align-items-center justify-content-between">
                      <span className="badge bg-warning text-dark rounded-pill">
                        <i className="bi bi-award-fill me-1"></i>{user?.loyaltyPoints || 480} pts
                      </span>
                      <small className="text-success fw-semibold"><i className="bi bi-check-circle me-1"></i>Active</small>
                    </div>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 rounded-2" to="/dashboard" onClick={closeNav}>
                      <i className="bi bi-speedometer2 me-2 text-primary"></i> Dashboard Overview
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 rounded-2" to="/reservations" onClick={closeNav}>
                      <i className="bi bi-ticket-perforated me-2 text-primary"></i> My Reservations & Tickets
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 rounded-2" to="/profile" onClick={closeNav}>
                      <i className="bi bi-person-gear me-2 text-primary"></i> Profile & Settings
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 rounded-2" to="/chatbot" onClick={closeNav}>
                      <i className="bi bi-chat-dots me-2 text-primary"></i> Chatbot Assistant
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider my-2" /></li>
                  <li>
                    <button className="dropdown-item py-2 rounded-2 text-danger" onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Log Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-outline-secondary rounded-pill px-4" onClick={closeNav}>
                  Log In
                </Link>
                <Link to="/signup" className="btn btn-primary rounded-pill px-4 shadow-sm" onClick={closeNav}>
                  Sign Up Free
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

