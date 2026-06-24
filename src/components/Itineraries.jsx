import React, { useState } from 'react';
import { Clock, MapPin, Star, ArrowRight, Users, ChevronDown, ChevronUp } from 'lucide-react';

const ITINERARIES = [
  {
    id: 1,
    title: 'Signature Sri Lanka',
    subtitle: 'The Classic Island Circuit',
    duration: '10 Days',
    group: 'All Traveler Types',
    rating: 4.9,
    reviews: 248,
    priceFrom: '$1,450',
    image: 'https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=800',
    coverImg: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?q=80&w=800',
    destinations: ['Colombo', 'Sigiriya', 'Kandy', 'Ella', 'Galle'],
    highlights: [
      'Scale the ancient Sigiriya Rock Fortress',
      'Scenic train ride Kandy → Ella',
      'Walk the Nine Arch Bridge at sunrise',
      'Sunset at Galle Fort ramparts',
      'Spice garden tour in Matale'
    ],
    tag: 'Most Popular'
  },
  {
    id: 2,
    title: 'Highland & Wildlife',
    subtitle: 'Mountains, Tea & Leopards',
    duration: '12 Days',
    group: 'Adventure Seekers',
    rating: 4.8,
    reviews: 167,
    priceFrom: '$1,780',
    image: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=800',
    coverImg: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800',
    destinations: ['Kandy', 'Horton Plains', 'Ella', 'Yala', 'Mirissa'],
    highlights: [
      'Sunrise hike to Horton Plains & World\'s End',
      'Private leopard safari in Yala',
      'Tea factory visit in Nuwara Eliya',
      'Whale watching off Mirissa coast',
      'Adam\'s Peak pilgrimage at dawn'
    ],
    tag: 'Adventure'
  },
  {
    id: 3,
    title: 'Coastal Paradise',
    subtitle: 'Beaches, Surf & Blue Whales',
    duration: '8 Days',
    group: 'Beach Lovers',
    rating: 4.9,
    reviews: 142,
    priceFrom: '$1,280',
    image: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=80&w=800',
    coverImg: 'https://images.unsplash.com/photo-1563185387-3211516e87f7?q=80&w=800',
    destinations: ['Colombo', 'Bentota', 'Galle', 'Weligama', 'Tangalle'],
    highlights: [
      'Surf lesson in Weligama Bay',
      'Blue whale spotting off Mirissa',
      'Colonial Galle Fort walking tour',
      'Stilt fisherman photography',
      'Private beachfront villa stay'
    ],
    tag: 'Luxury'
  }
];

function ItineraryCard({ item, onOpenCustomizer }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="itinerary-card glass-card">
      <div
        className="card-image"
        style={{ backgroundImage: `url(${item.image})` }}
      >
        {item.tag && <span className="card-tag">{item.tag}</span>}
        <div className="card-img-overlay" />
        <div className="card-img-bottom">
          <div className="card-rating">
            <Star size={13} fill="var(--secondary)" color="var(--secondary)" />
            <span>{item.rating}</span>
            <span className="review-count">({item.reviews} reviews)</span>
          </div>
        </div>
      </div>

      <div className="card-body">
        <div className="card-meta-row">
          <div className="meta-chip">
            <Clock size={13} />
            <span>{item.duration}</span>
          </div>
          <div className="meta-chip">
            <Users size={13} />
            <span>{item.group}</span>
          </div>
        </div>

        <h3 className="card-title">{item.title}</h3>
        <p className="card-subtitle">{item.subtitle}</p>

        <div className="destinations-row">
          {item.destinations.map((dest, i) => (
            <React.Fragment key={i}>
              <span className="dest-chip">{dest}</span>
              {i < item.destinations.length - 1 && (
                <ArrowRight size={11} className="dest-arrow" />
              )}
            </React.Fragment>
          ))}
        </div>

        {isExpanded && (
          <ul className="highlights-ul fade-in-anim">
            {item.highlights.map((hl, i) => (
              <li key={i} className="highlight-li">
                <MapPin size={12} className="highlight-icon" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        )}

        <button
          className="expand-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span>{isExpanded ? 'Less Details' : 'View Highlights'}</span>
          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>

        <div className="card-footer-row">
          <div className="price-area">
            <span className="price-label">From</span>
            <span className="price-value">{item.priceFrom}</span>
            <span className="price-per">/person</span>
          </div>
          <button onClick={onOpenCustomizer} className="btn-primary card-cta">
            <span>Customize</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <style>{`
        .itinerary-card {
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--bg-white);
          transition: var(--transition-smooth);
          display: flex;
          flex-direction: column;
        }

        .itinerary-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--card-hover-shadow);
        }

        .card-image {
          height: 220px;
          background-size: cover;
          background-position: center;
          position: relative;
          overflow: hidden;
          transition: var(--transition-smooth);
        }

        .itinerary-card:hover .card-image {
          height: 235px;
        }

        .card-img-overlay {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: linear-gradient(to top, rgba(18,60,48,0.75) 0%, transparent 50%);
        }

        .card-tag {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: var(--secondary);
          color: var(--primary);
          padding: 0.25rem 0.85rem;
          border-radius: 50px;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          z-index: 2;
        }

        .card-img-bottom {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          z-index: 2;
        }

        .card-rating {
          display: flex;
          align-items: center;
          gap: 0.3rem;
          background-color: rgba(0,0,0,0.35);
          backdrop-filter: blur(6px);
          padding: 0.3rem 0.75rem;
          border-radius: 50px;
          color: var(--bg-cream);
          font-size: 0.8rem;
          font-weight: 700;
        }

        .review-count {
          font-size: 0.7rem;
          opacity: 0.75;
          font-weight: 500;
        }

        .card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .card-meta-row {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .meta-chip {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          background-color: var(--bg-cream);
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          border: 1px solid var(--border-color);
        }

        .card-title {
          font-size: 1.35rem;
          color: var(--primary);
          margin-bottom: 0.25rem;
        }

        .card-subtitle {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .destinations-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.3rem;
          margin-bottom: 1.25rem;
        }

        .dest-chip {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--primary);
          background-color: rgba(18, 60, 48, 0.05);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
        }

        .dest-arrow {
          color: var(--secondary);
        }

        .highlights-ul {
          list-style: none;
          margin-bottom: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .highlight-li {
          display: flex;
          gap: 0.5rem;
          align-items: flex-start;
          font-size: 0.82rem;
          color: var(--text-dark);
          font-weight: 600;
        }

        .highlight-icon {
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .expand-toggle {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1.25rem;
          align-self: flex-start;
          border-bottom: 1px dashed var(--secondary);
          padding-bottom: 2px;
        }

        .expand-toggle:hover {
          color: var(--secondary);
        }

        .card-footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
        }

        .price-area {
          display: flex;
          align-items: baseline;
          gap: 0.25rem;
        }

        .price-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .price-value {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--primary);
          font-family: var(--font-sans);
        }

        .price-per {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .card-cta {
          padding: 0.6rem 1.25rem;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
}

export default function Itineraries({ onOpenCustomizer }) {
  return (
    <section className="itineraries-section" id="itineraries">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-label">Curated Itineraries</span>
          <h2 className="section-title-main">Handcrafted Sri Lankan Journeys</h2>
          <p className="section-desc-main">
            Each tour package is meticulously curated by our local experts, balancing iconic highlights with authentic, off-the-beaten-track experiences.
          </p>
        </div>

        <div className="itineraries-grid">
          {ITINERARIES.map((item) => (
            <ItineraryCard key={item.id} item={item} onOpenCustomizer={onOpenCustomizer} />
          ))}
        </div>

        {/* Customizer CTA banner */}
        <div className="customizer-cta-banner">
          <div className="cta-banner-content">
            <div className="cta-text">
              <h3>Looking for an Exclusive Customized Tour?</h3>
              <p>Tell us your travel style, and we'll craft a bespoke itinerary just for you — free of charge.</p>
            </div>
            <button onClick={onOpenCustomizer} className="btn-primary cta-banner-btn">
              <span>Start Customizing</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .itineraries-section {
          padding: 7rem 0;
          background-color: var(--bg-cream);
        }

        .section-title-main {
          font-size: 3rem;
          color: var(--primary);
          margin-bottom: 0.75rem;
          font-weight: 800;
        }

        .section-desc-main {
          font-size: 1rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto 4rem;
        }

        .itineraries-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 4rem;
        }

        /* Customizer Banner */
        .customizer-cta-banner {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
          border-radius: 24px;
          padding: 3rem 4rem;
          position: relative;
          overflow: hidden;
        }

        .customizer-cta-banner::before {
          content: '';
          position: absolute;
          top: -40px;
          right: -40px;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: rgba(200, 156, 60, 0.08);
          pointer-events: none;
        }

        .customizer-cta-banner::after {
          content: '';
          position: absolute;
          bottom: -60px;
          left: 30%;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: rgba(200, 156, 60, 0.05);
          pointer-events: none;
        }

        .cta-banner-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          position: relative;
          z-index: 1;
        }

        .cta-text h3 {
          font-size: 1.9rem;
          color: var(--bg-cream);
          margin-bottom: 0.5rem;
        }

        .cta-text p {
          font-size: 0.95rem;
          color: rgba(250, 249, 245, 0.7);
        }

        .cta-banner-btn {
          background-color: var(--secondary);
          color: var(--primary);
          white-space: nowrap;
          font-weight: 800;
          border: 2px solid var(--secondary);
          flex-shrink: 0;
        }

        .cta-banner-btn:hover {
          background-color: transparent;
          color: var(--secondary);
        }

        @media (max-width: 992px) {
          .itineraries-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin-left: auto;
            margin-right: auto;
          }

          .cta-banner-content {
            flex-direction: column;
            text-align: center;
          }

          .customizer-cta-banner {
            padding: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
