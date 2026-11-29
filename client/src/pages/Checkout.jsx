import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function Checkout() {
  const { user, token } = useAuth();
  const { bookingDraft, selectedDestination } = useBooking();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'paypal', 'arrival'
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardHolder, setCardHolder] = useState(user?.name || 'Alex Morgan');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('888');

  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fallback if user lands directly on checkout without draft
  const destination = selectedDestination || {
    id: bookingDraft.destinationId || 'dest-1',
    title: 'Tropical Paradise in Bali',
    city: 'Ubud & Seminyak',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    duration: '7 Days / 6 Nights',
    discountPrice: 720
  };

  const travelers = bookingDraft.travelersCount || 1;
  const subtotal = bookingDraft.subtotal || (destination.discountPrice * travelers);
  const addonsFee = bookingDraft.addonsFee || 50;
  const taxes = bookingDraft.taxes || Math.round((subtotal + addonsFee) * 0.08);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCodeInput.trim().toUpperCase() === 'TRAVELGO10') {
      const discount = Math.round(subtotal * 0.1);
      setAppliedPromo('TRAVELGO10');
      setPromoDiscount(discount);
      setPromoMessage('Promo code applied: 10% discount on base fare!');
    } else {
      setPromoMessage('Invalid promo code. (Try TRAVELGO10)');
    }
  };

  const finalTotal = Math.max(0, subtotal + addonsFee + taxes - promoDiscount);

  const handleConfirmPayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage('');

    const payload = {
      destinationId: destination.id,
      travelDate: bookingDraft.travelDate || new Date().toISOString().split('T')[0],
      returnDate: bookingDraft.returnDate || new Date().toISOString().split('T')[0],
      travelersCount: travelers,
      travelerName: bookingDraft.travelerName || user?.name || 'Alex Morgan',
      travelerEmail: bookingDraft.travelerEmail || user?.email || 'demo@travelgo.com',
      travelerPhone: bookingDraft.travelerPhone || user?.phone || '',
      cabinClass: bookingDraft.cabinClass || 'Standard Comfort',
      roomTier: bookingDraft.roomTier || 'Standard Luxury Suite',
      addons: bookingDraft.addons || ['VIP Airport Pickup'],
      promoCode: appliedPromo,
      paymentMethod: paymentMethod === 'card' ? 'Credit Card (Visa •••• 4242)' : paymentMethod === 'paypal' ? 'PayPal' : 'Pay on Arrival',
      specialRequests: bookingDraft.specialRequests || ''
    };

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Payment processing failed');

      // Trigger Celebration Confetti!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      // Redirect to the newly generated ticket page
      setTimeout(() => {
        navigate(`/ticket/${data.reservation.id}`);
      }, 1000);
    } catch (err) {
      setErrorMessage(err.message);
      setIsProcessing(false);
    }
  };

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Step Indicator */}
        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <Link to="/reservation" className="badge bg-light text-secondary border text-decoration-none rounded-pill px-3 py-2">
            1. Reservation Details
          </Link>
          <i className="bi bi-chevron-right text-muted"></i>
          <span className="badge bg-primary text-white rounded-pill px-3 py-2 fw-semibold">
            2. Payment & Checkout
          </span>
          <i className="bi bi-chevron-right text-muted"></i>
          <span className="badge bg-light text-secondary border rounded-pill px-3 py-2">
            3. E-Ticket & Confirmation
          </span>
        </div>

        <h1 className="fw-extrabold text-dark mb-1">Review & Checkout</h1>
        <p className="text-muted small mb-4">Finalize your booking with safe 256-bit SSL encrypted payment</p>

        {errorMessage && (
          <div className="alert alert-danger border-0 rounded-4 shadow-sm mb-4">
            <i className="bi bi-exclamation-triangle-fill me-2"></i> {errorMessage}
          </div>
        )}

        <div className="row g-4">
          {/* Left Column: Payment Methods & Billing */}
          <div className="col-lg-8">
            {/* Payment Method Selector */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold text-dark mb-3">
                <i className="bi bi-wallet2 text-primary me-2"></i> Choose Payment Method
              </h5>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div
                    className={`p-3 rounded-3 border text-center cursor-pointer ${
                      paymentMethod === 'card' ? 'border-primary bg-primary bg-opacity-10 text-primary' : 'bg-light'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <i className="bi bi-credit-card-2-front fs-3 d-block mb-1"></i>
                    <strong className="d-block small">Credit / Debit Card</strong>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>Visa, MasterCard, Amex</small>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className={`p-3 rounded-3 border text-center cursor-pointer ${
                      paymentMethod === 'paypal' ? 'border-primary bg-primary bg-opacity-10 text-primary' : 'bg-light'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setPaymentMethod('paypal')}
                  >
                    <i className="bi bi-paypal fs-3 d-block mb-1 text-primary"></i>
                    <strong className="d-block small">PayPal</strong>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>Fast checkout</small>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className={`p-3 rounded-3 border text-center cursor-pointer ${
                      paymentMethod === 'arrival' ? 'border-primary bg-primary bg-opacity-10 text-primary' : 'bg-light'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setPaymentMethod('arrival')}
                  >
                    <i className="bi bi-cash-coin fs-3 d-block mb-1 text-success"></i>
                    <strong className="d-block small">Pay on Departure</strong>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>Hotel desk settlement</small>
                  </div>
                </div>
              </div>

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="p-3 bg-light rounded-4 border">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="small text-muted fw-bold">Card Details (Demo Mode Pre-filled)</span>
                    <div className="d-flex gap-2 text-muted fs-5">
                      <i className="bi bi-credit-card text-primary"></i>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small text-muted fw-bold">Card Number</label>
                    <input
                      type="text"
                      className="form-control rounded-3"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      required
                    />
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-md-7">
                      <label className="form-label small text-muted fw-bold">Cardholder Name</label>
                      <input
                        type="text"
                        className="form-control rounded-3"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label small text-muted fw-bold">Expiry</label>
                      <input
                        type="text"
                        className="form-control rounded-3"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="MM/YY"
                        required
                      />
                    </div>
                    <div className="col-md-2">
                      <label className="form-label small text-muted fw-bold">CVV</label>
                      <input
                        type="password"
                        className="form-control rounded-3"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        placeholder="•••"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="p-4 bg-light rounded-4 text-center border">
                  <i className="bi bi-paypal fs-1 text-primary mb-2 d-block"></i>
                  <p className="text-muted small mb-0">
                    You will be redirected securely to PayPal to approve the payment of <strong>${finalTotal}</strong>.
                  </p>
                </div>
              )}

              {paymentMethod === 'arrival' && (
                <div className="p-4 bg-light rounded-4 text-center border">
                  <i className="bi bi-check-circle-fill fs-1 text-success mb-2 d-block"></i>
                  <p className="text-muted small mb-0">
                    Your reservation will be confirmed immediately. You will pay <strong>${finalTotal}</strong> upon airport reception or hotel check-in.
                  </p>
                </div>
              )}
            </div>

            {/* Traveler Information Confirmation */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h5 className="fw-bold text-dark mb-3">
                <i className="bi bi-person-check text-primary me-2"></i> Traveler & Ticket Recipient
              </h5>
              <div className="row g-3 text-secondary small">
                <div className="col-md-4">
                  <span className="text-muted d-block">Lead Passenger:</span>
                  <strong className="text-dark">{bookingDraft.travelerName || user?.name || 'Alex Morgan'}</strong>
                </div>
                <div className="col-md-4">
                  <span className="text-muted d-block">Ticket Delivery Email:</span>
                  <strong className="text-dark">{bookingDraft.travelerEmail || user?.email || 'demo@travelgo.com'}</strong>
                </div>
                <div className="col-md-4">
                  <span className="text-muted d-block">Travel Dates:</span>
                  <strong className="text-dark">{bookingDraft.travelDate} to {bookingDraft.returnDate}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Pay Button */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg rounded-4 p-4 bg-white sticky-top" style={{ top: '90px' }}>
              <h5 className="fw-bold text-dark mb-3 border-bottom pb-2">
                Order Breakdown
              </h5>

              <div className="d-flex align-items-center gap-3 mb-3">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="rounded-3"
                  style={{ width: '65px', height: '65px', objectFit: 'cover' }}
                />
                <div>
                  <strong className="d-block text-dark small">{destination.title}</strong>
                  <small className="text-muted">{travelers} Traveler{travelers > 1 ? 's' : ''} • {destination.duration}</small>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="mb-3">
                <form onSubmit={handleApplyPromo} className="input-group">
                  <input
                    type="text"
                    className="form-control form-control-sm rounded-start-pill"
                    placeholder="Promo code (TRAVELGO10)"
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value)}
                  />
                  <button className="btn btn-outline-primary btn-sm rounded-end-pill px-3" type="submit">
                    Apply
                  </button>
                </form>
                {promoMessage && (
                  <small className={`d-block mt-1 ${appliedPromo ? 'text-success' : 'text-danger'}`}>
                    {promoMessage}
                  </small>
                )}
              </div>

              <div className="bg-light p-3 rounded-3 mb-3 small">
                <div className="d-flex justify-content-between mb-2 text-muted">
                  <span>Package Base Fare</span>
                  <span>${subtotal}</span>
                </div>
                {addonsFee > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-muted">
                    <span>Add-ons Total</span>
                    <span>+${addonsFee}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between mb-2 text-muted">
                  <span>Taxes & Airport Dues</span>
                  <span>+${taxes}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="d-flex justify-content-between mb-2 text-success fw-bold">
                    <span>Discount ({appliedPromo})</span>
                    <span>-${promoDiscount}</span>
                  </div>
                )}
                <div className="border-top pt-2 d-flex justify-content-between align-items-center">
                  <strong className="text-dark">Final Amount:</strong>
                  <span className="h4 fw-bold text-primary mb-0">${finalTotal}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-success btn-lg rounded-pill fw-bold w-100 shadow-sm mb-3 py-3"
                disabled={isProcessing}
                onClick={handleConfirmPayment}
              >
                {isProcessing ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Issuing Boarding Ticket...
                  </>
                ) : (
                  <>
                    <i className="bi bi-lock-fill me-2"></i> Pay & Confirm (${finalTotal})
                  </>
                )}
              </button>

              <div className="text-center">
                <small className="text-muted d-block">
                  <i className="bi bi-shield-lock-fill text-success me-1"></i> Instant Ticket Generation & PNR
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

