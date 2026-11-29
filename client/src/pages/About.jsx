import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="py-5">
      <div className="container">
        {/* Header Breadcrumb */}
        <div className="text-center max-w-700 mx-auto mb-5">
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 fw-bold mb-2">
            About TravelGo
          </span>
          <h1 className="fw-extrabold text-dark display-5">Redefining How You Travel</h1>
          <p className="lead text-muted">
            Plan, browse and book your trips in one place. Engineered for simplicity, reliability, and effortless worldwide travel.
          </p>
        </div>

        {/* Company Mission & Core Values Banner */}
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden mb-5 bg-white">
          <div className="row g-0 align-items-center">
            <div className="col-md-5 text-center bg-light p-4">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80"
                alt="TravelGo Mission"
                className="img-fluid rounded-4 shadow"
                style={{ maxHeight: '360px', objectFit: 'cover', width: '100%' }}
              />
            </div>
            <div className="col-md-7 p-4 p-lg-5">
              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="badge bg-primary text-white rounded-pill px-3 py-1">
                  Our Mission
                </span>
                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1">
                  Global Reach
                </span>
              </div>
              <h2 className="fw-bold text-dark mb-2">Making Travel Effortless for Everyone</h2>
              <p className="text-muted mb-4">
                TravelGo was built with a singular vision: to eliminate the friction, scattered bookings, and hidden fees of trip planning. We combine curated international journeys, guaranteed departure dates, real-time boarding pass generation, and dedicated concierge assistance under one sleek, responsive platform.
              </p>

              <div className="row g-3 border-top pt-3">
                <div className="col-4">
                  <h4 className="fw-bold text-primary mb-0">10k+</h4>
                  <small className="text-muted">Travelers Served</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold text-primary mb-0">99.8%</h4>
                  <small className="text-muted">Trip Satisfaction</small>
                </div>
                <div className="col-4">
                  <h4 className="fw-bold text-primary mb-0">24/7</h4>
                  <small className="text-muted">Concierge Desk</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Goal & Problem Statement */}
        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 p-lg-4 bg-white">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-primary text-white rounded-3 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <i className="bi bi-bullseye fs-4"></i>
                </div>
                <h4 className="fw-bold text-dark mb-0">Our Core Goal</h4>
              </div>
              <p className="text-muted mb-3">
                Build a modern, intuitive platform that makes searching, reserving, and managing travel simple for every adventurer:
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary small">
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <span><strong>Browse travel options quickly:</strong> Intuitive catalog with categories, transparent pricing, and day-by-day itineraries.</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <span><strong>Manage reservations in one place:</strong> Unified account dashboard with verified boarding tickets, PNR references, and status tracking.</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-success"></i>
                  <span><strong>Personalized Assistance:</strong> Tailored itinerary ideas from Aria and operational booking support from Marcus.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 p-lg-4 bg-white">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-danger text-white rounded-3 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                  <i className="bi bi-exclamation-triangle fs-4"></i>
                </div>
                <h4 className="fw-bold text-dark mb-0">The Problems We Solve</h4>
              </div>
              <p className="text-muted mb-3">
                Traditional trip planning is scattered, time-consuming, and stressful:
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 text-secondary small">
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-x-circle-fill text-danger"></i>
                  <span><strong>Scattered tools:</strong> Travelers jump across multiple disconnected websites to compare flights, hotels, and tours.</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-x-circle-fill text-danger"></i>
                  <span><strong>Lost time:</strong> Manually tracking booking confirmation numbers, receipts, and vouchers creates unnecessary chaos.</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-x-circle-fill text-danger"></i>
                  <span><strong>No quick answers:</strong> Essential policy questions about luggage, visas, and cancellations often go unanswered.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Proposed Solution & Technologies Used */}
        <div className="card border-0 shadow-sm rounded-4 p-4 p-lg-5 mb-5 bg-light">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 mb-2 fw-semibold">
                The Solution
              </span>
              <h3 className="fw-bold text-dark mb-3">The TravelGo Unified Ecosystem</h3>
              <p className="text-muted mb-4">
                A single integrated platform where users browse trips, book them securely, and manage their journey end-to-end:
              </p>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-start gap-3">
                  <span className="badge bg-primary rounded-circle p-2 mt-1"><i className="bi bi-check2"></i></span>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Browse Travel Freely</h6>
                    <small className="text-muted">High-definition packages, transparent pricing, filterable categories, and full day-by-day itineraries.</small>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <span className="badge bg-primary rounded-circle p-2 mt-1"><i className="bi bi-check2"></i></span>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Personal Account Dashboard</h6>
                    <small className="text-muted">Manage active trips, loyalty points, verified boarding passes with QR codes, and profile preferences.</small>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-3">
                  <span className="badge bg-primary rounded-circle p-2 mt-1"><i className="bi bi-check2"></i></span>
                  <div>
                    <h6 className="fw-bold text-dark mb-1">Travel Concierge (Flight & Support Assistants)</h6>
                    <small className="text-muted">Flight Assistant for dream itineraries & flight packages; Support Assistant for booking assistance, refund policies & tickets.</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="bg-white p-4 rounded-4 shadow-sm">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-cpu-fill text-primary me-2"></i> Technology Stack
                </h5>
                <div className="row g-3">
                  <div className="col-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <strong className="d-block text-primary">React.js</strong>
                      <small className="text-muted">Responsive front-end library</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <strong className="d-block text-primary">Bootstrap 5.3</strong>
                      <small className="text-muted">Mobile-first responsive styling</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <strong className="d-block text-primary">Node.js & Express</strong>
                      <small className="text-muted">High-performance REST API</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-3 rounded-3 border bg-light">
                      <strong className="d-block text-primary">Vite Build Tool</strong>
                      <small className="text-muted">Optimized lightning-fast assets</small>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-3 bg-primary bg-opacity-10 text-primary small">
                  <i className="bi bi-shield-check me-1"></i> Production-ready architecture with secure checkout, automated ticketing, and 24/7 dedicated concierge.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-4">
          <Link to="/browse" className="btn btn-primary btn-lg rounded-pill px-5 shadow-sm fw-bold">
            Start Exploring TravelGo Destinations <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
