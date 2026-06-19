import React, { useState } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Awards from './components/Awards';
import InteractiveMap from './components/InteractiveMap';
import Itineraries from './components/Itineraries';
import TravelJournal from './components/TravelJournal';
import Footer from './components/Footer';
import CustomizerModal from './components/CustomizerModal';

export default function App() {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  const openCustomizer = () => setIsCustomizerOpen(true);
  const closeCustomizer = () => setIsCustomizerOpen(false);

  return (
    <div className="app-root">
      {/* Navigation */}
      <Navbar onOpenCustomizer={openCustomizer} />

      {/* Bespoke Tour Customizer Modal */}
      <CustomizerModal isOpen={isCustomizerOpen} onClose={closeCustomizer} />

      {/* Page Sections */}
      <main>
        <Hero onOpenCustomizer={openCustomizer} />
        <Awards />
        <InteractiveMap />
        <Itineraries onOpenCustomizer={openCustomizer} />
        <TravelJournal />
      </main>

      {/* Footer */}
      <Footer onOpenCustomizer={openCustomizer} />
    </div>
  );
}
