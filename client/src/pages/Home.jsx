import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function Home() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { isAuthenticated } = useAuth();
  const { initBooking, openGuestPrompt } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/destinations')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDestinations(data.destinations);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/browse?search=${encodeURIComponent(searchQuery)}`);
  };

  const handleReserveClick = (dest) => {
    initBooking(dest);
    if (!isAuthenticated) {
      openGuestPrompt(`/reservation`);
    } else {
      navigate('/reservation');
    }
  };

  const categories = [
    { id: 'all', label: 'All Places', icon: 'bi-globe-americas' },
    { id: 'Beach', label: 'Beaches & Islands', icon: 'bi-water' },
    { id: 'Romantic', label: 'Romantic Escapes', icon: 'bi-heart-fill' },
    { id: 'Cultural', label: 'Culture & Heritage', icon: 'bi-bank' },
    { id: 'Adventure', label: 'Alps & Adventure', icon: 'bi-compass' },
    { id: 'Luxury', label: 'Luxury & Modern', icon: 'bi-gem' }
  ];

  const filteredDestinations = selectedCategory === 'all'
    ? destinations
    : destinations.filter(d => d.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-center text-lg-start position-relative">
        <div className="hero-overlay-shapes"></div>
        <div className="container position-relative py-4 py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-white bg-opacity-20 text-black border border-white border-opacity-25 px-3 py-2 rounded-pill mb-3 shadow-sm">
                <i className="bi bi-airplane-fill me-2 text-warning"></i> Modern Travel Booking Platform
              </span>
              <h1 className="display-4 fw-extrabold text-white mb-3" style={{ lineHeight: 1.15, fontWeight: 800 }}>
                Plan, Browse and Book <br />
                <span className="text-info text-decoration-none" style={{ textShadow: '0 0 30px rgba(13,202,240,0.4)' }}>
                  Your Trips in One Place
                </span>
              </h1>
              <p className="lead text-white-50 mb-4 pe-lg-4" style={{ fontSize: '1.15rem' }}>
                Discover curated worldwide destinations, enjoy seamless reservation management, and get 24/7 personalized concierge support.
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <Link to="/browse" className="btn btn-primary btn-lg rounded-pill px-4 py-3 shadow-lg fw-semibold d-flex align-items-center gap-2">
                  <i className="bi bi-compass-fill"></i> Browse All Travel
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg rounded-pill px-4 py-3 fw-semibold">
                  Learn About TravelGo
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="d-flex align-items-center gap-4 mt-5 pt-3 border-top border-white border-opacity-10 justify-content-center justify-content-lg-start">
                <div>
                  <h4 className="fw-bold text-white mb-0">10,000+</h4>
                  <small className="text-white-50">Happy Travelers</small>
                </div>
                <div className="border-end border-white border-opacity-25" style={{ height: '36px' }}></div>
                <div>
                  <h4 className="fw-bold text-white mb-0">4.9 / 5.0</h4>
                  <small className="text-white-50">Verified Rating</small>
                </div>
                <div className="border-end border-white border-opacity-25" style={{ height: '36px' }}></div>
                <div>
                  <h4 className="fw-bold text-white mb-0">100% Free</h4>
                  <small className="text-white-50">48h Cancellation</small>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="col-lg-5 text-center">
              <div className="position-relative mx-auto" style={{ maxWidth: '440px' }}>
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                  alt="Dream Travel"
                  className="img-fluid rounded-4 shadow-lg border border-white border-opacity-20"
                  style={{ maxHeight: '420px', width: '100%', objectFit: 'cover' }}
                />
                <div
                  className="position-absolute bg-white text-dark p-3 rounded-4 shadow-lg d-flex align-items-center gap-3 text-start border"
                  style={{ bottom: '-20px', left: '-20px', maxWidth: '280px' }}
                >
                  <div className="bg-success text-white rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '42px', height: '42px' }}>
                    <i className="bi bi-patch-check-fill fs-5"></i>
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-dark">Instant E-Ticket</h6>
                    <small className="text-muted">QR code & boarding pass ready in seconds</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Search Box */}
      <div className="container">
        <div className="hero-search-box">
          <form onSubmit={handleSearchSubmit}>
            <div className="row g-3 align-items-center">
              <div className="col-md-5">
                <label className="form-label text-muted small fw-bold mb-1">
                  <i className="bi bi-geo-alt-fill text-primary me-1"></i> Destination or City
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg border-0 bg-light rounded-3"
                  placeholder="Where do you want to go? (e.g. Bali, Paris, Tokyo...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label text-muted small fw-bold mb-1">
                  <i className="bi bi-tags-fill text-primary me-1"></i> Category
                </label>
                <select
                  className="form-select form-select-lg border-0 bg-light rounded-3"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Experiences</option>
                  <option value="Beach">Beach & Islands</option>
                  <option value="Romantic">Romantic Getaways</option>
                  <option value="Cultural">Culture & History</option>
                  <option value="Adventure">Alps & Adventure</option>
                  <option value="Luxury">Luxury Escapes</option>
                </select>
              </div>
              <div className="col-md-4 d-grid pt-md-4">
                <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-bold shadow-sm py-2">
                  <i className="bi bi-search me-2"></i> Search Trips
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Category Filter Pills */}
      <section className="container mt-5 pt-3">
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
          <div>
            <h3 className="fw-bold text-dark mb-1">Trending Destinations</h3>
            <p className="text-muted small mb-0">Handpicked packages with guaranteed departures and 4-star+ comfort</p>
          </div>
          <Link to="/browse" className="btn btn-outline-primary rounded-pill px-3 py-1 small fw-semibold">
            View All ({destinations.length}) <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>

        <div className="d-flex gap-2 overflow-x-auto pb-3 mb-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`btn rounded-pill px-4 py-2 text-nowrap fw-semibold d-flex align-items-center gap-2 ${
                selectedCategory === cat.id ? 'btn-primary shadow-sm' : 'btn-light text-secondary border'
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <i className={`bi ${cat.icon}`}></i> {cat.label}
            </button>
          ))}
        </div>

        {/* Destination Grid */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading destinations...</span>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {filteredDestinations.slice(0, 6).map((dest) => (
              <div key={dest.id} className="col-lg-4 col-md-6">
                <div className="card destination-card h-100">
                  <div className="destination-img-wrap">
                    <img src={dest.image} alt={dest.title} className="destination-img" />
                    <span className="tag-badge">{dest.tag}</span>
                    <span className="rating-badge">
                      <i className="bi bi-star-fill text-warning"></i> {dest.rating}
                    </span>
                  </div>
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="text-muted small fw-semibold">
                        <i className="bi bi-geo-alt text-primary me-1"></i> {dest.city}, {dest.country}
                      </span>
                      <span className="badge bg-light text-secondary border rounded-pill px-2 py-1 small">
                        <i className="bi bi-clock me-1"></i> {dest.duration}
                      </span>
                    </div>

                    <h5 className="card-title fw-bold text-dark mb-2">{dest.title}</h5>
                    <p className="card-text text-muted small line-clamp-2 mb-3 flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {dest.overview}
                    </p>

                    <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto">
                      <div>
                        <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>From / person</small>
                        <div className="d-flex align-items-baseline gap-2">
                          <span className="h4 fw-bold text-primary mb-0">${dest.discountPrice}</span>
                          <span className="text-decoration-line-through text-muted small">${dest.price}</span>
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <Link to={`/destination/${dest.id}`} className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                          Details
                        </Link>
                        <button
                          className="btn btn-primary btn-sm rounded-pill px-3 fw-semibold shadow-sm"
                          onClick={() => handleReserveClick(dest)}
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Problem & Solution / Why TravelGo (Based on Slide 4 & 5) */}
      <section className="py-5 bg-white mt-5 border-top border-bottom">
        <div className="container">
          <div className="text-center max-w-700 mx-auto mb-5">
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 fw-bold mb-2">
              The TravelGo Advantage
            </span>
            <h2 className="fw-extrabold text-dark">Why Travelers Choose TravelGo</h2>
            <p className="text-muted">
              We solved the biggest pain points of trip planning so you can focus entirely on enjoying your journey.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card text-center text-md-start">
                <div className="feature-icon-box bg-primary-subtle text-primary mx-auto mx-md-0">
                  <i className="bi bi-window-stack"></i>
                </div>
                <h5 className="fw-bold text-dark">No More Scattered Tools</h5>
                <p className="text-muted small">
                  Stop jumping between 10 different sites to browse, book, track tickets, and check policies. TravelGo unites everything under one account.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card text-center text-md-start">
                <div className="feature-icon-box bg-success-subtle text-success mx-auto mx-md-0">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5 className="fw-bold text-dark">Instant Verified Reservations</h5>
                <p className="text-muted small">
                  Lock in prices with instant boarding vouchers, unique PNR booking numbers, transparent pricing, and 100% free cancellation up to 48 hours.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card text-center text-md-start">
                <div className="feature-icon-box bg-info-subtle text-info mx-auto mx-md-0">
                  <i className="bi bi-chat-heart"></i>
                </div>
                <h5 className="fw-bold text-dark">Personalized Concierge</h5>
                <p className="text-muted small">
                  Get dedicated guidance from our <strong>Flight Assistant</strong> (custom itineraries & flight packages) and <strong>Support Assistant</strong> (ticketing, cancellations & support).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Member Concierge Spotlight Banner */}
      <section className="container py-5 my-3">
        <div className="card border-0 rounded-4 overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
          <div className="card-body p-4 p-lg-5 text-white">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <span className="badge bg-primary text-white rounded-pill px-3 py-1 mb-2 fw-semibold">
                  <i className="bi bi-lock-fill me-1"></i> Inside Account Access
                </span>
                <h3 className="fw-bold text-white mb-3">Meet Your Two Concierge Specialists</h3>
                <p className="text-white-50 mb-4">
                  Available directly within your member account to assist your travels:
                </p>
                <div className="row g-3 mb-4">
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="badge bg-primary rounded-circle p-2"><i className="bi bi-airplane-fill"></i></span>
                        <h6 className="fw-bold mb-0 text-white">Flight Assistant</h6>
                      </div>
                      <small className="text-white-50">Custom flight & travel itineraries, packages, seasonal advice, and packing tips.</small>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="badge bg-success rounded-circle p-2"><i className="bi bi-shield-check"></i></span>
                        <h6 className="fw-bold mb-0 text-white">Support Assistant</h6>
                      </div>
                      <small className="text-white-50">Reservation guidance, boarding pass issuance, 48-hr refunds, and promo codes.</small>
                    </div>
                  </div>
                </div>
                <Link
                  to={isAuthenticated ? "/chatbot" : "/login"}
                  className="btn btn-info text-dark rounded-pill px-4 py-2 fw-bold shadow"
                >
                  <i className="bi bi-chat-dots-fill me-2"></i>
                  {isAuthenticated ? 'Open Concierge Desk' : 'Sign In to Access Concierge'}
                </Link>
              </div>

              <div className="col-lg-5 text-center">
                <div className="p-4 rounded-4 bg-white text-dark shadow-sm text-start">
                  <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-primary text-white rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                        <i className="bi bi-chat-dots"></i>
                      </div>
                      <div>
                        <strong className="d-block small">TravelGo Concierge</strong>
                        <small className="text-success" style={{ fontSize: '0.75rem' }}>● Online Support</small>
                      </div>
                    </div>
                    <span className="badge bg-light text-dark border">Member Account</span>
                  </div>
                  <div className="bg-light p-3 rounded-3 small mb-2 text-secondary">
                    "Log in to plan your customized trip with our <strong>Flight Assistant</strong> or check tickets with our <strong>Support Assistant</strong>!"
                  </div>
                  <div className="d-flex gap-2">
                    <Link to={isAuthenticated ? "/chatbot" : "/login"} className="btn btn-outline-primary btn-sm rounded-pill w-100">
                      Flight Assistant
                    </Link>
                    <Link to={isAuthenticated ? "/chatbot" : "/login"} className="btn btn-outline-primary btn-sm rounded-pill w-100">
                      Support Assistant
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

