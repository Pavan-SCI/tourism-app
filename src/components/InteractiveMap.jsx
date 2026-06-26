import React, { useState } from 'react';
import { MapPin, Clock, Calendar, ArrowRight, Star } from 'lucide-react';

// Positions are percentage-based (left%, top%) relative to the Sri Lanka photo.
// Sri Lanka photo: roughly portrait orientation, north at top.
// Calibrated using known geographic positions on the island.
const DESTINATIONS = [
  {
    id: 'jaffna',
    name: 'Jaffna',
    tagline: 'Northern Heritage & Tamil Culture',
    pos: { left: '46%', top: '7%' },
    emoji: '🏛️',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600',
    bestTime: 'February to September',
    description: 'The cultural heart of Sri Lanka\'s north. Jaffna is a city of ancient temples, Dutch forts, lagoon-dotted peninsulas, and a deeply proud Tamil heritage that stretches back over two millennia.',
    highlights: [
      'Explore the Jaffna Fort and Dutch colonial ramparts',
      'Visit the sacred Nallur Kandaswamy Kovil temple',
      'Island-hop across the Jaffna lagoon',
      'Taste authentic Jaffna crab curry and fresh seafood',
    ]
  },
  {
    id: 'anuradhapura',
    name: 'Anuradhapura',
    tagline: 'Ancient Capital & Sacred Ruins',
    pos: { left: '44%', top: '26%' },
    emoji: '🏰',
    image: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=80&w=600',
    bestTime: 'January to April',
    description: 'One of the oldest continuously inhabited cities in the world. Anuradhapura is home to ancient Buddhist stupas, royal palaces, and sacred bodhi trees dating back to 288 BC — a UNESCO World Heritage treasure.',
    highlights: [
      'Visit the sacred Sri Maha Bodhi — oldest living tree',
      'Marvel at the Ruwanwelisaya stupa standing since 140 BC',
      'Explore Jetavanaramaya — once among world\'s tallest structures',
      'Cycle through extensive ancient ruins at dusk',
    ]
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    tagline: 'Lion Rock & Ancient Kingdom',
    pos: { left: '52%', top: '35%' },
    emoji: '🦁',
    image: 'https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=600',
    bestTime: 'January to April',
    description: 'An extraordinary 5th-century fortress palace rising 200 metres above the jungle. Sigiriya\'s summit reveals ancient frescoes, mirror walls, and panoramic views of the island — a true wonder of the ancient world.',
    highlights: [
      'Climb the 1,200 steps to the dramatic summit',
      'Admire the ancient Sigiriya maiden frescoes',
      'Explore the royal water gardens at the base',
      'Cycle to Dambulla Cave Temple nearby',
    ]
  },
  {
    id: 'kandy',
    name: 'Kandy',
    tagline: 'Sacred City & Tea Country',
    pos: { left: '48%', top: '50%' },
    emoji: '🍵',
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?q=80&w=600',
    bestTime: 'December to April',
    description: 'Nestled among emerald hills and terraced tea estates, Kandy is Sri Lanka\'s spiritual capital. Home to the sacred Temple of the Tooth Relic, tranquil botanical gardens, and the vibrant Esala Perahera festival.',
    highlights: [
      'Visit the sacred Temple of the Tooth Relic',
      'Stroll around Kandy Lake at golden hour',
      'Explore the Royal Botanical Gardens of Peradeniya',
      'Watch a traditional Kandyan cultural dance show',
    ]
  },
  {
    id: 'colombo',
    name: 'Colombo',
    tagline: 'Modern Capital & Colonial Charms',
    pos: { left: '26%', top: '60%' },
    emoji: '🌆',
    image: 'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?q=80&w=600',
    bestTime: 'December to March',
    description: 'A vibrant coastal metropolis where glittering skyscrapers meet colonial-era buildings, sacred temples, and bustling markets. Colombo is the beating heart of modern Sri Lanka with world-class dining and nightlife.',
    highlights: [
      'Walk the Galle Face Green oceanfront promenade',
      'Explore Gangaramaya floating temple complex',
      'Shop at the historic Dutch Hospital Precinct',
      'Savour Sri Lankan street food — Kottu and Hoppers',
    ]
  },
  {
    id: 'ella',
    name: 'Ella',
    tagline: 'Highland Paradise & Scenic Trains',
    pos: { left: '57%', top: '65%' },
    emoji: '🚂',
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=600',
    bestTime: 'January to May',
    description: 'A charming mountain village cloaked in mist and surrounded by rolling tea estates. Ella is famous for the world\'s most scenic train ride, dramatic hikes, waterfalls, and the iconic Nine Arch Bridge.',
    highlights: [
      'Cross the legendary Nine Arch Bridge at sunrise',
      'Hike Little Adam\'s Peak for panoramic highland views',
      'Take the scenic Kandy-to-Ella train journey',
      'Visit Ravana Waterfalls and Ravana Cave',
    ]
  },
  {
    id: 'yala',
    name: 'Yala',
    tagline: 'Wildlife Safaris & Leopard Territory',
    pos: { left: '66%', top: '77%' },
    emoji: '🐆',
    image: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=600',
    bestTime: 'February to June',
    description: 'The jewel of Sri Lanka\'s wildlife parks. Yala National Park has one of the highest densities of leopards on earth, alongside herds of elephants, sloth bears, crocodiles, and exotic birdlife in a stunning semi-arid landscape.',
    highlights: [
      'Take an open-top 4x4 leopard tracking safari',
      'Spot wild elephant herds at ancient water holes',
      'Birdwatch at Bundala lagoons and wetlands',
      'Stay in luxury eco-lodges on park boundaries',
    ]
  },
  {
    id: 'galle',
    name: 'Galle',
    tagline: 'Colonial Fort & Surf Beaches',
    pos: { left: '33%', top: '85%' },
    emoji: '⛵',
    image: 'https://images.unsplash.com/photo-1563185387-3211516e87f7?q=80&w=600',
    bestTime: 'November to April',
    description: 'A UNESCO World Heritage colonial fortress town built by the Dutch in 1663. Galle Fort\'s cobblestone alleys, lighthouse, ramparts, and boutique hotels make it one of Asia\'s most charming destinations.',
    highlights: [
      'Walk the Dutch ramparts to the iconic Galle Lighthouse',
      'Browse boutiques and cafés in colonial mansions',
      'Watch stilt fishermen at Weligama at sunset',
      'Surf or relax at Mirissa and Hiriketiya beaches',
    ]
  },
  {
    id: 'trincomalee',
    name: 'Trincomalee',
    tagline: 'Natural Harbour & Blue Whales',
    pos: { left: '65%', top: '28%' },
    emoji: '🐋',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600',
    bestTime: 'April to September',
    description: 'Home to one of the world\'s finest deep natural harbours, Trincomalee dazzles with crystal-clear bays, spectacular whale watching, ancient Hindu temples perched on sea cliffs, and the turquoise waters of Pigeon Island.',
    highlights: [
      'Snorkel and dive Pigeon Island National Park',
      'Spot blue and sperm whales offshore',
      'Visit Koneswaram Temple atop Swami Rock cliff',
      'Relax on pristine Nilaveli and Uppuveli beaches',
    ]
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    tagline: 'Little England & Tea Estates',
    pos: { left: '51%', top: '60%' },
    emoji: '🌿',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600',
    bestTime: 'December to March',
    description: 'Perched at 1,868 metres, "Little England" is Sri Lanka\'s highest town, ringed by immaculate tea plantations, rose gardens, and misty waterfalls. Cool breezes and Tudor-style colonial bungalows give it a unique charm.',
    highlights: [
      'Tour a working tea factory in the highlands',
      'Walk through Hakgala Botanical Gardens',
      'Visit Gregory Lake park and boat',
      'Hike through misty Horton Plains and World\'s End cliff',
    ]
  },
];

export default function InteractiveMap() {
  const [selectedDest, setSelectedDest] = useState(DESTINATIONS[2]); // default: Sigiriya
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="map-section" id="destinations">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-label">Interactive Map</span>
          <h2 className="section-title-alt">Chart Your Sri Lankan Adventure</h2>
          <p className="section-subtitle-text">
            Click on any location pin to discover each destination — its story, highlights, and best time to visit.
          </p>
        </div>

        <div className="map-layout-grid">
          {/* LEFT: Sri Lanka Photo Map */}
          <div className="map-photo-box glass-card">
            <div
              className="map-photo-inner"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
                const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
                console.log(`COORD_CLICK: left: '${x}%', top: '${y}%'`);
              }}
            >
              <img
                src="/images/Sri lanka.jpg"
                alt="Sri Lanka Map"
                className="srilanka-photo"
                draggable={false}
              />
              {/* Overlay pins */}
              {DESTINATIONS.map((dest) => {
                const isSelected = dest.id === selectedDest.id;
                const isHovered = dest.id === hoveredId;
                return (
                  <button
                    key={dest.id}
                    className={`map-pin-btn ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
                    style={{ left: dest.pos.left, top: dest.pos.top }}
                    onClick={() => setSelectedDest(dest)}
                    onMouseEnter={() => setHoveredId(dest.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-label={dest.name}
                  >
                    {/* Pulse ring */}
                    {isSelected && <span className="pin-pulse" />}
                    {/* Pin dot */}
                    <span className={`pin-dot ${isSelected ? 'active' : ''}`}>
                      <MapPin size={isSelected ? 18 : 14} />
                    </span>
                    {/* Label */}
                    <span className={`pin-label ${isSelected ? 'visible' : ''} ${isHovered ? 'visible' : ''}`}>
                      {dest.name}
                    </span>
                  </button>
                );
              })}
              {/* Map title overlay */}
              <div className="map-photo-badge">
                <span>🗺️</span>
                <span>Sri Lanka</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Destination Detail Card */}
          <div className="dest-details-card glass-card" key={selectedDest.id}>
            {/* Hero image */}
            <div
              className="dest-hero-img"
              style={{ backgroundImage: `url(${selectedDest.image})` }}
            >
              <div className="dest-hero-overlay" />
              <div className="dest-hero-content">
                <span className="dest-emoji-badge">{selectedDest.emoji}</span>
                <span className="dest-lbl">{selectedDest.tagline}</span>
                <h3 className="dest-name">{selectedDest.name}</h3>
              </div>
            </div>

            {/* Body */}
            <div className="dest-body">
              {/* Meta */}
              <div className="dest-meta-row">
                <div className="meta-item">
                  <Calendar size={15} className="secondary-color" />
                  <div>
                    <span className="meta-lbl">Best Season</span>
                    <span className="meta-val">{selectedDest.bestTime}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="dest-desc">{selectedDest.description}</p>

              {/* Highlights */}
              <div className="dest-highlights-box">
                <h4 className="highlights-title">
                  <Star size={12} className="accent-color" style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: 'middle' }} />
                  Key Experiences
                </h4>
                <ul className="highlights-list">
                  {selectedDest.highlights.map((hl, index) => (
                    <li key={index} className="highlight-item">
                      <MapPin size={11} className="accent-color" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#itineraries"
                className="btn-primary dest-cta-btn"
              >
                <span>View Itineraries</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom scroll strip of all destinations */}
        <div className="dest-scroll-strip">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              className={`dest-chip ${dest.id === selectedDest.id ? 'active' : ''}`}
              onClick={() => setSelectedDest(dest)}
            >
              <span>{dest.emoji}</span>
              <span>{dest.name}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .map-section {
          padding: 6rem 0;
          background: linear-gradient(170deg, #f0f4f1 0%, #eaf0eb 60%, #f5f0e8 100%);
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
          margin: 0 auto 3.5rem;
          line-height: 1.7;
        }

        /* Layout */
        .map-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 3rem;
          align-items: stretch;
          margin-bottom: 2rem;
        }

        /* LEFT: photo map box */
        .map-photo-box {
          border-radius: 24px;
          background-color: var(--bg-white);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-photo-inner {
          position: relative;
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
          background: #0a221b;
          aspect-ratio: 960 / 1470;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }

        .srilanka-photo {
          width: 100%;
          height: 100%;
          object-fit: fill;
          display: block;
          opacity: 0.92;
          filter: saturate(1.1) contrast(1.05);
        }

        /* Map badge */
        .map-photo-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(10,34,27,0.75);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(250,249,245,0.12);
          color: var(--bg-cream);
          border-radius: 50px;
          padding: 0.3rem 0.8rem;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          z-index: 5;
        }

        /* Map pins */
        .map-pin-btn {
          position: absolute;
          transform: translate(-50%, -100%);
          background: none;
          border: none;
          cursor: pointer;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 4px;
        }

        .pin-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(229, 62, 62, 0.2);
          border: 2px solid rgba(229, 62, 62, 0.5);
          animation: pinPulse 2s ease-out infinite;
          pointer-events: none;
        }

        @keyframes pinPulse {
          0%   { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }

        .pin-dot {
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          background: var(--primary);
          border: 2px solid #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transition: all 0.3s ease;
          color: rgba(250,249,245,0.9);
        }

        .pin-dot svg {
          transform: rotate(45deg);
        }

        .pin-dot.active {
          background: var(--accent);
          border-color: #fff;
          width: 36px;
          height: 36px;
          box-shadow: 0 6px 20px rgba(229,62,62,0.5);
        }

        .map-pin-btn:hover .pin-dot {
          background: var(--secondary);
          transform: rotate(-45deg) scale(1.15);
        }

        .pin-label {
          background: rgba(10,34,27,0.88);
          backdrop-filter: blur(6px);
          color: #fff;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
          opacity: 0;
          transform: translateY(4px);
          transition: all 0.25s ease;
          pointer-events: none;
          margin-top: 4px;
        }

        .pin-label.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* RIGHT: Detail card */
        .dest-details-card {
          border-radius: 24px;
          overflow: hidden;
          background-color: var(--bg-white);
          display: flex;
          flex-direction: column;
          animation: fadeIn 0.5s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .dest-hero-img {
          height: 200px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: flex-end;
          padding: 1.5rem;
          flex-shrink: 0;
        }

        .dest-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,34,27,0.9) 0%, rgba(10,34,27,0.15) 60%);
        }

        .dest-hero-content {
          position: relative;
          z-index: 2;
          color: var(--bg-cream);
        }

        .dest-emoji-badge {
          font-size: 1.5rem;
          display: block;
          margin-bottom: 0.25rem;
        }

        .dest-lbl {
          font-size: 0.7rem;
          color: var(--secondary-light);
          text-transform: uppercase;
          letter-spacing: 2.5px;
          font-weight: 700;
          display: block;
          margin-bottom: 0.3rem;
        }

        .dest-name {
          font-size: 1.75rem;
          font-family: var(--font-serif);
          font-weight: 800;
          line-height: 1.1;
        }

        .dest-body {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          flex: 1;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--secondary) transparent;
        }

        .dest-body::-webkit-scrollbar { width: 4px; }
        .dest-body::-webkit-scrollbar-thumb { background: var(--secondary); border-radius: 4px; }

        .dest-meta-row {
          display: flex;
          gap: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .meta-item {
          display: flex;
          gap: 0.6rem;
          align-items: center;
        }

        .secondary-color { color: var(--secondary); }
        .accent-color { color: var(--accent); }

        .meta-lbl {
          font-size: 0.65rem;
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
          line-height: 1.7;
        }

        .dest-highlights-box {
          background: linear-gradient(135deg, rgba(18,60,48,0.04), rgba(200,156,60,0.04));
          border: 1px solid var(--border-color);
          border-radius: 14px;
          padding: 1rem 1.1rem;
        }

        .highlights-title {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--primary);
          margin-bottom: 0.65rem;
          font-weight: 800;
        }

        .highlights-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-dark);
          line-height: 1.45;
        }

        .highlight-item svg { flex-shrink: 0; margin-top: 2px; }

        .dest-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          margin-top: auto;
        }

        /* Bottom scroll strip */
        .dest-scroll-strip {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
          justify-content: center;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(18,60,48,0.08);
          margin-top: 0.5rem;
        }

        .dest-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          border: 1.5px solid rgba(18,60,48,0.12);
          background: rgba(18,60,48,0.04);
          color: var(--primary);
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
          font-family: var(--font-sans);
        }

        .dest-chip:hover {
          background: rgba(18,60,48,0.08);
          border-color: var(--primary);
          transform: translateY(-1px);
        }

        .dest-chip.active {
          background: var(--primary);
          color: var(--bg-cream);
          border-color: var(--primary);
          box-shadow: 0 4px 14px rgba(18,60,48,0.25);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .map-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .map-photo-box { min-height: 400px; }
          .srilanka-photo { min-height: 400px; max-height: 480px; }
          .section-title-alt { font-size: 2.4rem; }
        }

        @media (max-width: 576px) {
          .map-photo-box { padding: 0.75rem; }
          .dest-chip { font-size: 0.72rem; padding: 0.35rem 0.75rem; }
          .section-title-alt { font-size: 1.9rem; }
        }
      `}</style>
    </section>
  );
}
