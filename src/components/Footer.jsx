import React, { useState } from 'react';
import { Mail, Phone, MapPin, Share2, Globe, PlayCircle, Send, Compass, ArrowRight } from 'lucide-react';

export default function Footer({ onOpenCustomizer }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="footer-root">
      {/* Nine Arch Bridge CTA Banner */}
      <div className="footer-banner-section">
        <div
          className="footer-banner"
          style={{
            backgroundImage: `linear-gradient(rgba(10,34,27,0.55), rgba(10,34,27,0.7)), url(https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=1920)`
          }}
        >
          <div className="container footer-banner-container">
            <span className="footer-banner-label">Begin Your Journey</span>
            <h2 className="footer-banner-title">
              Experience the Magic<br />
              <span className="footer-title-gold">of Sri Lanka</span>
            </h2>
            <p className="footer-banner-desc">
              From the misty highlands to sun-drenched shores, your perfect adventure awaits. Let our travel experts craft an experience as unique as you are.
            </p>
            <div className="footer-banner-btns">
              <button onClick={onOpenCustomizer} className="btn-primary footer-cta-btn">
                <Compass size={18} />
                <span>Design My Tour</span>
              </button>
              <a href="tel:+94771234567" className="btn-secondary">
                <Phone size={18} />
                <span>Call Our Experts</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="footer-main">
        <div className="container footer-main-container">
          {/* Column 1: Brand */}
          <div className="footer-col footer-brand-col">
            <div className="footer-logo">
              <div className="footer-logo-symbol">
                <Compass size={22} />
              </div>
              <div>
                <span className="footer-brand-name">BLUE LANKA</span>
                <span className="footer-brand-sub">TOURS</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Sri Lanka's premier bespoke travel agency, crafting extraordinary island experiences for discerning travelers since 2010.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon" aria-label="Instagram">
                <Share2 size={18} />
              </a>
              <a href="#" className="social-icon" aria-label="Facebook">
                <Globe size={18} />
              </a>
              <a href="#" className="social-icon" aria-label="YouTube">
                <PlayCircle size={18} />
              </a>
            </div>
            <div className="footer-contacts">
              <a href="tel:+94771234567" className="footer-contact-item">
                <Phone size={14} />
                <span>+94 77 123 4567</span>
              </a>
              <a href="mailto:info@bluelankatours.com" className="footer-contact-item">
                <Mail size={14} />
                <span>info@bluelankatours.com</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={14} />
                <span>17 Marine Drive, Colombo 03, Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* Column 2: Destinations */}
          <div className="footer-col">
            <h4 className="footer-col-title">Destinations</h4>
            <ul className="footer-links">
              {['Sigiriya & Cultural Triangle', 'Kandy & Hill Country', 'Ella & Highlands', 'Yala National Park', 'Galle Fort & Coast', 'Colombo City'].map(link => (
                <li key={link}>
                  <a href="#destinations" className="footer-link">
                    <ArrowRight size={12} className="footer-link-icon" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Tours */}
          <div className="footer-col">
            <h4 className="footer-col-title">Our Packages</h4>
            <ul className="footer-links">
              {['Signature Sri Lanka', 'Highland & Wildlife', 'Coastal Paradise', 'Bespoke Custom Tours', 'Honeymoon Escapes', 'Family Adventures'].map(link => (
                <li key={link}>
                  <a href="#itineraries" className="footer-link">
                    <ArrowRight size={12} className="footer-link-icon" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-col footer-newsletter-col">
            <h4 className="footer-col-title">Travel Inspiration</h4>
            <p className="newsletter-desc">
              Subscribe to our monthly journal for exclusive travel stories, seasonal tips, and special member offers.
            </p>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-input"
                />
                <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                  <Send size={15} />
                </button>
              </form>
            ) : (
              <div className="subscribed-msg">
                ✓ You're subscribed! First journal drops soon.
              </div>
            )}
            <div className="footer-trust-badges">
              <div className="trust-badge">
                <span className="badge-score">4.9★</span>
                <span className="badge-lbl">Trustpilot</span>
              </div>
              <div className="trust-badge">
                <span className="badge-score">Choice</span>
                <span className="badge-lbl">TripAdvisor</span>
              </div>
              <div className="trust-badge">
                <span className="badge-score">SLTDA</span>
                <span className="badge-lbl">Licensed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright">
            &copy; 2025 Blue Lanka Tours (Pvt) Ltd. All Rights Reserved.
          </p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-root {
          background-color: var(--primary-dark);
          color: rgba(250, 249, 245, 0.8);
        }

        /* Banner Section */
        .footer-banner-section {
          position: relative;
        }

        .footer-banner {
          min-height: 420px;
          background-size: cover;
          background-position: center 30%;
          background-attachment: fixed;
          display: flex;
          align-items: center;
        }

        .footer-banner-container {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .footer-banner-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 4px;
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
          display: block;
        }

        .footer-banner-title {
          font-size: 3.5rem;
          color: var(--bg-cream);
          margin-bottom: 1rem;
          line-height: 1.15;
        }

        .footer-title-gold {
          color: var(--secondary-light);
        }

        .footer-banner-desc {
          font-size: 1rem;
          color: rgba(250, 249, 245, 0.75);
          max-width: 560px;
          margin: 0 auto 2.5rem;
          line-height: 1.7;
        }

        .footer-banner-btns {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .footer-cta-btn {
          animation: pulseGlow 2s infinite;
        }

        /* Main Footer */
        .footer-main {
          background-color: var(--primary-dark);
          padding: 5rem 0;
          border-top: 1px solid rgba(250, 249, 245, 0.06);
        }

        .footer-main-container {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.3fr;
          gap: 3.5rem;
        }

        /* Brand Column */
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .footer-logo-symbol {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background-color: var(--secondary);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(200, 156, 60, 0.3);
        }

        .footer-brand-name {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--bg-cream);
          letter-spacing: 1px;
          line-height: 1;
        }

        .footer-brand-sub {
          display: block;
          font-size: 0.55rem;
          color: var(--secondary);
          letter-spacing: 4px;
          font-weight: 700;
          margin-top: 2px;
        }

        .footer-brand-desc {
          font-size: 0.85rem;
          color: rgba(250, 249, 245, 0.55);
          line-height: 1.65;
          margin-bottom: 1.5rem;
        }

        .footer-social {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(250, 249, 245, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(250, 249, 245, 0.65);
          transition: var(--transition-fast);
        }

        .social-icon:hover {
          background-color: var(--secondary);
          border-color: var(--secondary);
          color: var(--primary);
        }

        .footer-contacts {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.82rem;
          color: rgba(250, 249, 245, 0.55);
          transition: var(--transition-fast);
        }

        .footer-contact-item:hover {
          color: var(--secondary-light);
        }

        /* Links columns */
        .footer-col-title {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--secondary);
          margin-bottom: 1.5rem;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: rgba(250, 249, 245, 0.55);
          transition: var(--transition-fast);
        }

        .footer-link:hover {
          color: var(--bg-cream);
          padding-left: 4px;
        }

        .footer-link-icon {
          flex-shrink: 0;
          opacity: 0.5;
        }

        /* Newsletter */
        .newsletter-desc {
          font-size: 0.85rem;
          color: rgba(250, 249, 245, 0.55);
          margin-bottom: 1.25rem;
          line-height: 1.65;
        }

        .newsletter-form {
          display: flex;
          background-color: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(250, 249, 245, 0.1);
          border-radius: 50px;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        .newsletter-input {
          flex: 1;
          background: none;
          border: none;
          outline: none;
          padding: 0.75rem 1.25rem;
          color: var(--bg-cream);
          font-family: var(--font-sans);
          font-size: 0.85rem;
        }

        .newsletter-input::placeholder {
          color: rgba(250, 249, 245, 0.35);
        }

        .newsletter-btn {
          background-color: var(--secondary);
          color: var(--primary);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin: 2px;
          font-weight: 700;
          transition: var(--transition-fast);
        }

        .newsletter-btn:hover {
          background-color: var(--secondary-light);
        }

        .subscribed-msg {
          font-size: 0.85rem;
          color: #6ee7b7;
          font-weight: 700;
          padding: 0.75rem;
          background-color: rgba(110, 231, 183, 0.1);
          border-radius: 10px;
          margin-bottom: 1.5rem;
        }

        .footer-trust-badges {
          display: flex;
          gap: 0.75rem;
        }

        .trust-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(250, 249, 245, 0.1);
          border-radius: 8px;
          padding: 0.5rem 0.75rem;
          flex: 1;
        }

        .badge-score {
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--secondary);
        }

        .badge-lbl {
          font-size: 0.6rem;
          color: rgba(250, 249, 245, 0.45);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 2px;
        }

        /* Footer Bottom */
        .footer-bottom {
          background-color: rgba(0, 0, 0, 0.2);
          border-top: 1px solid rgba(250, 249, 245, 0.06);
          padding: 1.25rem 0;
        }

        .footer-bottom-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright {
          font-size: 0.8rem;
          color: rgba(250, 249, 245, 0.4);
        }

        .legal-links {
          display: flex;
          gap: 1.5rem;
        }

        .legal-links a {
          font-size: 0.78rem;
          color: rgba(250, 249, 245, 0.4);
        }

        .legal-links a:hover {
          color: var(--secondary);
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .footer-main-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .footer-banner-title {
            font-size: 2.5rem;
          }

          .footer-main-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .footer-bottom-container {
            flex-direction: column;
            text-align: center;
          }

          .footer-banner {
            background-attachment: scroll;
          }
        }
      `}</style>
    </footer>
  );
}
