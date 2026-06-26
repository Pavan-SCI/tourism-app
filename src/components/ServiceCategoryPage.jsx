import React, { useState, useEffect } from 'react';
import {
  MapPin, Calendar, Users, Phone, Mail, ArrowLeft,
  CheckCircle, Star, Shield, HelpCircle, Filter,
  Sparkles, Clock, ArrowRight, Info, Gauge, Fuel,
  Compass, ChevronDown, Check, Bike, Car, Hotel, CalendarCheck
} from 'lucide-react';
import { SERVICES } from './Services';
import { CATEGORY_LISTINGS } from './listingsData';

export default function ServiceCategoryPage({ serviceId, onBackToHome }) {
  const service = SERVICES.find(s => s.id === serviceId);
  const listings = CATEGORY_LISTINGS[serviceId] || [];

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    endDate: '',
    selectedItem: '',
    quantity: '1',
    driverOption: 'self-drive',
    specialRequests: '',
    licenseConfirm: false
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filters state
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Reset form when serviceId changes
  useEffect(() => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      endDate: '',
      selectedItem: listings[0]?.name || listings[0]?.title || '',
      quantity: '1',
      driverOption: 'self-drive',
      specialRequests: '',
      licenseConfirm: false
    });
    setIsSubmitted(false);
    setFilterType('all');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [serviceId]);

  if (!service) {
    return (
      <div className="container error-container" style={{ padding: '8rem 2rem 4rem', textAlign: 'center' }}>
        <h2>Service category not found</h2>
        <button onClick={onBackToHome} className="btn-primary" style={{ marginTop: '1.5rem' }}>
          <ArrowLeft size={16} /> Back to Homepage
        </button>
      </div>
    );
  }

  // Filter listings
  const filteredListings = listings.filter(item => {
    const name = item.name || item.title || '';
    const desc = item.description || item.summary || '';
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          desc.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === 'all') return matchesSearch;

    if (serviceId === 'bike-rental') {
      if (filterType === 'scooter') return matchesSearch && item.category.toLowerCase().includes('scooter');
      if (filterType === 'motorcycle') return matchesSearch && !item.category.toLowerCase().includes('scooter');
    }
    
    if (serviceId === 'car-rental') {
      if (filterType === 'self-drive') return matchesSearch && item.priceSelfDrive !== 'N/A';
      if (filterType === 'chauffeur-only') return matchesSearch && item.priceSelfDrive === 'N/A';
    }

    if (serviceId === 'hotel-booking') {
      if (filterType === 'luxury') return matchesSearch && item.type.toLowerCase().includes('luxury');
      if (filterType === 'eco') return matchesSearch && item.type.toLowerCase().includes('eco');
      if (filterType === 'beach') return matchesSearch && item.type.toLowerCase().includes('beach');
    }

    return matchesSearch;
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleBookNow = (itemName) => {
    setFormData(prev => ({
      ...prev,
      selectedItem: itemName
    }));
    // Scroll to form smoothly
    const formElement = document.getElementById('booking-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking save
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
    // Scroll to success box
    const formElement = document.getElementById('booking-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="svc-page-root" style={{ '--svc-primary': service.color, '--svc-accent': service.accentColor }}>
      
      {/* Category Hero Banner */}
      <section className="svc-hero">
        <div className="svc-hero-overlay" />
        <div className="container svc-hero-container">
          <div className="svc-hero-content">
            <span className="svc-hero-badge" style={{ background: `${service.accentColor}25`, color: service.accentColor }}>
              {service.emoji} Reisenova Services
            </span>
            <h1 className="svc-hero-title">{service.title}</h1>
            <p className="svc-hero-subtitle">{service.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb Navigation Bar */}
      <div className="svc-breadcrumb-bar">
        <div className="container svc-breadcrumb-container">
          <button onClick={onBackToHome} className="btn-back">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
          <div className="breadcrumb-path">
            <a href="#/" onClick={(e) => { e.preventDefault(); onBackToHome(); }}>Home</a>
            <span className="bc-separator">/</span>
            <span className="bc-active">Services</span>
            <span className="bc-separator">/</span>
            <span className="bc-active">{service.title}</span>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <section className="svc-main-section">
        <div className="container">
          <div className="svc-layout-grid">
            
            {/* Left side: Category Information & Listings */}
            <div className="svc-content-col">
              <div className="svc-intro-card">
                <h2 className="svc-section-title">Explore Category Offerings</h2>
                <p className="svc-intro-text">{service.description}</p>
                
                {/* Core Features list */}
                <div className="svc-core-features">
                  {service.features.map((f, i) => (
                    <div key={i} className="svc-core-feature-item">
                      <div className="feature-check" style={{ background: `${service.color}12`, color: service.color }}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Filter Controls */}
              <div className="svc-filter-panel">
                <div className="search-bar-wrap">
                  <input
                    type="text"
                    placeholder={`Search ${service.title}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="svc-search-input"
                  />
                </div>
                
                {/* Category specific filters */}
                <div className="filter-buttons">
                  <button
                    className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterType('all')}
                  >
                    All Listings
                  </button>
                  
                  {serviceId === 'bike-rental' && (
                    <>
                      <button
                        className={`filter-btn ${filterType === 'scooter' ? 'active' : ''}`}
                        onClick={() => setFilterType('scooter')}
                      >
                        Scooters
                      </button>
                      <button
                        className={`filter-btn ${filterType === 'motorcycle' ? 'active' : ''}`}
                        onClick={() => setFilterType('motorcycle')}
                      >
                        Motorbikes
                      </button>
                    </>
                  )}

                  {serviceId === 'car-rental' && (
                    <>
                      <button
                        className={`filter-btn ${filterType === 'self-drive' ? 'active' : ''}`}
                        onClick={() => setFilterType('self-drive')}
                      >
                        Self-Drive Cars
                      </button>
                      <button
                        className={`filter-btn ${filterType === 'chauffeur-only' ? 'active' : ''}`}
                        onClick={() => setFilterType('chauffeur-only')}
                      >
                        Chauffeur Only
                      </button>
                    </>
                  )}

                  {serviceId === 'hotel-booking' && (
                    <>
                      <button
                        className={`filter-btn ${filterType === 'luxury' ? 'active' : ''}`}
                        onClick={() => setFilterType('luxury')}
                      >
                        Heritage & Luxury
                      </button>
                      <button
                        className={`filter-btn ${filterType === 'eco' ? 'active' : ''}`}
                        onClick={() => setFilterType('eco')}
                      >
                        Eco Lodge
                      </button>
                      <button
                        className={`filter-btn ${filterType === 'beach' ? 'active' : ''}`}
                        onClick={() => setFilterType('beach')}
                      >
                        Beachfront
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Listings Grid */}
              <div className="svc-listings-grid">
                {filteredListings.length === 0 ? (
                  <div className="no-listings-card">
                    <Info size={28} />
                    <p>No listings matched your criteria. Try adjusting your search query or filter tags.</p>
                  </div>
                ) : (
                  filteredListings.map((item) => (
                    <div key={item.id} className="listing-card">
                      
                      {/* Badge if exists */}
                      {item.badge && (
                        <span className="listing-badge" style={{ background: service.color }}>{item.badge}</span>
                      )}

                      {/* Header block with visual title */}
                      <div className="listing-card-header">
                        <div className="title-block">
                          <span className="listing-category-label">
                            {item.category || item.type || 'Custom Package'}
                          </span>
                          <h3 className="listing-title">{item.name || item.title}</h3>
                          
                          {/* Location for hotels */}
                          {item.location && (
                            <div className="listing-location">
                              <MapPin size={12} />
                              <span>{item.location}</span>
                            </div>
                          )}

                          {/* Route for itineraries */}
                          {item.route && (
                            <div className="listing-route">
                              <Compass size={13} />
                              <span><strong>Route:</strong> {item.route}</span>
                            </div>
                          )}
                        </div>

                        {/* Price Area */}
                        <div className="price-tag-block">
                          <span className="price-label">Rate</span>
                          <div className="price-amount" style={{ color: service.color }}>
                            {item.price || item.priceRange || (item.priceSelfDrive === 'N/A' ? item.priceChauffeur : item.priceSelfDrive)}
                          </div>
                          <span className="price-unit">{item.unit || '/ day'}</span>
                        </div>
                      </div>

                      {/* Description Body */}
                      <div className="listing-card-body">
                        <p className="listing-desc">{item.description || item.summary}</p>
                        
                        {/* Rating if exists */}
                        {item.rating && (
                          <div className="listing-rating">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={14}
                                fill={i < Math.floor(item.rating) ? 'var(--secondary)' : 'none'}
                                stroke={i < Math.floor(item.rating) ? 'var(--secondary)' : '#ccc'}
                              />
                            ))}
                            <span className="rating-num">({item.rating})</span>
                          </div>
                        )}

                        {/* Duration for tours */}
                        {item.duration && (
                          <div className="listing-duration-meta">
                            <Clock size={13} />
                            <span><strong>Duration:</strong> {item.duration}</span>
                          </div>
                        )}

                        {/* Vehicle Specs Grid if it exists */}
                        {item.specs && (
                          <div className="specs-grid">
                            {item.specs.engine && (
                              <div className="spec-item">
                                <Gauge size={13} />
                                <span>Engine: {item.specs.engine}</span>
                              </div>
                            )}
                            {item.specs.seats && (
                              <div className="spec-item">
                                <Users size={13} />
                                <span>{item.specs.seats}</span>
                              </div>
                            )}
                            {item.specs.mileage && (
                              <div className="spec-item">
                                <Fuel size={13} />
                                <span>Mileage: {item.specs.mileage}</span>
                              </div>
                            )}
                            {item.specs.luggage && (
                              <div className="spec-item">
                                <Info size={13} />
                                <span>Luggage: {item.specs.luggage}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Features or Highlights list */}
                        {(item.features || item.highlights || item.includes) && (
                          <div className="features-list-block">
                            <h4 className="features-title">Highlights & Details</h4>
                            <div className="features-bullet-grid">
                              {(item.features || item.highlights || item.includes).slice(0, 4).map((feat, i) => (
                                <div key={i} className="bullet-item">
                                  <CheckCircle size={12} className="bullet-icon" style={{ color: service.color }} />
                                  <span>{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Days Preview for itineraries */}
                        {item.days && (
                          <div className="itinerary-days-preview">
                            <h4 className="features-title">Itinerary Route Preview</h4>
                            <div className="days-flow">
                              {item.days.slice(0, 4).map((d, index) => (
                                <div key={index} className="flow-step">
                                  <span className="flow-day">{d.day}:</span>
                                  <span className="flow-text">{d.title}</span>
                                </div>
                              ))}
                              {item.days.length > 4 && (
                                <div className="flow-more" style={{ color: service.color }}>
                                  + {item.days.length - 4} more travel days (customisable)
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Card Action footer */}
                      <div className="listing-card-footer">
                        <button
                          onClick={() => handleBookNow(item.name || item.title)}
                          className="btn-select-item"
                          style={{ background: `${service.color}10`, color: service.color }}
                        >
                          <span>Select & Enquire</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right side: Tailored Reservation / Customizer Inquiry Form */}
            <div className="svc-sidebar-col">
              <div className="booking-form-card" id="booking-form-section" style={{ borderTop: `5px solid ${service.color}` }}>
                {isSubmitted ? (
                  <div className="booking-success text-center">
                    <div className="success-icon-wrap" style={{ background: `${service.color}15`, color: service.color }}>
                      <CalendarCheck size={40} />
                    </div>
                    <h3 className="success-title">Inquiry Sent Successfully!</h3>
                    <p className="success-msg">
                      Thank you, <strong>{formData.name}</strong>. We have received your booking inquiry for <strong>{formData.selectedItem || service.title}</strong>.
                    </p>
                    <p className="success-sub">
                      One of our travel specialists will reach out to you within the next 12 hours via email (<em>{formData.email}</em>) or phone with a customized proposal.
                    </p>
                    
                    <div className="success-contact-box">
                      <p className="box-title">Need Urgent Assistance?</p>
                      <a href="tel:+94713850594" className="contact-row">
                        <Phone size={14} /><span>+94 71 385 0594 (WhatsApp)</span>
                      </a>
                    </div>
                    
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="btn-primary" 
                      style={{ width: '100%', background: service.color, border: 'none' }}
                    >
                      Make Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="booking-form">
                    <div className="form-header">
                      <Sparkles size={20} style={{ color: service.color }} />
                      <h3 className="form-title">Booking Inquiry</h3>
                      <p className="form-subtitle">Submit details to receive a personalized quote & check availability.</p>
                    </div>

                    {/* Select Item dropdown */}
                    <div className="form-group">
                      <label className="form-label">Service / Option Selected</label>
                      <div className="select-wrap">
                        <select
                          name="selectedItem"
                          value={formData.selectedItem}
                          onChange={handleInputChange}
                          className="form-input select-input"
                          required
                        >
                          <option value="">-- Choose Option --</option>
                          {listings.map(item => (
                            <option key={item.id} value={item.name || item.title}>
                              {item.name || item.title}
                            </option>
                          ))}
                          <option value="Custom / Other">Custom / General Inquiry</option>
                        </select>
                        <ChevronDown size={16} className="select-arrow" />
                      </div>
                    </div>

                    {/* Specific Vehicle Option */}
                    {serviceId === 'car-rental' && (
                      <div className="form-group">
                        <label className="form-label">Rental Mode</label>
                        <div className="radio-group-toggle">
                          <label className={`radio-label ${formData.driverOption === 'self-drive' ? 'selected' : ''}`}>
                            <input
                              type="radio"
                              name="driverOption"
                              value="self-drive"
                              checked={formData.driverOption === 'self-drive'}
                              onChange={handleInputChange}
                            />
                            <span>Self-Drive</span>
                          </label>
                          <label className={`radio-label ${formData.driverOption === 'chauffeur' ? 'selected' : ''}`}>
                            <input
                              type="radio"
                              name="driverOption"
                              value="chauffeur"
                              checked={formData.driverOption === 'chauffeur'}
                              onChange={handleInputChange}
                            />
                            <span>With Driver</span>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Bike Rental driver license confirmation */}
                    {serviceId === 'bike-rental' && (
                      <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                          <input
                            type="checkbox"
                            name="licenseConfirm"
                            checked={formData.licenseConfirm}
                            onChange={handleInputChange}
                            required
                          />
                          <span className="checkbox-text">
                            I confirm I have a valid International Driving Permit (IDP) or local temporary license to ride in Sri Lanka.
                          </span>
                        </label>
                      </div>
                    )}

                    {/* Date Inputs */}
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          {serviceId.includes('rental') ? 'Pick-up Date' : serviceId.includes('hotel') ? 'Check-in Date' : 'Travel Date'}
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>

                      {/* End date for rentals/hotels */}
                      {(serviceId.includes('rental') || serviceId.includes('hotel')) && (
                        <div className="form-group">
                          <label className="form-label">
                            {serviceId.includes('hotel') ? 'Check-out Date' : 'Drop-off Date'}
                          </label>
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleInputChange}
                            className="form-input"
                            required
                          />
                        </div>
                      )}
                    </div>

                    {/* Number of guests / items */}
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          {serviceId.includes('rental') ? 'Quantity Needed' : 'Number of Guests'}
                        </label>
                        <select
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleInputChange}
                          className="form-input"
                        >
                          {[1, 2, 3, 4, 5, '6+'].map(val => (
                            <option key={val} value={val}>{val}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-divider" />

                    {/* Contact Details */}
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="name@example.com"
                          className="form-input"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 234 5678"
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Special Requests / Requirements</label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleInputChange}
                        placeholder="E.g., hotel star preference, child seat needed, custom destinations, luggage details..."
                        className="form-input form-textarea"
                        rows={3}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-submit-booking"
                      style={{ background: service.color }}
                    >
                      <span>Submit Booking Request</span>
                      <ArrowRight size={16} />
                    </button>

                    <div className="form-secure-note">
                      <Shield size={12} />
                      <span>Your personal information is secure and encrypted.</span>
                    </div>
                  </form>
                )}
              </div>

              {/* Sidebar FAQ block */}
              <div className="faq-sidebar-card">
                <h4 className="faq-title">
                  <HelpCircle size={15} />
                  <span>Frequently Asked Questions</span>
                </h4>
                <div className="faq-item">
                  <h5 className="faq-q">Are helmets included?</h5>
                  <p className="faq-a">Yes, all bike rentals include two high-quality helmets conforming to safety regulations at no extra cost.</p>
                </div>
                <div className="faq-item">
                  <h5 className="faq-q">What is the insurance policy?</h5>
                  <p className="faq-a">All vehicle rentals include standard third-party insurance. We offer full comprehensive collision damage waivers at booking.</p>
                </div>
                <div className="faq-item">
                  <h5 className="faq-q">Can I modify an itinerary?</h5>
                  <p className="faq-a">Absolutely. All itineraries are starting points and can be completely tailored to your pace, budget, and stops.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Styled JSX Stylesheet */}
      <style>{`
        .svc-page-root {
          font-family: var(--font-sans);
          background-color: #faf9f6;
          padding-bottom: 5rem;
        }

        /* Hero Banner */
        .svc-hero {
          position: relative;
          background: linear-gradient(135deg, var(--svc-primary) 0%, rgba(18,60,48,0.85) 100%);
          padding: 8rem 0 5rem;
          color: #fff;
          overflow: hidden;
        }

        .svc-hero-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: radial-gradient(circle at 80% 20%, rgba(255,255,255,0.06) 0%, transparent 50%);
        }

        .svc-hero-container {
          position: relative;
          z-index: 1;
        }

        .svc-hero-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 0.35rem 1rem;
          border-radius: 50px;
          margin-bottom: 1.25rem;
        }

        .svc-hero-title {
          font-family: var(--font-serif);
          font-size: 3.5rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 0.8rem;
          letter-spacing: -0.5px;
        }

        .svc-hero-subtitle {
          font-size: 1.2rem;
          color: rgba(250, 249, 245, 0.8);
          max-width: 600px;
          line-height: 1.6;
        }

        /* Breadcrumb Bar */
        .svc-breadcrumb-bar {
          background-color: #fff;
          border-bottom: 1px solid rgba(18,60,48,0.08);
          padding: 0.95rem 0;
          font-size: 0.82rem;
          font-weight: 550;
        }

        .svc-breadcrumb-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .btn-back {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          background: none;
          border: none;
          color: var(--primary);
          font-family: var(--font-sans);
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .btn-back:hover { transform: translateX(-2px); color: var(--secondary); }

        .breadcrumb-path {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--text-muted);
        }
        .breadcrumb-path a { color: var(--text-muted); text-decoration: none; }
        .breadcrumb-path a:hover { color: var(--primary); }
        .bc-separator { color: #ccc; }
        .bc-active { color: var(--primary); font-weight: 700; }

        /* Main Section Layout */
        .svc-main-section {
          padding: 3rem 0;
        }

        .svc-layout-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 2.2rem;
          align-items: start;
        }

        /* Intro Card */
        .svc-intro-card {
          background-color: #fff;
          border-radius: 20px;
          padding: 2.25rem;
          box-shadow: 0 4px 20px rgba(18,60,48,0.03);
          border: 1px solid rgba(18,60,48,0.06);
          margin-bottom: 2rem;
        }

        .svc-section-title {
          font-family: var(--font-serif);
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .svc-intro-text {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.8;
          margin-bottom: 1.8rem;
        }

        .svc-core-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem 1.5rem;
        }

        .svc-core-feature-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--text-dark);
        }

        .feature-check {
          width: 24px; height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        /* Search and Filter Panel */
        .svc-filter-panel {
          background: #fff;
          border-radius: 16px;
          padding: 1.25rem 1.5rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(18,60,48,0.03);
          border: 1px solid rgba(18,60,48,0.06);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .svc-search-input {
          width: 100%;
          padding: 0.8rem 1.1rem;
          border-radius: 12px;
          border: 1px solid rgba(18,60,48,0.12);
          font-size: 0.88rem;
          font-weight: 550;
          color: var(--primary);
          outline: none;
          transition: border 0.2s;
        }
        .svc-search-input:focus {
          border-color: var(--svc-primary);
        }

        .filter-buttons {
          display: flex;
          gap: 0.55rem;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: #f4f3ef;
          border: 1px solid transparent;
          padding: 0.5rem 1.1rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .filter-btn:hover { background: #e9e8e2; color: var(--primary); }
        .filter-btn.active {
          background: var(--svc-primary);
          color: #fff;
          box-shadow: 0 4px 12px rgba(18,60,48,0.15);
        }

        /* Listings Grid */
        .svc-listings-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .no-listings-card {
          background: #fff;
          border-radius: 16px;
          padding: 3rem 2rem;
          text-align: center;
          color: var(--text-muted);
          border: 1px dashed rgba(18,60,48,0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .listing-card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid rgba(18,60,48,0.06);
          box-shadow: 0 4px 20px rgba(18,60,48,0.03);
          padding: 1.85rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .listing-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(18,60,48,0.08);
        }

        .listing-badge {
          position: absolute;
          top: 0; right: 0;
          color: #fff;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 0.4rem 1.1rem;
          border-radius: 0 0 0 12px;
        }

        .listing-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          border-bottom: 1px solid rgba(18,60,48,0.07);
          padding-bottom: 1.25rem;
          margin-bottom: 1.25rem;
        }

        .listing-category-label {
          display: inline-block;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--secondary);
          margin-bottom: 0.4rem;
        }

        .listing-title {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
          line-height: 1.2;
          margin-bottom: 0.5rem;
        }

        .listing-location, .listing-route {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 550;
        }
        .listing-route { margin-top: 0.3rem; }

        .price-tag-block {
          text-align: right;
          flex-shrink: 0;
        }

        .price-label {
          font-size: 0.65rem;
          font-weight: 800;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 1px;
        }

        .price-amount {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 900;
          line-height: 1;
          margin: 0.2rem 0;
        }

        .price-unit {
          font-size: 0.72rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .listing-card-body {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }

        .listing-desc {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.65;
        }

        .listing-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .rating-num {
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--text-dark);
          margin-left: 0.3rem;
        }

        .listing-duration-meta {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.82rem;
          color: var(--text-dark);
          font-weight: 600;
        }

        .specs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.65rem;
          background: #fcfbfa;
          border-radius: 12px;
          padding: 0.85rem 1.1rem;
          border: 1px solid rgba(18,60,48,0.04);
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-dark);
        }

        .features-list-block {
          border-top: 1px solid rgba(18,60,48,0.06);
          padding-top: 1rem;
        }

        .features-title {
          font-size: 0.78rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--primary);
          margin-bottom: 0.7rem;
        }

        .features-bullet-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem 1rem;
        }

        .bullet-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .itinerary-days-preview {
          border-top: 1px solid rgba(18,60,48,0.06);
          padding-top: 1rem;
        }

        .days-flow {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          background: #fbfaf8;
          border-radius: 12px;
          padding: 0.85rem 1.1rem;
        }

        .flow-step {
          display: flex;
          gap: 0.55rem;
          font-size: 0.78rem;
          line-height: 1.4;
        }
        .flow-day {
          font-weight: 800;
          color: var(--secondary);
          flex-shrink: 0;
        }
        .flow-text {
          font-weight: 600;
          color: var(--text-dark);
        }
        .flow-more {
          font-size: 0.74rem;
          font-weight: 700;
          margin-top: 0.2rem;
        }

        .listing-card-footer {
          border-top: 1px solid rgba(18,60,48,0.06);
          padding-top: 1.1rem;
          margin-top: 0.5rem;
          display: flex;
          justify-content: flex-end;
        }

        .btn-select-item {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          border: none;
          padding: 0.65rem 1.25rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.25s, filter 0.25s;
        }
        .btn-select-item:hover {
          transform: translateY(-1px);
          filter: brightness(0.96);
        }

        /* Sidebar Column */
        .booking-form-card {
          background: #fff;
          border-radius: 20px;
          padding: 2.25rem 1.85rem;
          box-shadow: 0 8px 30px rgba(18,60,48,0.05);
          border: 1px solid rgba(18,60,48,0.06);
          position: sticky;
          top: 100px;
          margin-bottom: 2rem;
        }

        .form-header {
          margin-bottom: 1.5rem;
        }
        
        .form-title {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
          margin-top: 0.35rem;
          margin-bottom: 0.3rem;
        }

        .form-subtitle {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.4;
          font-weight: 550;
        }

        .form-group {
          margin-bottom: 1.1rem;
        }

        .form-label {
          display: block;
          font-size: 0.72rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--primary);
          margin-bottom: 0.4rem;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(18,60,48,0.12);
          font-size: 0.84rem;
          font-weight: 550;
          color: var(--text-dark);
          outline: none;
          background: #fff;
          font-family: var(--font-sans);
          transition: border-color 0.2s;
        }
        .form-input:focus {
          border-color: var(--svc-primary);
        }

        .select-wrap {
          position: relative;
        }
        .select-input {
          appearance: none;
          padding-right: 2.5rem;
        }
        .select-arrow {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          color: var(--text-muted);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .form-divider {
          height: 1px;
          background: rgba(18,60,48,0.08);
          margin: 1.25rem 0;
        }

        .form-textarea {
          resize: vertical;
          min-height: 80px;
        }

        .radio-group-toggle {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f4f3ef;
          border-radius: 10px;
          padding: 0.25rem;
          gap: 0.25rem;
        }

        .radio-label {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .radio-label input {
          display: none;
        }
        .radio-label.selected {
          background: #fff;
          color: var(--primary);
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }

        .checkbox-group {
          margin-top: 0.5rem;
        }

        .checkbox-label {
          display: flex;
          gap: 0.55rem;
          cursor: pointer;
          align-items: flex-start;
        }
        .checkbox-label input {
          margin-top: 2px;
          flex-shrink: 0;
        }
        .checkbox-text {
          font-size: 0.74rem;
          color: var(--text-muted);
          line-height: 1.4;
          font-weight: 550;
        }

        .btn-submit-booking {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          color: #fff;
          padding: 0.85rem;
          border-radius: 50px;
          border: none;
          font-size: 0.88rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.12);
          transition: transform 0.25s, box-shadow 0.25s, filter 0.25s;
          margin-top: 0.5rem;
        }
        .btn-submit-booking:hover {
          transform: translateY(-1px);
          filter: brightness(1.08);
          box-shadow: 0 6px 20px rgba(0,0,0,0.18);
        }

        .form-secure-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          font-size: 0.65rem;
          color: var(--text-muted);
          margin-top: 0.95rem;
          font-weight: 550;
        }

        /* Success screen */
        .booking-success {
          padding: 0.5rem 0;
          animation: scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes scaleUp {
          from { transform: scale(0.96); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .success-icon-wrap {
          width: 72px; height: 72px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }

        .success-title {
          font-family: var(--font-serif);
          font-size: 1.45rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 0.75rem;
          line-height: 1.2;
        }

        .success-msg {
          font-size: 0.88rem;
          color: var(--text-dark);
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }

        .success-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .success-contact-box {
          background: #fbfaf8;
          border: 1px solid rgba(18,60,48,0.06);
          border-radius: 12px;
          padding: 1.1rem;
          margin-bottom: 1.75rem;
        }

        .box-title {
          font-size: 0.74rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--primary);
          margin-bottom: 0.45rem;
        }

        .contact-row {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--secondary);
          font-weight: 750;
          font-size: 0.86rem;
          text-decoration: none;
        }

        /* FAQ Sidebar block */
        .faq-sidebar-card {
          background: #fff;
          border-radius: 20px;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(18,60,48,0.03);
          border: 1px solid rgba(18,60,48,0.06);
        }

        .faq-title {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-serif);
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 1.1rem;
          border-bottom: 1px solid rgba(18,60,48,0.06);
          padding-bottom: 0.65rem;
        }

        .faq-item {
          margin-bottom: 1rem;
        }
        .faq-item:last-child { margin-bottom: 0; }

        .faq-q {
          font-size: 0.8rem;
          font-weight: 800;
          color: var(--text-dark);
          margin-bottom: 0.3rem;
        }

        .faq-a {
          font-size: 0.74rem;
          color: var(--text-muted);
          line-height: 1.5;
          font-weight: 500;
        }

        /* Responsive Styles */
        @media (max-width: 1024px) {
          .svc-layout-grid {
            grid-template-columns: 1fr;
          }
          .booking-form-card {
            position: static;
          }
        }

        @media (max-width: 640px) {
          .svc-hero-title { font-size: 2.5rem; }
          .svc-intro-card { padding: 1.5rem; }
          .svc-core-features { grid-template-columns: 1fr; gap: 0.65rem; }
          .listing-card-header { flex-direction: column; gap: 0.75rem; }
          .price-tag-block { text-align: left; }
          .specs-grid, .features-bullet-grid { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>

    </div>
  );
}
