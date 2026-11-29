import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function DestinationDetails() {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });

  const { isAuthenticated } = useAuth();
  const { initBooking, openGuestPrompt } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`/api/destinations/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDestination(data.destination);
          setActiveImage(data.destination.image);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5 my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading destination...</span>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="container py-5 text-center">
        <h3 className="fw-bold text-dark">Destination not found</h3>
        <p className="text-muted">The destination you are looking for does not exist or has been removed.</p>
        <Link to="/browse" className="btn btn-primary rounded-pill px-4">
          Back to Browse Travel
        </Link>
      </div>
    );
  }

  const handleBookNow = () => {
    initBooking(destination, {
      travelDate: selectedDate,
      travelersCount: travelers
    });

    if (!isAuthenticated) {
      // Guest wants to reserve -> prompt login
      openGuestPrompt('/reservation');
    } else {
      navigate('/reservation');
    }
  };

  const totalPrice = (destination.discountPrice || destination.price) * travelers;

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small">
            <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/browse" className="text-decoration-none">Browse Travel</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{destination.title}</li>
          </ol>
        </nav>

        {/* Title and meta */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="badge bg-primary rounded-pill px-3 py-1">{destination.category}</span>
              <span className="badge bg-warning text-dark rounded-pill px-3 py-1">
                <i className="bi bi-star-fill text-dark me-1"></i> {destination.rating} ({destination.reviewsCount} reviews)
              </span>
              <span className="badge bg-light text-secondary border rounded-pill px-3 py-1">
                <i className="bi bi-clock me-1"></i> {destination.duration}
              </span>
            </div>
            <h1 className="fw-extrabold text-dark mb-1">{destination.title}</h1>
            <p className="text-muted mb-0">
              <i className="bi bi-geo-alt-fill text-danger me-1"></i> {destination.city}, {destination.country}
            </p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary rounded-pill px-3 btn-sm" onClick={() => window.print()}>
              <i className="bi bi-printer me-1"></i> Print Info
            </button>
            <Link to="/browse" className="btn btn-outline-primary rounded-pill px-3 btn-sm">
              <i className="bi bi-arrow-left me-1"></i> All Trips
            </Link>
          </div>
        </div>

        {/* Images Gallery */}
        <div className="row g-3 mb-4">
          <div className="col-lg-8">
            <div className="rounded-4 overflow-hidden shadow-sm position-relative" style={{ height: '420px' }}>
              <img
                src={activeImage}
                alt={destination.title}
                className="w-100 h-100"
                style={{ objectFit: 'cover', transition: 'all 0.3s ease' }}
              />
              <span className="position-absolute top-0 end-0 m-3 badge bg-dark bg-opacity-75 text-white px-3 py-2 rounded-pill">
                Featured Experience
              </span>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="d-flex flex-lg-column gap-2 h-100">
              {destination.gallery && destination.gallery.map((img, idx) => (
                <div
                  key={idx}
                  className={`rounded-3 overflow-hidden shadow-sm flex-fill cursor-pointer border ${
                    activeImage === img ? 'border-primary border-3' : 'border-transparent'
                  }`}
                  style={{ height: '133px', cursor: 'pointer' }}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content & Sticky Booking Card */}
        <div className="row g-4">
          {/* Left Column: Details, Highlights, Itinerary, Inclusions */}
          <div className="col-lg-8">
            {/* Overview */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">Overview</h4>
              <p className="text-muted leading-relaxed mb-0">{destination.overview}</p>
            </div>

            {/* Highlights */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">Trip Highlights</h4>
              <div className="row g-2">
                {destination.highlights.map((h, i) => (
                  <div key={i} className="col-md-6">
                    <div className="d-flex align-items-start gap-2 p-2 rounded-3 bg-light">
                      <i className="bi bi-check-circle-fill text-success fs-5 mt-n1"></i>
                      <span className="small text-secondary">{h}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <h4 className="fw-bold text-dark mb-3">Day-by-Day Itinerary</h4>
              <div className="accordion accordion-flush" id="itineraryAccordion">
                {destination.itinerary.map((item, idx) => (
                  <div key={idx} className="accordion-item border rounded-3 mb-2 overflow-hidden">
                    <h2 className="accordion-header" id={`heading${idx}`}>
                      <button
                        className={`accordion-button ${idx !== 0 ? 'collapsed' : ''} fw-semibold`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse${idx}`}
                        aria-expanded={idx === 0}
                        aria-controls={`collapse${idx}`}
                        onClick={(e) => {
                          const target = document.getElementById(`collapse${idx}`);
                          if (target) {
                            target.classList.toggle('show');
                            e.currentTarget.classList.toggle('collapsed');
                          }
                        }}
                      >
                        <span className="badge bg-primary text-white rounded-pill me-2 px-2 py-1">Day {item.day}</span>
                        {item.title}
                      </button>
                    </h2>
                    <div
                      id={`collapse${idx}`}
                      className={`accordion-collapse collapse ${idx === 0 ? 'show' : ''}`}
                      aria-labelledby={`heading${idx}`}
                    >
                      <div className="accordion-body text-muted small bg-light">
                        {item.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
              <div className="row g-4">
                <div className="col-md-6">
                  <h5 className="fw-bold text-success mb-3">
                    <i className="bi bi-check2-circle me-1"></i> What's Included
                  </h5>
                  <ul className="list-unstyled d-flex flex-column gap-2 text-secondary small">
                    {destination.inclusions.map((inc, i) => (
                      <li key={i} className="d-flex align-items-start gap-2">
                        <i className="bi bi-check-lg text-success fw-bold"></i>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-md-6">
                  <h5 className="fw-bold text-danger mb-3">
                    <i className="bi bi-x-circle me-1"></i> What's Excluded
                  </h5>
                  <ul className="list-unstyled d-flex flex-column gap-2 text-secondary small">
                    {destination.exclusions.map((exc, i) => (
                      <li key={i} className="d-flex align-items-start gap-2">
                        <i className="bi bi-dash-lg text-danger fw-bold"></i>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg rounded-4 p-4 bg-white sticky-top" style={{ top: '90px' }}>
              <div className="d-flex align-items-baseline justify-content-between mb-3 border-bottom pb-3">
                <div>
                  <small className="text-muted d-block">Starting from</small>
                  <div className="d-flex align-items-baseline gap-2">
                    <span className="h3 fw-bold text-primary mb-0">${destination.discountPrice}</span>
                    <span className="text-decoration-line-through text-muted small">${destination.price}</span>
                  </div>
                </div>
                <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2 fw-semibold">
                  Save ${destination.price - destination.discountPrice}
                </span>
              </div>

              {/* Booking configuration */}
              <div className="mb-3">
                <label className="form-label text-muted small fw-bold mb-1">
                  <i className="bi bi-calendar-event text-primary me-1"></i> Select Departure Date
                </label>
                <input
                  type="date"
                  className="form-control rounded-3"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small fw-bold mb-1">
                  <i className="bi bi-people text-primary me-1"></i> Number of Travelers
                </label>
                <div className="d-flex align-items-center gap-3">
                  <button
                    className="btn btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center"
                    style={{ width: '36px', height: '36px' }}
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                  >
                    -
                  </button>
                  <span className="fw-bold fs-5 text-dark px-2">{travelers}</span>
                  <button
                    className="btn btn-outline-secondary rounded-circle p-0 d-flex align-items-center justify-content-center"
                    style={{ width: '36px', height: '36px' }}
                    onClick={() => setTravelers(travelers + 1)}
                  >
                    +
                  </button>
                  <span className="text-muted small ms-auto">{travelers} {travelers > 1 ? 'Adults' : 'Adult'}</span>
                </div>
              </div>

              {/* Price Calculation breakdown */}
              <div className="bg-light p-3 rounded-3 mb-4">
                <div className="d-flex justify-content-between small text-muted mb-2">
                  <span>${destination.discountPrice} x {travelers} traveler{travelers > 1 ? 's' : ''}</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="d-flex justify-content-between small text-muted mb-2">
                  <span>Included Taxes & VIP Transfer</span>
                  <span className="text-success">Free Promo</span>
                </div>
                <div className="border-top pt-2 d-flex justify-content-between align-items-center">
                  <strong className="text-dark">Total Amount:</strong>
                  <span className="h4 fw-bold text-primary mb-0">${totalPrice}</span>
                </div>
              </div>

              {/* Reserve button */}
              <button
                className="btn btn-primary btn-lg rounded-pill fw-bold w-100 shadow-sm mb-3 py-3"
                onClick={handleBookNow}
              >
                <i className="bi bi-ticket-perforated-fill me-2"></i>
                {isAuthenticated ? 'Reserve This Trip' : 'Reserve (Login Required)'}
              </button>

              <div className="text-center">
                <small className="text-muted d-block">
                  <i className="bi bi-shield-check text-success me-1"></i> 100% Free Cancellation within 48h
                </small>
                <small className="text-muted d-block mt-1">
                  <i className="bi bi-credit-card me-1"></i> No immediate charge required to reserve
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

