import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, Compass, Globe } from 'lucide-react';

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
              <a href="tel:+94771234567" className="contact-link">
                <Phone size={14} />
                <span>+94 77 123 4567</span>
              </a>
              <a href="mailto:info@bluelankatours.com" className="contact-link">
                <Mail size={14} />
                <span>info@bluelankatours.com</span>
              </a>
            </div>
            <div className="top-bar-right">
              <span className="lang-selector">
                <Globe size={14} />
                <span>English</span>
              </span>
              <span className="divider">|</span>
              <a href="#journal" className="top-link">Travel Journal</a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="main-nav">
          <div className="container nav-container">
            <a href="/" className="logo-area">
              <div className="logo-symbol">
                <Compass size={28} className="spin-slow" />
              </div>
              <div className="logo-text">
                <span className="brand-name">BLUE LANKA</span>
                <span className="brand-tagline">T O U R S</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="desktop-menu">
              <a href="#about" className="menu-link">Who We Are</a>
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
            <Compass size={24} className="primary-color" />
            <span className="brand-name" style={{ color: 'var(--primary)' }}>BLUE LANKA</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <div className="drawer-body">
          <nav className="mobile-nav-links">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Who We Are</a>
            <a href="#destinations" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Destinations</a>
            <a href="#itineraries" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Curated Itineraries</a>
            <a href="#journal" onClick={() => setIsMobileMenuOpen(false)} className="mob-link">Journal</a>
          </nav>
          <div className="drawer-divider" />
          <div className="drawer-contacts">
            <p>Ready to plan your adventure?</p>
            <a href="tel:+94771234567" className="drawer-contact-item">
              <Phone size={16} /> +94 77 123 4567
            </a>
            <a href="mailto:info@bluelankatours.com" className="drawer-contact-item">
              <Mail size={16} /> info@bluelankatours.com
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
        
        .lang-selector {
          display: flex;
          align-items: center;
          gap: 0.4rem;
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
          background-color: var(--secondary);
          color: var(--primary);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(200, 156, 60, 0.3);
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
