import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({
    totalBookings: 0,
    activeBookings: 0,
    totalSpent: 0,
    loyaltyPoints: 0
  });
  const [recentReservations, setRecentReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/stats', { headers: { 'Authorization': `Bearer ${token}` } }).then(r => r.json()),
      fetch('/api/reservations', { headers: { 'Authorization': `Bearer ${token}` } }).then(r => r.json())
    ])
      .then(([statsData, resData]) => {
        if (statsData.success) setStats(statsData.stats);
        if (resData.success) setRecentReservations(resData.reservations);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [token]);

  const upcomingBooking = recentReservations.find(r => r.status === 'Confirmed');

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Welcome Hero Banner */}
        <div className="card border-0 rounded-4 shadow-sm mb-4 text-white overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #0d6efd 100%)' }}>
          <div className="card-body p-4 p-md-5">
            <div className="row align-items-center g-3">
              <div className="col-md-8">
                <span className="badge bg-white bg-opacity-20 text-black rounded-pill px-3 py-1 mb-2">
                  <i className="bi bi-shield-check me-1"></i> Verified TravelGo Member
                </span>
                <h2 className="fw-extrabold text-white mb-2">Welcome Back, {user?.name || 'Explorer'}! 👋</h2>
                <p className="text-white-50 mb-0">
                  Manage your trips, view your boarding passes, and enjoy your member rewards from your personal dashboard.
                </p>
              </div>
              <div className="col-md-4 text-md-end">
                <Link to="/browse" className="btn btn-warning fw-bold rounded-pill px-4 py-2 shadow-sm">
                  <i className="bi bi-plus-circle me-1"></i> Book New Trip
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <small className="text-muted fw-semibold d-block">Total Bookings</small>
                  <h3 className="fw-bold text-dark mb-0">{stats.totalBookings}</h3>
                </div>
                <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3">
                  <i className="bi bi-calendar2-check-fill fs-4"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <small className="text-muted fw-semibold d-block">Active Trips</small>
                  <h3 className="fw-bold text-success mb-0">{stats.activeBookings}</h3>
                </div>
                <div className="bg-success bg-opacity-10 text-success rounded-3 p-3">
                  <i className="bi bi-airplane-fill fs-4"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <small className="text-muted fw-semibold d-block">Loyalty Points</small>
                  <h3 className="fw-bold text-warning mb-0">{stats.loyaltyPoints}</h3>
                </div>
                <div className="bg-warning bg-opacity-10 text-warning rounded-3 p-3">
                  <i className="bi bi-award-fill fs-4"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <small className="text-muted fw-semibold d-block">Total Invested</small>
                  <h3 className="fw-bold text-info mb-0">${stats.totalSpent}</h3>
                </div>
                <div className="bg-info bg-opacity-10 text-info rounded-3 p-3">
                  <i className="bi bi-cash-stack fs-4"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Trip Alert Card */}
        {upcomingBooking && (
          <div className="card border-0 shadow-sm rounded-4 mb-4 bg-white overflow-hidden border-start border-primary border-5">
            <div className="card-body p-4">
              <div className="row g-4 align-items-center">
                <div className="col-md-2 text-center">
                  <img
                    src={upcomingBooking.destinationImage}
                    alt={upcomingBooking.destinationTitle}
                    className="rounded-3 img-fluid"
                    style={{ height: '90px', width: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="col-md-7">
                  <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 mb-1">
                    Next Upcoming Journey
                  </span>
                  <h4 className="fw-bold text-dark mb-1">{upcomingBooking.destinationTitle}</h4>
                  <div className="d-flex flex-wrap gap-3 text-muted small">
                    <span><i className="bi bi-calendar-event me-1"></i> Departs: <strong>{upcomingBooking.travelDate}</strong></span>
                    <span><i className="bi bi-qr-code-scan me-1"></i> PNR: <strong>{upcomingBooking.pnr}</strong></span>
                    <span><i className="bi bi-ticket-perforated me-1"></i> Ticket: <strong>{upcomingBooking.ticketNumber}</strong></span>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <Link to={`/ticket/${upcomingBooking.id}`} className="btn btn-primary rounded-pill px-4 shadow-sm w-100 w-md-auto">
                    <i className="bi bi-ticket-detailed me-1"></i> View Ticket
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Navigation Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-3 col-6">
            <Link to="/browse" className="card border-0 shadow-sm rounded-4 p-3 bg-white text-decoration-none hover-shadow text-center">
              <div className="bg-primary bg-opacity-10 text-primary rounded-circle mx-auto mb-2 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-compass fs-4"></i>
              </div>
              <strong className="text-dark small d-block">Browse Packages</strong>
              <small className="text-muted">Explore 8+ countries</small>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link to="/reservations" className="card border-0 shadow-sm rounded-4 p-3 bg-white text-decoration-none hover-shadow text-center">
              <div className="bg-success bg-opacity-10 text-success rounded-circle mx-auto mb-2 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-ticket-perforated fs-4"></i>
              </div>
              <strong className="text-dark small d-block">My Reservations</strong>
              <small className="text-muted">Download & print vouchers</small>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link to="/chatbot" className="card border-0 shadow-sm rounded-4 p-3 bg-white text-decoration-none hover-shadow text-center">
              <div className="bg-warning bg-opacity-10 text-warning rounded-circle mx-auto mb-2 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-chat-dots-fill fs-4"></i>
              </div>
              <strong className="text-dark small d-block">Travel Concierge</strong>
              <small className="text-muted">Flight & Support online</small>
            </Link>
          </div>

          <div className="col-md-3 col-6">
            <Link to="/profile" className="card border-0 shadow-sm rounded-4 p-3 bg-white text-decoration-none hover-shadow text-center">
              <div className="bg-info bg-opacity-10 text-info rounded-circle mx-auto mb-2 p-3 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-person-gear fs-4"></i>
              </div>
              <strong className="text-dark small d-block">Profile & Settings</strong>
              <small className="text-muted">Personal details & passport</small>
            </Link>
          </div>
        </div>

        {/* Recent Reservations Table */}
        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h5 className="fw-bold text-dark mb-0">Recent Reservations</h5>
            <Link to="/reservations" className="btn btn-outline-primary btn-sm rounded-pill px-3">
              View All ({recentReservations.length})
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : recentReservations.length === 0 ? (
            <div className="text-center py-4 text-muted">
              <p>No reservations placed yet.</p>
              <Link to="/browse" className="btn btn-primary rounded-pill px-3 btn-sm">
                Book Your First Trip
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light small text-uppercase text-muted">
                  <tr>
                    <th>Destination</th>
                    <th>Dates</th>
                    <th>Ticket / PNR</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReservations.slice(0, 5).map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={r.destinationImage}
                            alt={r.destinationTitle}
                            className="rounded-2"
                            style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                          />
                          <div>
                            <strong className="d-block text-dark small">{r.destinationTitle}</strong>
                            <small className="text-muted">{r.destinationCity}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="small text-dark d-block">{r.travelDate}</span>
                        <small className="text-muted">to {r.returnDate}</small>
                      </td>
                      <td>
                        <span className="badge bg-light text-primary border fw-mono">{r.ticketNumber}</span>
                        <small className="d-block text-muted">{r.pnr}</small>
                      </td>
                      <td>
                        <strong className="text-dark">${r.totalAmount}</strong>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${
                          r.status === 'Confirmed' ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-danger-subtle text-danger'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="text-end">
                        <Link to={`/ticket/${r.id}`} className="btn btn-outline-primary btn-sm rounded-pill px-3">
                          Ticket
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

