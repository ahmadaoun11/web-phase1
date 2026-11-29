import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

export default function BrowseTravel() {
  const [destinations, setDestinations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState('recommended');

  const { isAuthenticated, user } = useAuth();
  const { initBooking, openGuestPrompt } = useBooking();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch categories and destinations
    Promise.all([
      fetch('/api/categories').then(r => r.json()),
      fetch('/api/destinations').then(r => r.json())
    ])
      .then(([catData, destData]) => {
        if (catData.success) setCategories(catData.categories);
        if (destData.success) setDestinations(destData.destinations);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleReserve = (destination) => {
    initBooking(destination);
    if (!isAuthenticated) {
      // User is guest -> Trigger guest login modal
      openGuestPrompt(`/reservation`);
    } else {
      navigate('/reservation');
    }
  };

  // Filter logic
  const filtered = destinations.filter((dest) => {
    // Category match
    const catMatch = selectedCategory === 'all' || dest.category.toLowerCase() === selectedCategory.toLowerCase();
    // Search match
    const q = search.toLowerCase();
    const searchMatch = !q ||
      dest.title.toLowerCase().includes(q) ||
      dest.city.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      dest.overview.toLowerCase().includes(q);
    // Price match
    const priceMatch = (dest.discountPrice || dest.price) <= maxPrice;
    return catMatch && searchMatch && priceMatch;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'price-low') return a.discountPrice - b.discountPrice;
    if (sortBy === 'price-high') return b.discountPrice - a.discountPrice;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // recommended
  });

  return (
    <div className="py-4 bg-light min-vh-100">
      <div className="container">
        {/* Guest Banner if not logged in */}
        {!isAuthenticated && (
          <div className="alert alert-info alert-dismissible fade show border-0 shadow-sm rounded-4 mb-4 d-flex align-items-center gap-3 p-3">
            <span className="bg-info text-white rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
              <i className="bi bi-info-circle-fill fs-5"></i>
            </span>
            <div className="flex-grow-1">
              <strong>Browsing as Guest:</strong> You can explore all destinations freely! When you choose to book, simply log in to finalize your reservation and claim your boarding ticket.
            </div>
            <Link to="/login" className="btn btn-sm btn-primary rounded-pill px-3 text-nowrap">
              Log In Now
            </Link>
          </div>
        )}

        {/* Title & Quick Stats */}
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <h1 className="fw-extrabold text-dark mb-1">Browse Travel Packages</h1>
            <p className="text-muted small mb-0">
              Showing <strong>{filtered.length}</strong> available dream journeys worldwide
            </p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Sort by:</span>
            <select
              className="form-select form-select-sm rounded-pill border-secondary border-opacity-25"
              style={{ width: '180px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Featured Picks</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-lg-5 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-light border-0">
                  <i className="bi bi-search text-muted"></i>
                </span>
                <input
                  type="text"
                  className="form-control bg-light border-0"
                  placeholder="Search by city, country or keyword..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button className="btn btn-light border-0" onClick={() => setSearch('')}>
                    <i className="bi bi-x-lg text-muted"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Category Select */}
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center gap-2">
                <span className="text-muted small text-nowrap"><i className="bi bi-filter"></i> Category:</span>
                <select
                  className="form-select border-0 bg-light rounded-3"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="Beach">Beach & Islands</option>
                  <option value="Romantic">Romantic Getaways</option>
                  <option value="Cultural">Culture & History</option>
                  <option value="Adventure">Alps & Adventure</option>
                  <option value="Luxury">Luxury & Modern</option>
                  <option value="City">City Breaks</option>
                </select>
              </div>
            </div>

            {/* Price Range Slider */}
            <div className="col-lg-3 col-md-12">
              <div className="d-flex align-items-center justify-content-between mb-1">
                <span className="text-muted small">Max Price:</span>
                <strong className="text-primary">${maxPrice}</strong>
              </div>
              <input
                type="range"
                className="form-range"
                min="700"
                max="2000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="d-flex gap-2 overflow-x-auto pt-3 border-top mt-3">
            <button
              className={`btn btn-sm rounded-pill px-3 py-1 text-nowrap ${
                selectedCategory === 'all' ? 'btn-primary' : 'btn-light border'
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {categories.filter(c => c.id !== 'all').map((cat) => (
              <button
                key={cat.id}
                className={`btn btn-sm rounded-pill px-3 py-1 text-nowrap d-flex align-items-center gap-1 ${
                  selectedCategory.toLowerCase() === cat.id.toLowerCase() ? 'btn-primary' : 'btn-light border'
                }`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <i className={`bi ${cat.icon}`}></i> {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading destinations...</span>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 shadow-sm p-5 my-4">
            <div className="display-4 text-muted mb-3"><i className="bi bi-geo"></i></div>
            <h4 className="fw-bold text-dark">No destinations match your criteria</h4>
            <p className="text-muted">Try resetting your search filters or increasing the maximum price slider.</p>
            <button
              className="btn btn-outline-primary rounded-pill px-4"
              onClick={() => {
                setSearch('');
                setSelectedCategory('all');
                setMaxPrice(2000);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((dest) => (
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
                        <i className="bi bi-geo-alt-fill text-primary me-1"></i> {dest.city}, {dest.country}
                      </span>
                      <span className="badge bg-light text-secondary border rounded-pill px-2 py-1 small">
                        <i className="bi bi-calendar3 me-1"></i> {dest.duration}
                      </span>
                    </div>

                    <h5 className="card-title fw-bold text-dark mb-2">{dest.title}</h5>
                    <p className="card-text text-muted small line-clamp-2 mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {dest.overview}
                    </p>

                    {/* Inclusions pill preview */}
                    <div className="mb-3">
                      <small className="badge bg-light text-muted border me-1 mb-1">
                        <i className="bi bi-check text-success"></i> 4-Star Hotel
                      </small>
                      <small className="badge bg-light text-muted border me-1 mb-1">
                        <i className="bi bi-check text-success"></i> Transfers
                      </small>
                      <small className="badge bg-light text-muted border mb-1">
                        <i className="bi bi-check text-success"></i> Guided Tours
                      </small>
                    </div>

                    <div className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto">
                      <div>
                        <small className="text-muted d-block" style={{ fontSize: '0.75rem' }}>Total package</small>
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
                          onClick={() => handleReserve(dest)}
                        >
                          <i className="bi bi-ticket-perforated me-1"></i> Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

