import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Ticket() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // If id is provided, fetch that reservation; otherwise fetch user's latest reservation
    if (id) {
      fetch(`/api/reservations/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setReservation(data.reservation);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      fetch(`/api/reservations`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.reservations.length > 0) {
            setReservation(data.reservations[0]);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id, token]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPNR = () => {
    if (reservation?.pnr) {
      navigator.clipboard.writeText(reservation.pnr);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading Ticket...</span>
        </div>
      </div>
    );
  }

  if (!reservation) {
    return (
      <div className="container py-5 text-center">
        <h3 className="fw-bold text-dark">No active ticket found</h3>
        <p className="text-muted">You do not have any confirmed tickets yet.</p>
        <Link to="/browse" className="btn btn-primary rounded-pill px-4">
          Browse Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container">
        {/* Top Control Bar (Hidden on print) */}
        <div className="no-print d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1">
                <i className="bi bi-patch-check-fill me-1"></i> Confirmed & Ticketed
              </span>
              <span className="text-muted small">Generated on TravelGo</span>
            </div>
            <h1 className="fw-extrabold text-dark mb-0">Official Travel Voucher & Boarding Ticket</h1>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary rounded-pill px-3 py-2 fw-semibold" onClick={handlePrint}>
              <i className="bi bi-printer-fill me-1"></i> Print Boarding Pass
            </button>
            <Link to="/reservations" className="btn btn-primary rounded-pill px-3 py-2 fw-semibold shadow-sm">
              <i className="bi bi-card-checklist me-1"></i> All Reservations
            </Link>
          </div>
        </div>

        {/* Printable Boarding Ticket */}
        <div className="ticket-wrapper printable-ticket mx-auto" style={{ maxWidth: '850px' }}>
          {/* Header */}
          <div className="ticket-header d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-white text-primary rounded-3 p-2 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-airplane-engines-fill fs-4"></i>
              </div>
              <div>
                <h4 className="fw-bold mb-0 text-white">Travel<span className="text-info">Go</span> E-TICKET</h4>
                <small className="text-white-50">Global Travel & Reservation Authority</small>
              </div>
            </div>

            <div className="text-md-end">
              <div className="text-white-50 small">Booking Reference (PNR)</div>
              <div className="d-flex align-items-center gap-2 justify-content-md-end">
                <span className="h4 fw-mono fw-bold text-warning mb-0">{reservation.pnr}</span>
                <button
                  className="btn btn-sm btn-link text-white p-0 no-print"
                  onClick={handleCopyPNR}
                  title="Copy PNR"
                >
                  <i className={`bi ${copied ? 'bi-check-lg text-success' : 'bi-clipboard'}`}></i>
                </button>
              </div>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-4 p-md-5">
            {/* Status & Destination Banner */}
            <div className="row g-4 align-items-center mb-4">
              <div className="col-md-3 text-center text-md-start">
                <img
                  src={reservation.destinationImage}
                  alt={reservation.destinationTitle}
                  className="rounded-4 img-fluid shadow-sm"
                  style={{ maxHeight: '120px', width: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="col-md-9">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="badge bg-primary rounded-pill">{reservation.category}</span>
                  <span className="badge bg-success rounded-pill">Status: {reservation.status}</span>
                </div>
                <h3 className="fw-bold text-dark mb-1">{reservation.destinationTitle}</h3>
                <p className="text-muted small mb-0">
                  <i className="bi bi-geo-alt-fill text-danger me-1"></i> {reservation.destinationCity}
                </p>
              </div>
            </div>

            <hr className="my-4" />

            {/* Passenger & Flight / Trip Metrics */}
            <div className="row g-4 mb-4">
              <div className="col-sm-6 col-md-3">
                <small className="text-muted text-uppercase fw-bold d-block" style={{ fontSize: '0.75rem' }}>Lead Passenger</small>
                <strong className="text-dark fs-6">{reservation.travelerName}</strong>
                <small className="text-muted d-block">{reservation.travelersCount} Traveler{reservation.travelersCount > 1 ? 's' : ''}</small>
              </div>

              <div className="col-sm-6 col-md-3">
                <small className="text-muted text-uppercase fw-bold d-block" style={{ fontSize: '0.75rem' }}>Departure Date</small>
                <strong className="text-dark fs-6">{reservation.travelDate}</strong>
                <small className="text-success d-block">Check-in: 09:00 AM</small>
              </div>

              <div className="col-sm-6 col-md-3">
                <small className="text-muted text-uppercase fw-bold d-block" style={{ fontSize: '0.75rem' }}>Return Date</small>
                <strong className="text-dark fs-6">{reservation.returnDate}</strong>
                <small className="text-muted d-block">Roundtrip package</small>
              </div>

              <div className="col-sm-6 col-md-3">
                <small className="text-muted text-uppercase fw-bold d-block" style={{ fontSize: '0.75rem' }}>Ticket Number</small>
                <strong className="text-primary fs-6 fw-mono">{reservation.ticketNumber}</strong>
                <small className="text-muted d-block">Verified E-Voucher</small>
              </div>
            </div>

            {/* Accommodation Tier & Inclusions */}
            <div className="row g-3 p-3 bg-light rounded-4 mb-4">
              <div className="col-md-6">
                <small className="text-muted d-block">Room / Suite Tier:</small>
                <strong className="text-dark">{reservation.roomTier}</strong>
              </div>
              <div className="col-md-6">
                <small className="text-muted d-block">Cabin / Comfort Class:</small>
                <strong className="text-dark">{reservation.cabinClass}</strong>
              </div>
              {reservation.addons && reservation.addons.length > 0 && (
                <div className="col-12 border-top pt-2 mt-2">
                  <small className="text-muted d-block">Confirmed Add-ons:</small>
                  <div className="d-flex flex-wrap gap-1 mt-1">
                    {reservation.addons.map((a, i) => (
                      <span key={i} className="badge bg-white text-dark border rounded-pill">
                        <i className="bi bi-check2 text-success me-1"></i> {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Payment & Verification footer */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 pt-3 border-top">
              <div>
                <small className="text-muted d-block">Total Amount Paid</small>
                <span className="h3 fw-bold text-success mb-0">${reservation.totalAmount} USD</span>
                <small className="text-muted d-block">Paid via {reservation.paymentMethod}</small>
              </div>

              {/* Barcode & QR Code simulation */}
              <div className="text-md-end">
                <div className="barcode-sim mb-1" style={{ maxWidth: '240px' }}></div>
                <small className="text-muted fw-mono" style={{ fontSize: '0.75rem' }}>
                  *{reservation.ticketNumber}-{reservation.pnr}*
                </small>
              </div>
            </div>
          </div>

          {/* Ticket Footer Notes */}
          <div className="bg-light p-3 text-center border-top small text-muted">
            Present this e-ticket or mobile QR code upon airport check-in and hotel desk. 24/7 Support: <strong>support@travelgo.com</strong>
          </div>
        </div>

        {/* Back navigation buttons (Hidden on print) */}
        <div className="no-print text-center mt-4">
          <Link to="/dashboard" className="btn btn-link text-decoration-none text-secondary me-3">
            <i className="bi bi-grid-fill me-1"></i> Back to Dashboard
          </Link>
          <Link to="/browse" className="btn btn-outline-primary rounded-pill px-4">
            <i className="bi bi-compass me-1"></i> Browse More Trips
          </Link>
        </div>
      </div>
    </div>
  );
}

