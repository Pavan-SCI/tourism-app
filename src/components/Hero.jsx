import React, { useState, useEffect } from 'react';
import { Compass, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?q=80&w=1920',
    title: 'Reisenova Travels & Tours',
    subtitle: 'Hallmark of Sri Lankan Travel',
    description: 'Immerse yourself in bespoke journeys designed around breathtaking wildlife, ancient heritage, and serene landscapes.'
  },
  {
    image: 'https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=1920',
    title: 'Magical Sigiriya',
    subtitle: 'Step Into Ancient Kingdoms',
    description: 'Ascend the legendary 5th-century palace fortress carved out of a massive monolithic column of rock.'
  },
  {
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=1920',
    title: 'Highland Railways',
    subtitle: 'The World\'s Most Scenic Train Journey',
    description: 'Wind through rolling emerald tea plantations, mist-shrouded peaks, and magnificent stone bridges.'
  },
  {
    image: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=80&w=1920',
    title: 'Tropical Coastlines',
    subtitle: 'Serene Beaches & Azure Waters',
    description: 'Relax under swaying palms on pristine golden sands, spot blue whales, and surf legendary breaks.'
  }
];

export default function Hero({ onOpenCustomizer }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="hero-section">
      {/* Background Slides */}
      <div className="hero-slider">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`hero-slide ${idx === currentIdx ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(rgba(10, 34, 27, 0.4), rgba(10, 34, 27, 0.7)), url(${slide.image})` }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="container hero-container">
        <div className="hero-content-box">
          <span className="hero-tagline fade-up-anim">{HERO_SLIDES[currentIdx].subtitle}</span>
          <h1 className="hero-title fade-up-anim">{HERO_SLIDES[currentIdx].title}</h1>
          <p className="hero-desc fade-up-anim">{HERO_SLIDES[currentIdx].description}</p>
          <div className="hero-btns fade-up-anim">
            <button onClick={onOpenCustomizer} className="btn-primary">
              <Compass size={18} />
              <span>Plan Your Journey</span>
            </button>
            <a href="#itineraries" className="btn-secondary">
              <Calendar size={18} />
              <span>Bespoke Experiences</span>
            </a>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <button className="slider-arrow prev" onClick={handlePrev} aria-label="Previous Slide">
        <ChevronLeft size={24} />
      </button>
      <button className="slider-arrow next" onClick={handleNext} aria-label="Next Slide">
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="hero-dots">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            className={`hero-dot ${idx === currentIdx ? 'active' : ''}`}
            onClick={() => setCurrentIdx(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <a href="#about" className="scroll-down">
        <div className="mouse">
          <div className="wheel" />
        </div>
        <span>Scroll Explore</span>
      </a>

      <style>{`
        .hero-section {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          color: var(--bg-cream);
          overflow: hidden;
        }

        .hero-slider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .hero-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
          z-index: 1;
        }

        .hero-slide.active {
          opacity: 1;
          z-index: 2;
          animation: kenBurns 20s infinite alternate;
        }

        .hero-container {
          position: relative;
          z-index: 10;
          width: 100%;
          display: flex;
          align-items: center;
          padding-top: 100px;
        }

        .hero-content-box {
          max-width: 680px;
          animation: fadeUp 1s ease-out;
        }

        .hero-tagline {
          font-size: 0.95rem;
          color: var(--secondary-light);
          text-transform: uppercase;
          letter-spacing: 4px;
          font-weight: 700;
          display: block;
          margin-bottom: 0.75rem;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-title {
          font-size: 4rem;
          font-family: var(--font-serif);
          font-weight: 900;
          margin-bottom: 1.5rem;
          line-height: 1.1;
          text-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
        }

        .hero-desc {
          font-size: 1.15rem;
          margin-bottom: 2.5rem;
          color: rgba(250, 249, 245, 0.9);
          text-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
          font-weight: 500;
          max-width: 580px;
        }

        .hero-btns {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        /* Arrows */
        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 15;
          background-color: rgba(18, 60, 48, 0.3);
          border: 1px solid rgba(250, 249, 245, 0.2);
          color: var(--bg-cream);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-smooth);
        }

        .slider-arrow:hover {
          background-color: var(--primary);
          border-color: var(--primary);
          color: var(--secondary-light);
        }

        .slider-arrow.prev {
          left: 2rem;
        }

        .slider-arrow.next {
          right: 2rem;
        }

        /* Dots */
        .hero-dots {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          display: flex;
          gap: 0.75rem;
        }

        .hero-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: rgba(250, 249, 245, 0.35);
          transition: var(--transition-smooth);
        }

        .hero-dot.active {
          background-color: var(--secondary);
          width: 28px;
          border-radius: 10px;
        }

        /* Scroll indicator */
        .scroll-down {
          position: absolute;
          bottom: 2rem;
          right: 3rem;
          z-index: 15;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.75rem;
          color: rgba(250, 249, 245, 0.7);
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 700;
        }

        .scroll-down:hover {
          color: var(--secondary-light);
        }

        .mouse {
          width: 24px;
          height: 38px;
          border: 2px solid rgba(250, 249, 245, 0.7);
          border-radius: 20px;
          position: relative;
        }

        .wheel {
          width: 4px;
          height: 8px;
          background-color: var(--secondary);
          border-radius: 2px;
          position: absolute;
          top: 6px;
          left: 50%;
          transform: translateX(-50%);
          animation: scrollWheel 2s infinite;
        }

        @keyframes scrollWheel {
          0% {
            opacity: 1;
            top: 6px;
          }
          100% {
            opacity: 0;
            top: 18px;
          }
        }

        /* Mobile Adjustments */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.6rem;
          }
          .hero-desc {
            font-size: 1rem;
          }
          .slider-arrow {
            display: none;
          }
          .scroll-down {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
