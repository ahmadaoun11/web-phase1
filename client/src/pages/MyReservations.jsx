import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MyReservations() {
  const { token } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'Confirmed', 'Cancelled'
  const [cancelModalItem, setCancelModalItem] = useState(null);
  const [cancelMessage, setCancelMessage] = useState('');

  const fetchReservations = () => {
    setLoading(true);
    fetch('/api/reservations', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setReservations(data.reservations);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReservations();
  }, [token]);

  const handleConfirmCancel = async () => {
    if (!cancelModalItem) return;

    try {
      const res = await fetch(`/api/reservations/${cancelModalItem.id}/cancel`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setCancelMessage('Reservation cancelled successfully. A full refund has been initiated.');
        setCancelModalItem(null);
        fetchReservations();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = activeTab === 'all'
    ? reservations
    : reservations.filter(r => r.status === activeTab);

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h1 className="fw-extrabold text-dark mb-1">My Reservations & Tickets</h1>
            <p className="text-muted small mb-0">View all your confirmed packages, download boarding passes, or manage cancellations</p>
          </div>
          <Link to="/browse" className="btn btn-primary rounded-pill px-4 shadow-sm fw-semibold">
            <i className="bi bi-plus-circle me-1"></i> Book Another Trip
          </Link>
        </div>

        {cancelMessage && (
          <div className="alert alert-success alert-dismissible fade show border-0 rounded-4 shadow-sm mb-4">
            <i className="bi bi-check-circle-fill me-2"></i> {cancelMessage}
            <button type="button" className="btn-close" onClick={() => setCancelMessage('')}></button>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="d-flex gap-2 mb-4">
          <button
            className={`btn btn-sm rounded-pill px-4 ${activeTab === 'all' ? 'btn-primary' : 'btn-white bg-white text-secondary border'}`}
            onClick={() => setActiveTab('all')}
          >
            All Bookings ({reservations.length})
          </button>
          <button
            className={`btn btn-sm rounded-pill px-4 ${activeTab === 'Confirmed' ? 'btn-primary' : 'btn-white bg-white text-secondary border'}`}
            onClick={() => setActiveTab('Confirmed')}
          >
            Confirmed ({reservations.filter(r => r.status === 'Confirmed').length})
          </button>
          <button
            className={`btn btn-sm rounded-pill px-4 ${activeTab === 'Cancelled' ? 'btn-primary' : 'btn-white bg-white text-secondary border'}`}
            onClick={() => setActiveTab('Cancelled')}
          >
            Cancelled ({reservations.filter(r => r.status === 'Cancelled').length})
          </button>
        </div>

        {/* List of reservations */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
            <div className="display-4 text-muted mb-3"><i className="bi bi-ticket-perforated"></i></div>
            <h4 className="fw-bold text-dark">No reservations found in this view</h4>
            <p className="text-muted mb-4">Explore our handpicked travel packages and book your next vacation!</p>
            <div>
              <Link to="/browse" className="btn btn-primary rounded-pill px-4">
                Explore Destinations
              </Link>
            </div>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {filtered.map((res) => (
              <div key={res.id} className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <div className="card-body p-4">
                  <div className="row g-4 align-items-center">
                    <div className="col-md-3">
                      <img
                        src={res.destinationImage}
                        alt={res.destinationTitle}
                        className="rounded-3 img-fluid w-100"
                        style={{ height: '140px', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className={`badge rounded-pill ${
                          res.status === 'Confirmed' ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-danger-subtle text-danger'
                        }`}>
                          <i className={`bi ${res.status === 'Confirmed' ? 'bi-patch-check-fill' : 'bi-x-circle-fill'} me-1`}></i>
                          {res.status}
                        </span>
                        <span className="badge bg-light text-primary border fw-mono">Ticket: {res.ticketNumber}</span>
                        <span className="badge bg-light text-secondary border fw-mono">PNR: {res.pnr}</span>
                      </div>

                      <h4 className="fw-bold text-dark mb-1">{res.destinationTitle}</h4>
                      <p className="text-muted small mb-2">
                        <i className="bi bi-geo-alt-fill text-danger me-1"></i> {res.destinationCity}
                      </p>

                      <div className="d-flex flex-wrap gap-3 small text-secondary">
                        <span><i className="bi bi-calendar3 me-1"></i> {res.travelDate} to {res.returnDate}</span>
                        <span><i className="bi bi-people me-1"></i> {res.travelersCount} Traveler{res.travelersCount > 1 ? 's' : ''}</span>
                        <span><i className="bi bi-building me-1"></i> {res.roomTier}</span>
                      </div>
                    </div>

                    <div className="col-md-3 text-md-end border-start-md ps-md-4">
                      <small className="text-muted d-block">Total Paid</small>
                      <h3 className="fw-bold text-primary mb-2">${res.totalAmount}</h3>
                      <div className="d-flex flex-column gap-2">
                        <Link to={`/ticket/${res.id}`} className="btn btn-outline-primary btn-sm rounded-pill fw-semibold">
                          <i className="bi bi-ticket-detailed me-1"></i> View / Print Ticket
                        </Link>
                        {res.status === 'Confirmed' ? (
                          <button
                            className="btn btn-outline-danger btn-sm rounded-pill"
                            onClick={() => setCancelModalItem(res)}
                          >
                            Cancel Booking
                          </button>
                        ) : (
                          <Link to="/browse" className="btn btn-light btn-sm rounded-pill border">
                            Book Again
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cancellation Confirmation Modal */}
        {cancelModalItem && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(4px)', zIndex: 1060 }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                <div className="modal-header bg-danger text-white p-3 border-0">
                  <h5 className="modal-title fw-bold">Cancel Reservation</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setCancelModalItem(null)}></button>
                </div>
                <div className="modal-body p-4 text-center">
                  <div className="mb-3 text-danger display-4">
                    <i className="bi bi-exclamation-octagon"></i>
                  </div>
                  <h5 className="fw-bold mb-2">Are you sure you want to cancel?</h5>
                  <p className="text-muted small mb-3">
                    You are cancelling <strong>{cancelModalItem.destinationTitle}</strong> (Ticket #{cancelModalItem.ticketNumber}).
                  </p>
                  <div className="alert alert-info small text-start border-0 rounded-3 mb-4">
                    <i className="bi bi-info-circle-fill me-1"></i> Under TravelGo policy, cancellations more than 48 hours in advance receive a <strong>100% full refund</strong> of <strong>${cancelModalItem.totalAmount}</strong>.
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-secondary rounded-pill flex-fill"
                      onClick={() => setCancelModalItem(null)}
                    >
                      Keep Booking
                    </button>
                    <button
                      className="btn btn-danger rounded-pill flex-fill fw-bold shadow-sm"
                      onClick={handleConfirmCancel}
                    >
                      Yes, Cancel & Refund
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

