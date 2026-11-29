import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-5 border-top border-secondary border-opacity-25">
      <div className="container">
        <div className="row g-4 mb-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="bg-primary text-white rounded-3 p-2 d-inline-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                <i className="bi bi-airplane-engines-fill"></i>
              </span>
              <h4 className="fw-bold mb-0 text-white">Travel<span className="text-primary">Go</span></h4>
            </div>
            <p className="text-secondary small pe-lg-4">
              Plan, browse and book your dream trips in one seamless place. Powered by cutting-edge web architecture, responsive Bootstrap design, and dual-agent AI assistance.
            </p>
            <div className="p-3 rounded-3 bg-secondary bg-opacity-10 border border-secondary border-opacity-25 mb-3">
              <div className="small text-secondary mb-1">Global Travel Authority:</div>
              <strong className="text-white d-block">TravelGo International</strong>
              <span className="badge bg-primary-subtle text-primary mt-1">24/7 Concierge & Verified Bookings</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="text-uppercase fw-bold text-white mb-3 tracking-wider">Explore</h6>
            <ul className="list-unstyled text-secondary small d-flex flex-column gap-2">
              <li><Link to="/" className="text-secondary text-decoration-none hover-light">Home</Link></li>
              <li><Link to="/browse" className="text-secondary text-decoration-none hover-light">Browse Travel</Link></li>
              <li><Link to="/about" className="text-secondary text-decoration-none hover-light">About Us</Link></li>
              <li><Link to="/browse?category=Beach" className="text-secondary text-decoration-none hover-light">Beach Packages</Link></li>
              <li><Link to="/browse?category=Romantic" className="text-secondary text-decoration-none hover-light">Romantic Getaways</Link></li>
            </ul>
          </div>

          {/* Account & Support */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="text-uppercase fw-bold text-white mb-3 tracking-wider">Account</h6>
            <ul className="list-unstyled text-secondary small d-flex flex-column gap-2">
              <li><Link to="/dashboard" className="text-secondary text-decoration-none hover-light">My Dashboard</Link></li>
              <li><Link to="/reservations" className="text-secondary text-decoration-none hover-light">My Reservations</Link></li>
              <li><Link to="/chatbot" className="text-secondary text-decoration-none hover-light">Chatbot Assistant</Link></li>
              <li><Link to="/profile" className="text-secondary text-decoration-none hover-light">Profile Settings</Link></li>
              <li><Link to="/login" className="text-secondary text-decoration-none hover-light">Member Login</Link></li>
            </ul>
          </div>

          {/* Newsletter & Promo */}
          <div className="col-lg-4 col-md-12">
            <h6 className="text-uppercase fw-bold text-white mb-3 tracking-wider">Special Member Perks</h6>
            <p className="text-secondary small">
              Subscribe to unlock secret destination deals and receive instant $50 booking voucher credit!
            </p>
            <div className="input-group mb-3">
              <input
                type="email"
                className="form-control bg-secondary bg-opacity-25 text-white border-secondary border-opacity-50"
                placeholder="Enter your email"
                aria-label="Your email"
              />
              <button className="btn btn-primary px-3" type="button">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 text-secondary small">
          <div>
            &copy; {new Date().getFullYear()} <strong>TravelGo</strong>. All rights reserved. Built for travelers worldwide.
          </div>
          <div className="d-flex gap-4">
            <span className="text-secondary">Privacy Policy</span>
            <span className="text-secondary">Terms of Service</span>
            <span className="text-secondary">Cookie Preferences</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

