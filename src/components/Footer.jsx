import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Compass, ArrowRight } from 'lucide-react';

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
              <a href="tel:+94713850594" className="btn-secondary">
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
                <img src="/images/logo.jpeg" alt="Reisenova Travels & Tours" className="logo-image" />
              </div>
              <div>
                <span className="footer-brand-name">REISENOVA</span>
                <span className="footer-brand-sub">TRAVELS & TOURS</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Sri Lanka's premier bespoke travel agency, crafting extraordinary island experiences for discerning travelers.
            </p>
            <div className="footer-social">
              <a href="https://wa.me/message/QMCEMTLUMR6QD1" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp" title="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="https://www.facebook.com/share/1BQPuACnCw/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook" title="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/reisenovatravelssrilanka?igsh=MTA5Z3BvbW0yZ2JpNg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram" title="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
            <div className="footer-contacts">
              <a href="tel:+94713850594" className="footer-contact-item">
                <Phone size={14} />
                <span>+94 71 385 0594</span>
              </a>
              <a href="mailto:reisenovatravels@gmail.com" className="footer-contact-item">
                <Mail size={14} />
                <span>reisenovatravels@gmail.com</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={14} />
                <span>Bentota, Sri Lanka</span>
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
            &copy; 2025 Reisenova Travels & Tours. All Rights Reserved.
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
          background-color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(200, 156, 60, 0.3);
          overflow: hidden;
        }

        .logo-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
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
