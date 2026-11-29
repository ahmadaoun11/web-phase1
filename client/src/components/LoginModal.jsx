import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function LoginModal() {
  const { guestModalOpen, closeGuestPrompt, pendingRedirectUrl } = useBooking();
  const { loginAsDemo } = useAuth();
  const navigate = useNavigate();

  if (!guestModalOpen) return null;

  const handleGoToLogin = () => {
    closeGuestPrompt();
    navigate('/login', { state: { returnUrl: pendingRedirectUrl || '/reservation' } });
  };

  const handleGoToSignup = () => {
    closeGuestPrompt();
    navigate('/signup', { state: { returnUrl: pendingRedirectUrl || '/reservation' } });
  };

  const handleQuickDemo = async () => {
    const res = await loginAsDemo();
    if (res.success) {
      closeGuestPrompt();
      navigate(pendingRedirectUrl || '/reservation');
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(5px)', zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          {/* Header */}
          <div className="modal-header bg-gradient bg-primary text-white p-4 border-0">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-white bg-opacity-25 rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-lock-fill fs-4"></i>
              </div>
              <div>
                <h5 className="modal-title fw-bold mb-0">Login Required</h5>
                <small className="text-white-50">Secure Reservation Access</small>
              </div>
            </div>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={closeGuestPrompt}
            ></button>
          </div>

          {/* Body */}
          <div className="modal-body p-4 text-center">
            <div className="mb-3">
              <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-3 py-2 rounded-pill fs-6 fw-semibold">
                <i className="bi bi-person-exclamation me-1"></i> Guest Traveler Notice
              </span>
            </div>
            <h5 className="fw-bold text-dark mb-2">Sign in to Reserve Your Trip</h5>
            <p className="text-muted small mb-4">
              You are currently browsing as a guest. To reserve packages, issue boarding tickets, and access your personal dashboard, please sign in to your account.
            </p>

            <div className="d-grid gap-2 mb-3">
              <button
                className="btn btn-primary btn-lg rounded-pill fw-semibold shadow-sm"
                onClick={handleGoToLogin}
              >
                <i className="bi bi-box-arrow-in-right me-2"></i> Log In to Account
              </button>
              <button
                className="btn btn-outline-primary rounded-pill fw-semibold"
                onClick={handleGoToSignup}
              >
                <i className="bi bi-person-plus me-2"></i> Create Free Account
              </button>
            </div>

            <div className="border-top pt-3 mt-3">
              <button
                className="btn btn-light border text-dark w-100 rounded-pill py-2 small fw-semibold d-flex align-items-center justify-content-center gap-2"
                onClick={handleQuickDemo}
              >
                <i className="bi bi-lightning-charge-fill text-warning"></i>
                <span>Instant Demo Login</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

