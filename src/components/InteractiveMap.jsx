import React, { useState } from 'react';
import { MapPin, Clock, Calendar, ArrowRight } from 'lucide-react';

const DESTINATIONS = [
  {
    id: 'sigiriya',
    name: 'Sigiriya & Cultural Triangle',
    tagline: 'Ancient Kings & Sacred Temples',
    coordinates: { x: 175, y: 150 },
    image: 'https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=600',
    duration: '2-3 Days',
    bestTime: 'January to April',
    description: 'The heart of Sri Lanka\'s history. Scale the dramatic Sigiriya Rock Fortress, wander the ruins of Polonnaruwa, and explore Dambulla\'s mystical golden cave temples.',
    highlights: [
      'Climb the 1,200 steps to the Sigiriya summit',
      'See the ancient lion paw gate and frescoes',
      'Cycle through the ruins of Polonnaruwa',
      'Discover cave temple shrines in Dambulla'
    ]
  },
  {
    id: 'kandy',
    name: 'Kandy & Tea Estates',
    tagline: 'Misty Hills & Cultural Heritage',
    coordinates: { x: 170, y: 230 },
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600',
    duration: '2 Days',
    bestTime: 'December to April',
    description: 'Surrounded by lush green mountains and misty tea fields, Kandy is the spiritual capital. Home to the sacred Temple of the Tooth Relic and pristine botanical gardens.',
    highlights: [
      'Visit the Sacred Temple of the Tooth Relic',
      'Stroll around Kandy Lake at sunset',
      'Explore Royal Botanical Gardens of Peradeniya',
      'Observe traditional Kandyan dance performances'
    ]
  },
  {
    id: 'ella',
    name: 'Ella Highlands',
    tagline: 'Waterfalls, Hikes & Train Rides',
    coordinates: { x: 180, y: 290 },
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=600',
    duration: '3 Days',
    bestTime: 'January to May',
    description: 'A hiker\'s paradise. Ella offers dramatic mountain passes, infinite views through the Ella Gap, tea factory tours, and the iconic Nine Arch Bridge crossings.',
    highlights: [
      'Walk across the legendary Nine Arch Bridge',
      'Hike up Little Adam\'s Peak for sunrise',
      'Admire the cascade of Ravana Waterfalls',
      'Ride the scenic train from Kandy to Ella'
    ]
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    tagline: 'Wildlife Safaris & Leopard Territory',
    coordinates: { x: 210, y: 350 },
    image: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=600',
    duration: '1-2 Days',
    bestTime: 'February to June',
    description: 'A semi-arid scrub forest bordering the Indian Ocean, Yala boasts one of the highest densities of leopards in the world, alongside elephants, bears, and crocodiles.',
    highlights: [
      'Take a custom open-top 4x4 leopard safari',
      'Spot wild herds of Sri Lankan elephants',
      'Birdwatch around freshwater lagoons',
      'Camp in luxury eco-tented lodges'
    ]
  },
  {
    id: 'galle',
    name: 'Galle Fort & Coast',
    tagline: 'Colonial Architecture & Surf Beaches',
    coordinates: { x: 120, y: 360 },
    image: 'https://images.unsplash.com/photo-1563185387-3211516e87f7?q=80&w=600',
    duration: '2 Days',
    bestTime: 'November to April',
    description: 'A UNESCO World Heritage colonial fortress town. Walk the Dutch-era ramparts, explore cobblestone alleys filled with boutique shops, and unwind on southern surf beaches.',
    highlights: [
      'Walk the ramparts to the iconic Galle Lighthouse',
      'Shop and dine in vintage Dutch colonial mansions',
      'Watch stilt fishermen at Weligama bay',
      'Surf or relax at Mirissa and Hiriketiya beaches'
    ]
  },
  {
    id: 'colombo',
    name: 'Colombo Capital',
    tagline: 'Modern Skylines & Colonial Charms',
    coordinates: { x: 110, y: 280 },
    image: 'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?q=80&w=600',
    duration: '1-2 Days',
    bestTime: 'December to March',
    description: 'The lively metropolitan hub of the island. Colombo blends modern high-rises and trendy rooftop lounges with historical Dutch hospitals and sacred temples.',
    highlights: [
      'Stroll along the Galle Face Green ocean walk',
      'Explore Gangaramaya floating temple',
      'Shop at the historic Dutch Hospital complex',
      'Savor Sri Lankan street food (Kottu & Hoppers)'
    ]
  }
];

export default function InteractiveMap() {
  const [selectedDest, setSelectedDest] = useState(DESTINATIONS[0]);

  return (
    <section className="map-section" id="destinations">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-label">Interactive Map</span>
          <h2 className="section-title-alt">Chart Your Sri Lankan Adventure</h2>
          <p className="section-subtitle-text">
            Click on the map hotspots to preview destinations, travel durations, and curated experiences.
          </p>
        </div>

        <div className="map-layout-grid">
          {/* Map Area */}
          <div className="map-container-box glass-card">
            <svg 
              className="sri-lanka-svg" 
              viewBox="0 0 320 440" 
              width="100%" 
              height="100%"
            >
              {/* Soft shadows */}
              <path 
                className="map-outline shadow"
                d="M 160 30 C 230 130 265 240 220 350 C 190 410 145 420 115 370 C 65 270 95 130 160 30 Z"
                fill="rgba(18, 60, 48, 0.05)"
                filter="blur(8px)"
              />
              
              {/* Main Island Path */}
              <path 
                className="map-outline"
                d="M 160 30 C 230 130 265 240 220 350 C 190 410 145 420 115 370 C 65 270 95 130 160 30 Z"
                fill="#e6ebe8"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Connecting Routes (visual guides) */}
              <path 
                className="route-path"
                d="M 110 280 L 120 360 L 210 350 L 180 290 L 170 230 L 175 150 Z" 
                fill="none" 
                stroke="var(--secondary)" 
                strokeWidth="1.5" 
                strokeDasharray="4,4"
              />

              {/* Hotspots */}
              {DESTINATIONS.map((dest) => {
                const isSelected = dest.id === selectedDest.id;
                return (
                  <g 
                    key={dest.id} 
                    className="map-node"
                    onClick={() => setSelectedDest(dest)}
                  >
                    {/* Ring Pulse */}
                    <circle 
                      cx={dest.coordinates.x} 
                      cy={dest.coordinates.y} 
                      r={isSelected ? 16 : 8} 
                      className={`node-pulse ${isSelected ? 'active' : ''}`}
                    />
                    {/* Inner Circle */}
                    <circle 
                      cx={dest.coordinates.x} 
                      cy={dest.coordinates.y} 
                      r={isSelected ? 6 : 4} 
                      className={`node-inner ${isSelected ? 'active' : ''}`}
                    />
                    {/* Hover text label */}
                    <text 
                      x={dest.coordinates.x} 
                      y={dest.coordinates.y - 14} 
                      textAnchor="middle" 
                      className={`node-label-svg ${isSelected ? 'active' : ''}`}
                    >
                      {dest.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Details Card */}
          <div className="dest-details-card glass-card fade-in-anim" key={selectedDest.id}>
            <div 
              className="dest-image" 
              style={{ backgroundImage: `url(${selectedDest.image})` }}
            >
              <div className="dest-image-overlay" />
              <div className="dest-image-content">
                <span className="dest-lbl">{selectedDest.tagline}</span>
                <h3 className="dest-name">{selectedDest.name}</h3>
              </div>
            </div>
            
            <div className="dest-body">
              <div className="dest-meta-row">
                <div className="meta-item">
                  <Clock size={16} className="secondary-color" />
                  <div>
                    <span className="meta-lbl">Duration</span>
                    <span className="meta-val">{selectedDest.duration}</span>
                  </div>
                </div>
                <div className="meta-item">
                  <Calendar size={16} className="secondary-color" />
                  <div>
                    <span className="meta-lbl">Best Season</span>
                    <span className="meta-val">{selectedDest.bestTime}</span>
                  </div>
                </div>
              </div>

              <p className="dest-desc">{selectedDest.description}</p>

              <div className="dest-highlights-box">
                <h4 className="highlights-title">Key Experiences</h4>
                <ul className="highlights-list">
                  {selectedDest.highlights.map((hl, index) => (
                    <li key={index} className="highlight-item">
                      <MapPin size={12} className="accent-color" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#itineraries" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem' }}>
                <span>View Itineraries</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .map-section {
          padding: 6rem 0;
          background-color: #f0f4f1;
        }

        .section-title-alt {
          font-size: 3rem;
          color: var(--primary);
          margin-bottom: 0.75rem;
          font-weight: 800;
        }

        .section-subtitle-text {
          color: var(--text-muted);
          font-size: 1.05rem;
          max-width: 600px;
          margin: 0 auto 4rem;
        }

        .map-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 4rem;
          align-items: center;
        }

        .map-container-box {
          padding: 2rem;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg-white);
          height: 520px;
        }

        .sri-lanka-svg {
          max-height: 100%;
        }

        .map-outline {
          transition: var(--transition-smooth);
        }

        .map-node {
          cursor: pointer;
        }

        .node-pulse {
          fill: rgba(200, 156, 60, 0.2);
          stroke: var(--secondary);
          stroke-width: 1;
          transition: var(--transition-smooth);
        }

        .node-pulse.active {
          fill: rgba(229, 62, 62, 0.25);
          stroke: var(--accent);
          stroke-width: 1.5;
          animation: mapPulse 2s infinite;
        }

        @keyframes mapPulse {
          0% { r: 8; opacity: 1; }
          100% { r: 24; opacity: 0; }
        }

        .node-inner {
          fill: var(--primary);
          transition: var(--transition-smooth);
        }

        .node-inner.active {
          fill: var(--accent);
        }

        .node-label-svg {
          font-size: 8px;
          font-family: var(--font-sans);
          font-weight: 700;
          fill: var(--primary-dark);
          opacity: 0.4;
          transition: var(--transition-smooth);
          pointer-events: none;
        }

        .node-label-svg.active {
          font-size: 10px;
          fill: var(--accent);
          opacity: 1;
          font-weight: 800;
        }

        .map-node:hover .node-pulse {
          fill: rgba(200, 156, 60, 0.4);
          r: 18;
        }
        
        .map-node:hover .node-label-svg {
          opacity: 0.8;
          font-size: 9px;
        }

        /* Details Card */
        .dest-details-card {
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--bg-white);
          display: flex;
          flex-direction: column;
          height: 520px;
          animation: fadeIn 0.8s ease-out;
        }

        .dest-image {
          height: 180px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: flex-end;
          padding: 1.5rem;
        }

        .dest-image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 60, 48, 0.85) 0%, rgba(18, 60, 48, 0.1) 100%);
        }

        .dest-image-content {
          position: relative;
          z-index: 2;
          color: var(--bg-cream);
        }

        .dest-lbl {
          font-size: 0.75rem;
          color: var(--secondary-light);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 700;
          display: block;
          margin-bottom: 0.25rem;
        }

        .dest-name {
          font-size: 1.6rem;
          font-family: var(--font-serif);
          font-weight: 800;
        }

        .dest-body {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex: 1;
        }

        .dest-meta-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 1.25rem;
        }

        .meta-item {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .secondary-color {
          color: var(--secondary);
        }

        .accent-color {
          color: var(--accent);
        }

        .meta-lbl {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          display: block;
        }

        .meta-val {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary);
        }

        .dest-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .dest-highlights-box {
          background-color: var(--bg-cream);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1rem;
        }

        .highlights-title {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--primary);
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .highlights-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.4rem;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-dark);
        }

        /* Responsive */
        @media (max-width: 992px) {
          .map-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .map-container-box, .dest-details-card {
            height: 480px;
          }
        }
      `}</style>
    </section>
  );
}
