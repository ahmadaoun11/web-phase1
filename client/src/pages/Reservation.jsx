import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function Reservation() {
  const { user } = useAuth();
  const { selectedDestination, bookingDraft, updateDraft, setSelectedDestination } = useBooking();
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [activeDestination, setActiveDestination] = useState(selectedDestination);

  // Form states
  const [travelDate, setTravelDate] = useState(bookingDraft.travelDate || '');
  const [returnDate, setReturnDate] = useState(bookingDraft.returnDate || '');
  const [travelersCount, setTravelersCount] = useState(bookingDraft.travelersCount || 1);
  const [cabinClass, setCabinClass] = useState(bookingDraft.cabinClass || 'Standard Comfort');
  const [roomTier, setRoomTier] = useState(bookingDraft.roomTier || 'Standard Luxury Suite');
  const [addons, setAddons] = useState(bookingDraft.addons || ['VIP Airport Pickup']);
  const [travelerName, setTravelerName] = useState(user?.name || '');
  const [travelerEmail, setTravelerEmail] = useState(user?.email || '');
  const [travelerPhone, setTravelerPhone] = useState(user?.phone || '');
  const [specialRequests, setSpecialRequests] = useState(bookingDraft.specialRequests || '');

  // Load destinations if not loaded yet
  useEffect(() => {
    fetch('/api/destinations')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDestinations(data.destinations);
          if (!activeDestination && data.destinations.length > 0) {
            setActiveDestination(data.destinations[0]);
            setSelectedDestination(data.destinations[0]);
          }
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (selectedDestination) {
      setActiveDestination(selectedDestination);
    }
  }, [selectedDestination]);

  // Set default dates if empty
  useEffect(() => {
    if (!travelDate) {
      const dep = new Date();
      dep.setDate(dep.getDate() + 14);
      setTravelDate(dep.toISOString().split('T')[0]);
    }
    if (!returnDate) {
      const ret = new Date();
      ret.setDate(ret.getDate() + 21);
      setReturnDate(ret.toISOString().split('T')[0]);
    }
  }, [travelDate, returnDate]);

  const handleDestinationChange = (e) => {
    const found = destinations.find(d => d.id === e.target.value);
    if (found) {
      setActiveDestination(found);
      setSelectedDestination(found);
    }
  };

  const toggleAddon = (addonName) => {
    if (addons.includes(addonName)) {
      setAddons(addons.filter(a => a !== addonName));
    } else {
      setAddons([...addons, addonName]);
    }
  };

  // Pricing calculation
  const baseRate = activeDestination ? (activeDestination.discountPrice || activeDestination.price) : 700;
  const subtotal = baseRate * travelersCount;

  let roomTierFee = 0;
  if (roomTier === 'Executive Ocean View') roomTierFee = 120;
  if (roomTier === 'Presidential Pool Villa') roomTierFee = 250;

  let addonsFee = 0;
  if (addons.includes('VIP Airport Pickup')) addonsFee += 50;
  if (addons.includes('Comprehensive Travel Insurance')) addonsFee += 60 * travelersCount;
  if (addons.includes('Guided Heritage Tour')) addonsFee += 80 * travelersCount;

  const taxes = Math.round((subtotal + roomTierFee + addonsFee) * 0.08);
  const grandTotal = subtotal + roomTierFee + addonsFee + taxes;

  const handleProceedToCheckout = (e) => {
    e.preventDefault();
    updateDraft({
      destinationId: activeDestination?.id,
      travelDate,
      returnDate,
      travelersCount,
      cabinClass,
      roomTier,
      addons,
      travelerName,
      travelerEmail,
      travelerPhone,
      specialRequests,
      subtotal,
      addonsFee,
      taxes,
      grandTotal
    });

    navigate('/checkout');
  };

  if (!activeDestination) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Step Indicator */}
        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <span className="badge bg-primary text-white rounded-pill px-3 py-2 fw-semibold">
            1. Reservation Details
          </span>
          <i className="bi bi-chevron-right text-muted"></i>
          <span className="badge bg-light text-secondary border rounded-pill px-3 py-2">
            2. Payment & Checkout
          </span>
          <i className="bi bi-chevron-right text-muted"></i>
          <span className="badge bg-light text-secondary border rounded-pill px-3 py-2">
            3. E-Ticket & Confirmation
          </span>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-4">
          <div>
            <h1 className="fw-extrabold text-dark mb-1">Create Your Trip Reservation</h1>
            <p className="text-muted small mb-0">Customize your travel dates, cabin class, travelers and inclusions</p>
          </div>
          <Link to="/browse" className="btn btn-outline-secondary rounded-pill btn-sm px-3">
            Change Destination
          </Link>
        </div>

        <form onSubmit={handleProceedToCheckout}>
          <div className="row g-4">
            {/* Left Column: Form Details */}
            <div className="col-lg-8">
              {/* Selected Destination Card */}
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-pin-map-fill text-primary me-2"></i> Selected Package
                </h5>
                <div className="row g-3 align-items-center">
                  <div className="col-md-3">
                    <img
                      src={activeDestination.image}
                      alt={activeDestination.title}
                      className="img-fluid rounded-3 w-100"
                      style={{ height: '100px', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="col-md-9">
                    <div className="mb-2">
                      <select
                        className="form-select fw-bold rounded-3"
                        value={activeDestination.id}
                        onChange={handleDestinationChange}
                      >
                        {destinations.map(d => (
                          <option key={d.id} value={d.id}>
                            {d.title} — ${d.discountPrice} ({d.duration})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="d-flex align-items-center gap-3 small text-muted">
                      <span><i className="bi bi-geo-alt me-1"></i> {activeDestination.city}, {activeDestination.country}</span>
                      <span><i className="bi bi-star-fill text-warning me-1"></i> {activeDestination.rating}</span>
                      <span><i className="bi bi-clock me-1"></i> {activeDestination.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dates & Travelers */}
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-calendar3 text-primary me-2"></i> Dates & Guests
                </h5>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Departure Date</label>
                    <input
                      type="date"
                      className="form-control rounded-3"
                      value={travelDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setTravelDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Return Date</label>
                    <input
                      type="date"
                      className="form-control rounded-3"
                      value={returnDate}
                      min={travelDate || new Date().toISOString().split('T')[0]}
                      onChange={(e) => setReturnDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Travelers Count</label>
                    <select
                      className="form-select rounded-3"
                      value={travelersCount}
                      onChange={(e) => setTravelersCount(Number(e.target.value))}
                    >
                      <option value="1">1 Adult (Solo)</option>
                      <option value="2">2 Adults (Couple / Pair)</option>
                      <option value="3">3 Adults (Small Group)</option>
                      <option value="4">4 Adults (Family / Group)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Accommodation Tier & Cabin Selection */}
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-building text-primary me-2"></i> Room Tier & Cabin Comfort
                </h5>
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <div
                      className={`p-3 rounded-3 border cursor-pointer h-100 ${
                        roomTier === 'Standard Luxury Suite' ? 'border-primary bg-primary bg-opacity-10' : 'bg-light'
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setRoomTier('Standard Luxury Suite')}
                    >
                      <div className="fw-bold text-dark">Standard Suite</div>
                      <small className="text-muted d-block mb-2">Included in base price</small>
                      <span className="badge bg-secondary rounded-pill">+$0</span>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div
                      className={`p-3 rounded-3 border cursor-pointer h-100 ${
                        roomTier === 'Executive Ocean View' ? 'border-primary bg-primary bg-opacity-10' : 'bg-light'
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setRoomTier('Executive Ocean View')}
                    >
                      <div className="fw-bold text-dark">Executive Ocean View</div>
                      <small className="text-muted d-block mb-2">High floor + balcony</small>
                      <span className="badge bg-primary rounded-pill">+$120</span>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div
                      className={`p-3 rounded-3 border cursor-pointer h-100 ${
                        roomTier === 'Presidential Pool Villa' ? 'border-primary bg-primary bg-opacity-10' : 'bg-light'
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setRoomTier('Presidential Pool Villa')}
                    >
                      <div className="fw-bold text-dark">Presidential Villa</div>
                      <small className="text-muted d-block mb-2">Private pool & butler</small>
                      <span className="badge bg-primary rounded-pill">+$250</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional Add-Ons */}
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-plus-circle text-primary me-2"></i> Enhance Your Trip (Optional Add-ons)
                </h5>
                <div className="d-flex flex-column gap-2">
                  <label className="d-flex align-items-center justify-content-between p-3 rounded-3 border bg-light cursor-pointer">
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        className="form-check-input mt-0"
                        checked={addons.includes('VIP Airport Pickup')}
                        onChange={() => toggleAddon('VIP Airport Pickup')}
                      />
                      <div>
                        <strong className="d-block text-dark">VIP Private Airport Transfer</strong>
                        <small className="text-muted">Chauffeured luxury car directly from arrival gate to hotel</small>
                      </div>
                    </div>
                    <span className="fw-bold text-primary">+$50</span>
                  </label>

                  <label className="d-flex align-items-center justify-content-between p-3 rounded-3 border bg-light cursor-pointer">
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        className="form-check-input mt-0"
                        checked={addons.includes('Comprehensive Travel Insurance')}
                        onChange={() => toggleAddon('Comprehensive Travel Insurance')}
                      />
                      <div>
                        <strong className="d-block text-dark">Comprehensive Travel & Medical Insurance</strong>
                        <small className="text-muted">Covers baggage loss, emergency medical, flight delay, trip interruption</small>
                      </div>
                    </div>
                    <span className="fw-bold text-primary">+${60 * travelersCount}</span>
                  </label>

                  <label className="d-flex align-items-center justify-content-between p-3 rounded-3 border bg-light cursor-pointer">
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="checkbox"
                        className="form-check-input mt-0"
                        checked={addons.includes('Guided Heritage Tour')}
                        onChange={() => toggleAddon('Guided Heritage Tour')}
                      />
                      <div>
                        <strong className="d-block text-dark">Private Guided Heritage & Food Tasting Tour</strong>
                        <small className="text-muted">4-hour personal local guide with street food delicacies included</small>
                      </div>
                    </div>
                    <span className="fw-bold text-primary">+${80 * travelersCount}</span>
                  </label>
                </div>
              </div>

              {/* Passenger Contact & Special Requests */}
              <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-person-lines-fill text-primary me-2"></i> Lead Passenger Details
                </h5>
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Primary Traveler Name</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={travelerName}
                      onChange={(e) => setTravelerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Contact Email</label>
                    <input
                      type="email"
                      className="form-control rounded-3"
                      value={travelerEmail}
                      onChange={(e) => setTravelerEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-bold text-muted">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control rounded-3"
                      value={travelerPhone}
                      onChange={(e) => setTravelerPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label small fw-bold text-muted">Special Requests / Dietary Needs (Optional)</label>
                  <textarea
                    rows="2"
                    className="form-control rounded-3"
                    placeholder="e.g. Vegetarian meal request, high floor, honeymoon setup..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Right Column: Pricing Summary & Checkout Button */}
            <div className="col-lg-4">
              <div className="card border-0 shadow-lg rounded-4 p-4 bg-white sticky-top" style={{ top: '90px' }}>
                <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                  Reservation Summary
                </h5>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <img
                    src={activeDestination.image}
                    alt="Trip"
                    className="rounded-3"
                    style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                  />
                  <div>
                    <strong className="d-block text-dark small">{activeDestination.title}</strong>
                    <small className="text-muted">{travelersCount} Traveler{travelersCount > 1 ? 's' : ''} • {activeDestination.duration}</small>
                  </div>
                </div>

                <div className="bg-light p-3 rounded-3 mb-3 small">
                  <div className="d-flex justify-content-between mb-2 text-muted">
                    <span>Base Fare (${baseRate} x {travelersCount})</span>
                    <span>${subtotal}</span>
                  </div>
                  {roomTierFee > 0 && (
                    <div className="d-flex justify-content-between mb-2 text-muted">
                      <span>Room Upgrade</span>
                      <span>+${roomTierFee}</span>
                    </div>
                  )}
                  {addonsFee > 0 && (
                    <div className="d-flex justify-content-between mb-2 text-muted">
                      <span>Selected Add-ons</span>
                      <span>+${addonsFee}</span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between mb-2 text-muted">
                    <span>Taxes & Service Fees (8%)</span>
                    <span>+${taxes}</span>
                  </div>
                  <div className="border-top pt-2 d-flex justify-content-between align-items-center">
                    <strong className="text-dark">Estimated Total:</strong>
                    <span className="h4 fw-bold text-primary mb-0">${grandTotal}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg rounded-pill fw-bold w-100 shadow-sm mb-3 py-3"
                >
                  Continue to Checkout <i className="bi bi-arrow-right ms-1"></i>
                </button>

                <div className="text-center text-muted small">
                  <i className="bi bi-shield-check text-success me-1"></i>
                  Payment details verified on next step
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

