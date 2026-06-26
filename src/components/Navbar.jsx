import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, MapPin } from 'lucide-react';

export default function Navbar({ onOpenCustomizer }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
        {/* Top Info Bar */}
        <div className="top-bar">
          <div className="container top-bar-container">
            <div className="contact-info">
              <a href="tel:+94713850594" className="contact-link">
                <Phone size={14} />
                <span>+94 71 385 0594</span>
              </a>
              <a href="mailto:reisenovatravels@gmail.com" className="contact-link">
                <Mail size={14} />
                <span>reisenovatravels@gmail.com</span>
              </a>
            </div>
            <div className="top-bar-right">
              <a href="https://wa.me/message/QMCEMTLUMR6QD1" target="_blank" rel="noopener noreferrer" className="top-social-link" aria-label="WhatsApp">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="https://www.facebook.com/share/1BQPuACnCw/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="top-social-link" aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/reisenovatravelssrilanka?igsh=MTA5Z3BvbW0yZ2JpNg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="top-social-link" aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <span className="divider">|</span>
              <a href="#journal" className="top-link">Travel Journal</a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="main-nav">
          <div className="container nav-container">
            <a href="#/" className="logo-area">
              <div className="logo-symbol">
                <img src="/images/logo.jpeg" alt="Reisenova Travels & Tours" className="logo-image" />
              </div>
              <div className="logo-text">
                <span className="brand-name">REISENOVA</span>
                <span className="brand-tagline">TRAVELS & TOURS</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="desktop-menu">
              <a href="#about" className="menu-link">Who We Are</a>
              <a href="#services" className="menu-link">Our Services</a>
              <a href="#destinations" className="menu-link">Destinations</a>
              <a href="#itineraries" className="menu-link">Curated Itineraries</a>
              <a href="#journal" className="menu-link">Journal</a>
            </nav>

            <div className="nav-actions">
              <button onClick={onOpenCustomizer} className="btn-nav-cta">
                Plan Your Journey
              </button>
              <button 
                className="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)} />
      
      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="logo-area">
            <div className="logo-symbol" style={{ width: '32px', height: '32px' }}>
              <img src="/images/logo.jpeg" alt="Reisenova Travels & Tours" className="logo-image" />
            </div>
            <span className="brand-name" style={{ color: 'var(--primary)' }}>REISENOVA</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <div className="drawer-body">
          <nav className="mobile-nav-links">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Who We Are</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Our Services</a>
            <a href="#destinations" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Destinations</a>
            <a href="#itineraries" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Curated Itineraries</a>
            <a href="#journal" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Journal</a>
          </nav>
          <div className="drawer-divider" />
          <div className="drawer-contacts">
            <p>Ready to plan your adventure?</p>
            <a href="tel:+94713850594" className="drawer-contact-item">
              <Phone size={16} /> +94 71 385 0594
            </a>
            <a href="mailto:reisenovatravels@gmail.com" className="drawer-contact-item">
              <Mail size={16} /> reisenovatravels@gmail.com
            </a>
          </div>
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenCustomizer();
            }} 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '2rem', justifyContent: 'center' }}
          >
            Plan Your Journey
          </button>
        </div>
      </div>

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: var(--transition-smooth);
        }
        
        .top-bar {
          background-color: rgba(18, 60, 48, 0.95);
          color: rgba(250, 249, 245, 0.85);
          font-size: 0.75rem;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(250, 249, 245, 0.08);
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: var(--transition-smooth);
        }
        
        .top-bar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .contact-info {
          display: flex;
          gap: 1.5rem;
        }
        
        .contact-link {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        
        .contact-link:hover {
          color: var(--secondary);
        }
        
        .top-bar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .divider {
          color: rgba(250, 249, 245, 0.25);
        }
        
        .top-link:hover {
          color: var(--secondary);
        }
        
        .top-social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(250, 249, 245, 0.75);
          transition: color 0.2s, transform 0.2s;
        }
        .top-social-link:hover {
          color: var(--secondary);
          transform: translateY(-1px);
        }
        
        .main-nav {
          padding: 1.5rem 0;
          background: linear-gradient(to bottom, rgba(10, 34, 27, 0.8) 0%, rgba(10, 34, 27, 0) 100%);
          transition: var(--transition-smooth);
        }
        
        .navbar-header.scrolled {
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.08);
        }
        
        .navbar-header.scrolled .top-bar {
          margin-top: -30px;
          opacity: 0;
          pointer-events: none;
        }
        
        .navbar-header.scrolled .main-nav {
          padding: 0.85rem 0;
          background: rgba(18, 60, 48, 0.95);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border-bottom: 1px solid rgba(250, 249, 245, 0.08);
        }
        
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo-area {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--bg-cream);
        }
        
        .logo-symbol {
          background-color: #fff;
          width: 44px;
          height: 44px;
          border-radius: 50%;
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
        
        .spin-slow {
          animation: spin 20s linear infinite;
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .logo-text {
          display: flex;
          flex-direction: column;
        }
        
        .brand-name {
          font-family: var(--font-serif);
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: 1px;
          line-height: 1;
        }
        
        .brand-tagline {
          font-size: 0.6rem;
          letter-spacing: 4px;
          margin-top: 2px;
          color: var(--secondary-light);
          font-weight: 700;
        }
        
        .desktop-menu {
          display: flex;
          gap: 2.2rem;
        }
        
        .menu-link {
          color: var(--bg-cream);
          font-weight: 600;
          font-size: 0.9rem;
          letter-spacing: 0.5px;
          position: relative;
          padding: 0.25rem 0;
        }
        
        .menu-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--secondary);
          transition: var(--transition-fast);
        }
        
        .menu-link:hover {
          color: var(--secondary-light);
        }
        
        .menu-link:hover::after {
          width: 100%;
        }
        
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .btn-nav-cta {
          background-color: var(--secondary);
          color: var(--primary);
          font-weight: 700;
          padding: 0.7rem 1.5rem;
          border-radius: 50px;
          font-size: 0.85rem;
          box-shadow: 0 4px 15px rgba(200, 156, 60, 0.25);
          letter-spacing: 0.5px;
          border: 2px solid var(--secondary);
        }
        
        .btn-nav-cta:hover {
          background-color: transparent;
          color: var(--secondary);
          transform: translateY(-1px);
        }
        
        .navbar-header.scrolled .btn-nav-cta {
          background-color: var(--accent);
          color: var(--bg-white);
          border-color: var(--accent);
          box-shadow: 0 4px 15px rgba(229, 62, 62, 0.25);
        }
        
        .navbar-header.scrolled .btn-nav-cta:hover {
          background-color: transparent;
          color: var(--accent);
        }
        
        .mobile-menu-toggle {
          color: var(--bg-cream);
          display: none;
        }
        
        /* Mobile Drawer Drawer overlay & menu */
        .mobile-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(10, 34, 27, 0.6);
          backdrop-filter: blur(4px);
          z-index: 1100;
          opacity: 0;
          pointer-events: none;
          transition: var(--transition-smooth);
        }
        
        .mobile-drawer-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        
        .mobile-drawer {
          position: fixed;
          top: 0;
          right: -320px;
          width: 320px;
          height: 100%;
          background-color: var(--bg-cream);
          box-shadow: -10px 0 40px rgba(0, 0, 0, 0.15);
          z-index: 1200;
          display: flex;
          flex-direction: column;
          transition: var(--transition-smooth);
        }
        
        .mobile-drawer.open {
          right: 0;
        }
        
        .drawer-header {
          padding: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
        }
        
        .drawer-body {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          overflow-y: auto;
        }
        
        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .mob-link {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--primary);
        }
        
        .mob-link:hover {
          color: var(--secondary);
        }
        
        .drawer-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 2rem 0;
        }
        
        .drawer-contacts {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .drawer-contacts p {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }
        
        .drawer-contact-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
          color: var(--primary);
          font-size: 0.95rem;
        }
        
        /* Media Queries */
        @media (max-width: 992px) {
          .desktop-menu {
            display: none;
          }
          
          .mobile-menu-toggle {
            display: block;
          }
          
          .top-bar {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
