import React, { useState, useEffect } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Awards from './components/Awards';
import InteractiveMap from './components/InteractiveMap';
import Services from './components/Services';
import Itineraries from './components/Itineraries';
import TravelJournal from './components/TravelJournal';
import Footer from './components/Footer';
import CustomizerModal from './components/CustomizerModal';
import ServiceCategoryPage from './components/ServiceCategoryPage';

export default function App() {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [hash, setHash] = useState(window.location.hash);

  const openCustomizer = () => setIsCustomizerOpen(true);
  const closeCustomizer = () => setIsCustomizerOpen(false);

  // Synchronize hash updates and trigger instant scroll-to-top on route change
  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Handle scrolling to elements on home page mounts/navigation
  useEffect(() => {
    const isServiceRoute = hash.startsWith('#/services/');
    if (isServiceRoute) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (hash && hash !== '#/') {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  const isServiceRoute = hash.startsWith('#/services/');
  const activeServiceId = isServiceRoute ? hash.replace('#/services/', '') : null;

  return (
    <div className="app-root">
      {/* Navigation */}
      <Navbar onOpenCustomizer={openCustomizer} />

      {/* Bespoke Tour Customizer Modal */}
      <CustomizerModal isOpen={isCustomizerOpen} onClose={closeCustomizer} />

      {/* Page Sections */}
      <main>
        {isServiceRoute ? (
          <ServiceCategoryPage 
            serviceId={activeServiceId} 
            onBackToHome={() => {
              window.location.hash = '#services';
            }}
          />
        ) : (
          <>
            <Hero onOpenCustomizer={openCustomizer} />
            <Awards />
            <Services />
            <InteractiveMap />
            <Itineraries onOpenCustomizer={openCustomizer} />
            <TravelJournal />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onOpenCustomizer={openCustomizer} />
    </div>
  );
}
