import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile, changePassword } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [nationality, setNationality] = useState(user?.nationality || 'Lebanese');
  const [passportNumber, setPassportNumber] = useState(user?.passportNumber || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [emergencyContact, setEmergencyContact] = useState(user?.emergencyContact || '');
  const [seat, setSeat] = useState(user?.preferences?.seat || 'Window');
  const [meal, setMeal] = useState(user?.preferences?.meal || 'Halal / Vegetarian');
  const [currency, setCurrency] = useState(user?.preferences?.currency || 'USD');

  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [isSaving, setIsSaving] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });
  const [isPwdChanging, setIsPwdChanging] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setProfileMsg({ type: '', text: '' });

    const res = await updateProfile({
      name,
      phone,
      nationality,
      passportNumber,
      bio,
      emergencyContact,
      preferences: { seat, meal, currency }
    });

    setIsSaving(false);
    if (res.success) {
      setProfileMsg({ type: 'success', text: 'Profile preferences updated successfully!' });
    } else {
      setProfileMsg({ type: 'danger', text: res.message || 'Failed to update profile' });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdMsg({ type: '', text: '' });

    if (newPassword.length < 6) {
      setPwdMsg({ type: 'danger', text: 'New password must be at least 6 characters.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwdMsg({ type: 'danger', text: 'New passwords do not match.' });
      return;
    }

    setIsPwdChanging(true);
    const res = await changePassword(currentPassword, newPassword);
    setIsPwdChanging(false);

    if (res.success) {
      setPwdMsg({ type: 'success', text: 'Password changed successfully!' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setPwdMsg({ type: 'danger', text: res.message || 'Error updating password' });
    }
  };

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        <h1 className="fw-extrabold text-dark mb-1">My Profile & Settings</h1>
        <p className="text-muted small mb-4">Manage your personal identification, passport, travel habits, and security</p>

        <div className="row g-4">
          {/* Left Column: Personal info & Preferences */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                <i className="bi bi-person-badge text-primary me-2"></i> Personal Identification
              </h5>

              {profileMsg.text && (
                <div className={`alert alert-${profileMsg.type} border-0 small rounded-3 mb-3`}>
                  {profileMsg.text}
                </div>
              )}

              <form onSubmit={handleProfileSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">Full Legal Name</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">Email Address (Immutable)</label>
                    <input
                      type="email"
                      className="form-control rounded-3 bg-light"
                      value={user?.email || ''}
                      disabled
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Contact Phone</label>
                    <input
                      type="tel"
                      className="form-control rounded-3"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Nationality</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Passport / ID Number</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value)}
                      placeholder="e.g. RL-123456"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Short Bio / Traveler Notes</label>
                  <textarea
                    rows="2"
                    className="form-control rounded-3"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  ></textarea>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold text-muted">Emergency Contact Number</label>
                  <input
                    type="tel"
                    className="form-control rounded-3"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="+961 3 000 000"
                  />
                </div>

                {/* Travel Preferences */}
                <h5 className="fw-bold text-dark mb-3 border-top pt-4">
                  <i className="bi bi-sliders text-primary me-2"></i> Travel Preferences
                </h5>

                <div className="row g-3 mb-4">
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Seat Preference</label>
                    <select className="form-select rounded-3" value={seat} onChange={(e) => setSeat(e.target.value)}>
                      <option value="Window">Window Seat</option>
                      <option value="Aisle">Aisle Seat</option>
                      <option value="Middle">Any / Middle</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Meal Preference</label>
                    <select className="form-select rounded-3" value={meal} onChange={(e) => setMeal(e.target.value)}>
                      <option value="Halal / Vegetarian">Halal / Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Gluten-Free">Gluten-Free</option>
                      <option value="Standard">Standard Airline Meal</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Preferred Currency</label>
                    <select className="form-select rounded-3" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="LBP">LBP (Lebanese Pound)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm"
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving Changes...' : 'Save Profile Changes'}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Member Card & Password Change */}
          <div className="col-lg-4">
            {/* Loyalty Card */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 text-white" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="badge bg-warning text-dark fw-bold rounded-pill px-3 py-1">
                  GOLD MEMBER
                </span>
                <i className="bi bi-airplane-engines-fill fs-4 text-white-50"></i>
              </div>
              <h4 className="fw-bold text-white mb-1">{user?.name}</h4>
              <small className="text-white-50 d-block mb-3">{user?.email}</small>

              <div className="p-3 rounded-3 bg-white bg-opacity-10 mb-2">
                <small className="text-white-50 d-block">Accumulated Loyalty Balance</small>
                <div className="h3 fw-bold text-warning mb-0">{user?.loyaltyPoints || 480} Points</div>
              </div>
              <small className="text-white-50" style={{ fontSize: '0.75rem' }}>
                Redeem points for seat upgrades, airport lounge vouchers, and package discounts.
              </small>
            </div>

            {/* Change Password Card */}
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
              <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                <i className="bi bi-shield-lock text-primary me-2"></i> Security
              </h5>

              {pwdMsg.text && (
                <div className={`alert alert-${pwdMsg.type} border-0 small rounded-3 mb-3`}>
                  {pwdMsg.text}
                </div>
              )}

              <form onSubmit={handlePasswordSubmit}>
                <div className="mb-2">
                  <label className="form-label small fw-bold text-muted">Current Password</label>
                  <input
                    type="password"
                    className="form-control rounded-3 form-control-sm"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label small fw-bold text-muted">New Password</label>
                  <input
                    type="password"
                    className="form-control rounded-3 form-control-sm"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-muted">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control rounded-3 form-control-sm"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-outline-dark btn-sm rounded-pill w-100 fw-semibold"
                  disabled={isPwdChanging}
                >
                  {isPwdChanging ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

