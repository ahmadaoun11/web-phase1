import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const returnUrl = location.state?.returnUrl || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!name || !email || !password) {
      setFormError('Please fill in your name, email, and password.');
      return;
    }

    if (password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsSubmitting(true);
    const result = await signup(name, email, password, phone);
    setIsSubmitting(false);

    if (result.success) {
      navigate(returnUrl, { replace: true });
    } else {
      setFormError(result.message || 'Signup failed. Please try again.');
    }
  };

  return (
    <div className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-8">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
              <div className="bg-primary text-white p-4 text-center">
                <div className="bg-white bg-opacity-25 rounded-circle p-3 d-inline-flex align-items-center justify-content-center mb-2" style={{ width: '56px', height: '56px' }}>
                  <i className="bi bi-person-plus-fill fs-3 text-white"></i>
                </div>
                <h3 className="fw-bold mb-1">Join TravelGo</h3>
                <p className="text-white-50 small mb-0">Create your account to unlock trips, reservations & tickets</p>
              </div>

              <div className="card-body p-4 p-md-5">
                {formError && (
                  <div className="alert alert-danger border-0 small rounded-3 mb-4">
                    <i className="bi bi-x-circle me-1"></i> {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-muted">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0">
                        <i className="bi bi-person text-muted"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control bg-light border-0"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-md-7">
                      <label className="form-label small fw-bold text-muted">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-envelope text-muted"></i>
                        </span>
                        <input
                          type="email"
                          className="form-control bg-light border-0"
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-5">
                      <label className="form-label small fw-bold text-muted">Phone (Optional)</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-telephone text-muted"></i>
                        </span>
                        <input
                          type="tel"
                          className="form-control bg-light border-0"
                          placeholder="+1 234 567 89"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row g-2 mb-4">
                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-muted">Password</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-lock text-muted"></i>
                        </span>
                        <input
                          type="password"
                          className="form-control bg-light border-0"
                          placeholder="At least 6 chars"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-muted">Confirm Password</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light border-0">
                          <i className="bi bi-shield-check text-muted"></i>
                        </span>
                        <input
                          type="password"
                          className="form-control bg-light border-0"
                          placeholder="Repeat password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-check mb-4">
                    <input className="form-check-input" type="checkbox" id="termsCheck" defaultChecked required />
                    <label className="form-check-label small text-muted" htmlFor="termsCheck">
                      I agree to the TravelGo <span className="text-primary">Terms of Service</span> & <span className="text-primary">Privacy Policy</span>.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill w-100 fw-bold shadow-sm mb-3 py-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Creating Account...' : 'Complete Registration'}
                  </button>
                </form>

                <div className="text-center mt-4 pt-2 border-top">
                  <span className="text-muted small">Already have an account? </span>
                  <Link to="/login" className="text-primary fw-semibold small text-decoration-none">
                    Log In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

