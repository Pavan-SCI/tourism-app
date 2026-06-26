import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, Star } from 'lucide-react';

const SLIDESHOW_IMAGES = [
  { src: '/images/slid show/sigiriya.jpeg', alt: 'Sigiriya Rock Fortress' },
  { src: '/images/slid show/aliya.jpeg', alt: 'Elephant in Sri Lanka' },
  { src: '/images/slid show/beach.jpeg', alt: 'Tropical Beach' },
  { src: '/images/slid show/boat.jpeg', alt: 'Scenic Boat Ride' },
  { src: '/images/slid show/dambulla.jpeg', alt: 'Dambulla Cave Temple' },
  { src: '/images/slid show/ella train.jpeg', alt: 'Ella Scenic Train' },
  { src: '/images/slid show/galle light house.jpeg', alt: 'Galle Lighthouse' },
  { src: '/images/slid show/galle town.jpeg', alt: 'Galle Fort Town' },
  { src: '/images/slid show/kandy.jpeg', alt: 'Kandy Lake' },
  { src: '/images/slid show/yala.jpg', alt: 'Yala National Park Safari' }
];

const AWARDS_DATA = [
  {
    icon: <Award size={36} className="award-gold" />,
    title: 'Traveler\'s Choice',
    subtitle: 'TripAdvisor 2024',
    desc: 'Top 10% of Attractions Worldwide'
  },
  {
    icon: <Star size={36} className="award-gold" />,
    title: 'Rated 4.9 / 5.0',
    subtitle: 'Trustpilot Reviews',
    desc: 'Based on 1,500+ Client Testimonials'
  },
  {
    icon: <ShieldCheck size={36} className="award-gold" />,
    title: 'Accredited Member',
    subtitle: 'SLTDA Licensed',
    desc: 'Sri Lanka Tourism Development Authority'
  },
  {
    icon: <Award size={36} className="award-gold" />,
    title: 'Best Bespoke Agent',
    subtitle: 'SATA Awards 2023',
    desc: 'South Asian Travel Awards Winner'
  }
];

export default function Awards() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDESHOW_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="awards-section" id="about">
      <div className="container">
        {/* Intro part matching the image */}
        <div className="intro-block">
          <div className="awards-laurels">
            {AWARDS_DATA.map((item, idx) => (
              <div className="laurel-item" key={idx}>
                <div className="laurel-icon-wrapper">
                  {item.icon}
                </div>
                <h4 className="laurel-title">{item.title}</h4>
                <p className="laurel-subtitle">{item.subtitle}</p>
                <p className="laurel-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="divider-line" />

          <div className="intro-content-grid">
            <div className="intro-image-container">
              <div className="slideshow-wrapper">
                {SLIDESHOW_IMAGES.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img.src} 
                    alt={img.alt} 
                    className={`slideshow-img ${idx === currentSlide ? 'active' : ''}`}
                  />
                ))}
              </div>
              <div className="image-frame-decoration" />
              <div className="slideshow-indicators">
                {SLIDESHOW_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    className={`indicator-dot ${idx === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
            
            <div className="intro-text-container">
              <span className="section-label">Pearl of the Indian Ocean</span>
              <h2 className="srilanka-title">Why Visit <span className="srilanka-title-gold">Sri Lanka?</span></h2>
              <p className="srilanka-lead">
                A tropical island paradise where ancient heritage, breathtaking landscapes, rich wildlife, and legendary warm hospitality converge — all within a few hours of each other.
              </p>

              {/* Feature Highlight Cards */}
              <div className="srilanka-cards">
                <div className="srilanka-card">
                  <div className="srilanka-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                  </div>
                  <div>
                    <h4 className="srilanka-card-title">Ancient Heritage</h4>
                    <p className="srilanka-card-desc">Sigiriya, Kandy &amp; Anuradhapura — 2,500 years of living history.</p>
                  </div>
                </div>

                <div className="srilanka-card">
                  <div className="srilanka-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  </div>
                  <div>
                    <h4 className="srilanka-card-title">Wildlife Safaris</h4>
                    <p className="srilanka-card-desc">Leopards, elephants &amp; blue whales in Yala, Udawalawe &amp; Wilpattu.</p>
                  </div>
                </div>

                <div className="srilanka-card">
                  <div className="srilanka-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l4-8 4 4 4-6 4 10"/></svg>
                  </div>
                  <div>
                    <h4 className="srilanka-card-title">Adventure &amp; Beaches</h4>
                    <p className="srilanka-card-desc">Surf, dive, trek or unwind — misty highlands to golden coasts.</p>
                  </div>
                </div>

                <div className="srilanka-card">
                  <div className="srilanka-card-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </div>
                  <div>
                    <h4 className="srilanka-card-title">Culture &amp; Cuisine</h4>
                    <p className="srilanka-card-desc">Buddhist, Hindu &amp; colonial heritage with world-renowned spice cuisine.</p>
                  </div>
                </div>
              </div>

              {/* Additional Highlights — 4 stat cards */}
              <div className="highlights-grid">
                <div className="highlight-card">
                  <span className="highlight-emoji">🏝️</span>
                  <div className="highlight-info">
                    <span className="highlight-stat">1,340 km</span>
                    <span className="highlight-desc">of Stunning Coastline</span>
                  </div>
                </div>
                <div className="highlight-card">
                  <span className="highlight-emoji">🏛️</span>
                  <div className="highlight-info">
                    <span className="highlight-stat">8 Sites</span>
                    <span className="highlight-desc">UNESCO World Heritage</span>
                  </div>
                </div>
                <div className="highlight-card">
                  <span className="highlight-emoji">🐘</span>
                  <div className="highlight-info">
                    <span className="highlight-stat">26 Parks</span>
                    <span className="highlight-desc">National Parks &amp; Wildlife Reserves</span>
                  </div>
                </div>
                <div className="highlight-card">
                  <span className="highlight-emoji">😊</span>
                  <div className="highlight-info">
                    <span className="highlight-stat">Millions</span>
                    <span className="highlight-desc">of Happy Visitors Worldwide</span>
                  </div>
                </div>
              </div>

              <p className="srilanka-tagline">
                In one day — sunrise over misty mountains, ancient ruins at noon, wildlife in the afternoon, and a tropical sunset on the beach.
              </p>

              <a href="#itineraries" className="btn-primary srilanka-cta">
                Explore Our Journeys
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .awards-section {
          padding: 5rem 0 7rem;
          background-color: var(--bg-cream);
          position: relative;
        }

        .awards-laurels {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-bottom: 5rem;
          text-align: center;
        }

        .laurel-item {
          padding: 1.5rem;
          transition: var(--transition-smooth);
        }

        .laurel-item:hover {
          transform: translateY(-5px);
        }

        .laurel-icon-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(200, 156, 60, 0.08);
          border: 1px solid rgba(200, 156, 60, 0.2);
          margin-bottom: 1.25rem;
          color: var(--secondary);
          position: relative;
        }

        .laurel-icon-wrapper::before, .laurel-icon-wrapper::after {
          content: '';
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          border: 1px dashed rgba(200, 156, 60, 0.15);
          top: -6px;
          left: -6px;
        }

        .laurel-title {
          font-size: 1.05rem;
          font-family: var(--font-sans);
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.25rem;
        }

        .laurel-subtitle {
          font-size: 0.85rem;
          font-family: var(--font-serif);
          font-weight: 600;
          color: var(--secondary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .laurel-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .divider-line {
          height: 1px;
          background: linear-gradient(to right, rgba(18,60,48,0) 0%, rgba(18,60,48,0.1) 20%, rgba(18,60,48,0.1) 80%, rgba(18,60,48,0) 100%);
          margin: 4rem 0 6rem;
        }

        /* Intro Layout style */
        .intro-content-grid {
          display: grid;
          grid-template-columns: 1.1fr 1.2fr;
          gap: 5rem;
          align-items: center;
        }

        .intro-image-container {
          position: relative;
        }

        .slideshow-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--card-shadow);
          z-index: 2;
          background-color: #000;
        }

        .slideshow-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 1s ease-in-out;
          filter: grayscale(10%) contrast(105%);
        }

        .slideshow-img.active {
          opacity: 1;
        }

        .slideshow-img:hover {
          filter: grayscale(0%) contrast(100%);
          transform: scale(1.02);
          transition: transform 0.6s ease-in-out, filter 0.6s ease-in-out;
        }

        .slideshow-indicators {
          position: absolute;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.5rem;
          z-index: 3;
        }

        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgba(250, 249, 245, 0.5);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator-dot.active {
          background-color: var(--secondary);
          width: 20px;
          border-radius: 4px;
        }

        .image-frame-decoration {
          position: absolute;
          top: -20px;
          left: -20px;
          width: calc(100% + 40px);
          height: calc(100% + 40px);
          border: 2px solid var(--secondary);
          opacity: 0.15;
          border-radius: 24px;
          z-index: 1;
          pointer-events: none;
        }

        .intro-text-container {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          overflow-y: auto;
          max-height: 520px;
          padding-right: 0.5rem;
          scrollbar-width: thin;
          scrollbar-color: var(--secondary) transparent;
        }

        .intro-text-container::-webkit-scrollbar {
          width: 4px;
        }

        .intro-text-container::-webkit-scrollbar-thumb {
          background: var(--secondary);
          border-radius: 4px;
        }

        .section-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--secondary);
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .srilanka-title {
          font-family: var(--font-serif);
          font-size: 2.4rem;
          color: var(--primary);
          line-height: 1.15;
          margin-bottom: 0.9rem;
          font-weight: 800;
        }

        .srilanka-title-gold {
          color: var(--secondary);
          font-style: italic;
        }

        .srilanka-lead {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          border-left: 3px solid var(--secondary);
          padding-left: 1rem;
        }

        /* Highlight cards */
        .srilanka-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.9rem;
          width: 100%;
          margin-bottom: 1.4rem;
        }

        .srilanka-card {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          background: rgba(18, 60, 48, 0.04);
          border: 1px solid rgba(18, 60, 48, 0.08);
          border-radius: 12px;
          padding: 0.85rem;
          transition: var(--transition-smooth);
        }

        .srilanka-card:hover {
          background: rgba(200, 156, 60, 0.07);
          border-color: rgba(200, 156, 60, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(18,60,48,0.06);
        }

        .srilanka-card-icon {
          width: 38px;
          height: 38px;
          min-width: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--primary), var(--primary-light));
          color: var(--secondary-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .srilanka-card-title {
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.2rem;
        }

        .srilanka-card-desc {
          font-size: 0.76rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Additional Highlights grid */
        .highlights-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          width: 100%;
          margin-bottom: 1.25rem;
        }

        .highlight-card {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);
          border-radius: 14px;
          padding: 0.85rem 1rem;
          transition: var(--transition-smooth);
          border: 1px solid rgba(250,249,245,0.06);
        }

        .highlight-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 28px rgba(18,60,48,0.2);
          border-color: rgba(200,156,60,0.4);
        }

        .highlight-emoji {
          font-size: 1.6rem;
          line-height: 1;
          flex-shrink: 0;
        }

        .highlight-info {
          display: flex;
          flex-direction: column;
        }

        .highlight-stat {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--secondary-light);
          line-height: 1.1;
        }

        .highlight-desc {
          font-size: 0.7rem;
          color: rgba(250,249,245,0.65);
          letter-spacing: 0.3px;
          line-height: 1.35;
          margin-top: 0.1rem;
        }

        /* Tagline */
        .srilanka-tagline {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 0.9rem;
          color: var(--primary);
          opacity: 0.7;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          text-align: center;
          width: 100%;
        }

        .srilanka-cta {
          align-self: flex-start;
        }

        .award-gold {
          color: var(--secondary);
        }

        .intro-p {
          font-size: 1rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        /* Mobile adjustments */
        @media (max-width: 992px) {
          .awards-laurels {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }
          
          .intro-content-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .intro-text-container {
            max-height: none;
            overflow-y: visible;
          }

          .srilanka-title {
            font-size: 2rem;
          }

          .srilanka-cards {
            grid-template-columns: 1fr;
          }

          .highlights-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .awards-laurels {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
