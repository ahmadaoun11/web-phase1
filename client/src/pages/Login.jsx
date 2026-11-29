import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const returnUrl = location.state?.returnUrl || '/dashboard';
  const guestNotice = location.state?.guestNotice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      setFormError('Please enter both your email address and password.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate(returnUrl, { replace: true });
    } else {
      setFormError(result.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="py-5 bg-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-8">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-white">
              <div className="bg-primary text-white p-4 text-center">
                <div className="bg-white bg-opacity-25 rounded-circle p-3 d-inline-flex align-items-center justify-content-center mb-2" style={{ width: '56px', height: '56px' }}>
                  <i className="bi bi-person-fill fs-3 text-white"></i>
                </div>
                <h3 className="fw-bold mb-1">Welcome Back</h3>
                <p className="text-white-50 small mb-0">Sign in to your TravelGo account</p>
              </div>

              <div className="card-body p-4 p-md-5">
                {guestNotice && (
                  <div className="alert alert-warning border-0 small rounded-3 mb-4 d-flex align-items-center gap-2">
                    <i className="bi bi-exclamation-triangle-fill fs-5"></i>
                    <div>
                      <strong>Login Required:</strong> Please sign in to access your reservation or checkout.
                    </div>
                  </div>
                )}

                {formError && (
                  <div className="alert alert-danger border-0 small rounded-3 mb-4">
                    <i className="bi bi-x-circle me-1"></i> {formError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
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

                  <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <label className="form-label small fw-bold text-muted mb-0">Password</label>
                    </div>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0">
                        <i className="bi bi-lock text-muted"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control bg-light border-0"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill w-100 fw-bold shadow-sm mb-3 py-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Signing In...' : 'Sign In'}
                  </button>
                </form>

                <div className="text-center mt-4 pt-2 border-top">
                  <span className="text-muted small">Don't have an account yet? </span>
                  <Link to="/signup" className="text-primary fw-semibold small text-decoration-none">
                    Create Account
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

