import React from 'react';
import { Award, ShieldCheck, Star } from 'lucide-react';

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
              <img 
                src="https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=600" 
                alt="Sigiriya Rock Fortress" 
                className="intro-img-sigiriya"
              />
              <div className="image-frame-decoration" />
            </div>
            
            <div className="intro-text-container">
              <span className="section-label">Bespoke Experiences</span>
              <h2 className="section-title">Magical Memories,<br />Bespoke Experiences</h2>
              <p className="intro-p">
                At Blue Lanka Tours, we believe travel should be deeply personal, immersive, and unforgettable. We specialize in curating bespoke, tailor-made itineraries that capture the soul of Sri Lanka. From the mist-covered hills of Kandy to the pristine shorelines of the south coast, we open doors to authentic local encounters.
              </p>
              <p className="intro-p">
                Whether you seek private wildlife safaris in Yala, cultural journeys through ancient UNESCO World Heritage sites, or luxury wellness retreats amidst tea plantations, our travel experts craft every detail around your desires.
              </p>
              <a href="#customizer" className="btn-outline">
                Learn More About Us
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

        .intro-img-sigiriya {
          width: 100%;
          border-radius: 20px;
          box-shadow: var(--card-shadow);
          display: block;
          position: relative;
          z-index: 2;
          filter: grayscale(10%) contrast(105%);
          transition: var(--transition-smooth);
        }

        .intro-img-sigiriya:hover {
          filter: grayscale(0%) contrast(100%);
          transform: scale(1.02);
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
        }

        .section-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--secondary);
          font-weight: 700;
          margin-bottom: 0.75rem;
        }

        .section-title {
          font-size: 2.8rem;
          color: var(--primary);
          line-height: 1.15;
          margin-bottom: 2rem;
          font-weight: 800;
        }

        .intro-p {
          font-size: 1rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }

        .award-gold {
          color: var(--secondary);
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
          
          .section-title {
            font-size: 2.2rem;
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
