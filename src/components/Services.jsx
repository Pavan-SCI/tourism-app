import React, { useState } from 'react';
import {
  Map, Sun, Calendar, Bike, Car, Hotel,
  ArrowRight, CheckCircle, Phone, Mail, ChevronDown
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'tailor-made-tours',
    icon: <Map size={28} />,
    emoji: '✈️',
    color: '#123C30',
    accentColor: '#C89C3C',
    title: 'Tailor-Made Tours',
    subtitle: 'Your Journey, Your Rules',
    summary: 'Completely bespoke Sri Lanka travel experiences crafted around your interests, timeline, and budget.',
    description: `We design every aspect of your Sri Lanka adventure from scratch — nothing off-the-shelf. Whether you dream of misty mountain hikes, ancient temple trails, coastal yoga retreats, or wildlife safaris, our travel experts craft a fully personalised itinerary matched to your exact preferences, travel style, and budget.`,
    features: [
      'Personalised day-by-day itinerary planning',
      'Private chauffeur & luxury vehicle',
      'Handpicked boutique hotels & eco-resorts',
      'Dedicated 24/7 local travel concierge',
      'Flexible — modify your plan at any time',
      'All entrance fees & permits pre-arranged',
    ],
    cta: 'Plan My Custom Tour',
  },
  {
    id: 'one-day-tours',
    icon: <Sun size={28} />,
    emoji: '🌅',
    color: '#C89C3C',
    accentColor: '#123C30',
    title: 'One Day Tours',
    subtitle: 'Maximum Sri Lanka in a Single Day',
    summary: "Expertly guided full-day excursions to Sri Lanka's most iconic destinations — perfect for short stays.",
    description: `Short on time but big on adventure? Our expertly curated one-day tours whisk you to the island's most iconic landmarks with a professional guide, private transport, and all logistics handled. Return with unforgettable memories — no stress, no hassle.`,
    features: [
      'Pick-up & drop-off at your hotel',
      'Air-conditioned private vehicle',
      'English-speaking certified guide',
      'Entrance fees included',
      'Breakfast & lunch arrangements available',
      'Photography assistance at key spots',
    ],
    cta: 'Book a Day Tour',
  },
  {
    id: 'itinerary-tours',
    icon: <Calendar size={28} />,
    emoji: '🗓️',
    color: '#1D5444',
    accentColor: '#C89C3C',
    title: 'Ready-Made Itinerary Tours',
    subtitle: 'Expert-Crafted, Perfectly Timed',
    summary: 'Choose from our expertly designed multi-day tour packages covering the best of Sri Lanka.',
    description: `Our team of seasoned Sri Lanka travel specialists has spent years crafting the perfect multi-day tour routes — optimised for timing, distance, and experience quality. Simply choose a package that matches your travel duration and preferred focus, and we handle everything else.`,
    features: [
      'Pre-planned & fully optimised routes',
      'Small group or private options',
      'Accommodation fully included',
      'Expert local guide throughout',
      'Best-season scheduling advice',
      'Instant booking confirmation',
    ],
    cta: 'View Tour Packages',
  },
  {
    id: 'bike-rental',
    icon: <Bike size={28} />,
    emoji: '🏍️',
    color: '#E53E3E',
    accentColor: '#123C30',
    title: 'Bike Rental',
    subtitle: 'Freedom on Two Wheels — Tourists Only',
    summary: "Explore Sri Lanka at your own pace on our well-maintained scooters and motorbikes. For international tourists.",
    description: `Discover hidden beaches, jungle roads, and mountain passes on your own terms. We offer a premium fleet of well-maintained scooters and motorcycles exclusively for international tourists. All bikes come with helmets, insurance, and a 24-hour roadside assistance contact.`,
    features: [
      'Modern scooters & motorcycles available',
      'Helmets & safety gear included',
      'Insurance coverage provided',
      '24/7 roadside assistance',
      'GPS navigation device (on request)',
      'Available for international tourists with valid license',
    ],
    cta: 'Rent a Bike',
  },
  {
    id: 'car-rental',
    icon: <Car size={28} />,
    emoji: '🚗',
    color: '#0A221B',
    accentColor: '#C89C3C',
    title: 'Car Rental',
    subtitle: 'Comfortable Road Trips — Tourists Only',
    summary: 'Hire a comfortable, air-conditioned vehicle for self-drive or with a professional chauffeur.',
    description: `Travel Sri Lanka in comfort and style with our fleet of clean, air-conditioned vehicles available exclusively for international tourists. Choose from compact cars to spacious SUVs. Opt for self-drive freedom or let one of our professional, English-speaking chauffeurs take the wheel.`,
    features: [
      'Wide range: compact cars to 7-seat SUVs',
      'Self-drive or with chauffeur options',
      'Air-conditioned, fully serviced vehicles',
      'Comprehensive insurance included',
      'Fuel assistance & route guidance',
      'Available for international tourists with IDP',
    ],
    cta: 'Rent a Car',
  },
  {
    id: 'hotel-booking',
    icon: <Hotel size={28} />,
    emoji: '🏨',
    color: '#5C3D8F',
    accentColor: '#C89C3C',
    title: 'Hotel Booking',
    subtitle: 'We Find Your Perfect Stay',
    summary: "Let us handle your Sri Lanka accommodation — from budget guesthouses to ultra-luxury resorts.",
    description: `From charming eco-lodges in the hill country to legendary beachfront resorts and colonial heritage villas, we have deep connections across Sri Lanka's entire accommodation spectrum. We negotiate the best rates, handle all reservations, and ensure every property is vetted for quality and comfort.`,
    features: [
      'Hand-curated properties at every budget',
      'Boutique eco-lodges & luxury resorts',
      'Best price guarantee',
      'Instant confirmation & e-vouchers',
      'Pre-arrival preferences arranged',
      'Special honeymoon & anniversary packages',
    ],
    cta: 'Book Accommodation',
  },
];

/* ─────────────────────────────────────────────────────────────
   ServicesGrid  —  Section header + 6 small overview cards
   Place this between Awards and InteractiveMap
───────────────────────────────────────────────────────────── */
export function ServicesGrid() {
  return (
    <section className="services-grid-section" id="services">
      <div className="container">

        <div className="svcg-header text-center">
          <span className="svcg-label">What We Offer</span>
          <h2 className="svcg-title">Our Services</h2>
          <p className="svcg-subtitle">
            From fully bespoke journeys to day tours, vehicle rentals and hotel bookings —
            Reisenova covers every aspect of your Sri Lanka adventure.
          </p>
        </div>

        <div className="svcg-cards-grid">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#/services/${service.id}`}
              className="svcg-card"
              style={{ '--svc-color': service.color }}
            >
              <div className="svcg-icon" style={{ background: service.color }}>
                <span style={{ color: '#fff' }}>{service.icon}</span>
              </div>
              <div className="svcg-card-text">
                <h3 className="svcg-card-title">{service.title}</h3>
                <p className="svcg-card-desc">{service.summary}</p>
              </div>
              <span className="svcg-arrow"><ArrowRight size={17} /></span>
            </a>
          ))}
        </div>

      </div>

      <style>{`
        .services-grid-section {
          padding: 6rem 0 5rem;
          background: linear-gradient(180deg, #f8f6f0 0%, #fff 100%);
        }

        /* Header */
        .svcg-header { margin-bottom: 3rem; }

        .svcg-label {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--secondary);
          background: rgba(200,156,60,0.10);
          padding: 0.35rem 1.1rem;
          border-radius: 50px;
          margin-bottom: 1rem;
        }

        .svcg-title {
          font-size: 3rem;
          font-family: var(--font-serif);
          font-weight: 900;
          color: var(--primary);
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .svcg-subtitle {
          font-size: 1.05rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.75;
        }

        /* 3-column grid of cards */
        .svcg-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
        }

        .svcg-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #fff;
          border: 1px solid rgba(18,60,48,0.07);
          border-radius: 16px;
          padding: 1.25rem 1.4rem;
          box-shadow: 0 4px 18px rgba(18,60,48,0.05);
          text-decoration: none;
          position: relative;
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
        }

        .svcg-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 4px;
          background: var(--svc-color);
          border-radius: 4px 0 0 4px;
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }

        .svcg-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(18,60,48,0.10);
          border-color: rgba(18,60,48,0.12);
        }

        .svcg-card:hover::before { transform: scaleY(1); }

        .svcg-icon {
          width: 50px;
          height: 50px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 6px 16px rgba(0,0,0,0.15);
        }

        .svcg-card-text { flex: 1; min-width: 0; }

        .svcg-card-title {
          font-size: 0.92rem;
          font-family: var(--font-sans);
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.28rem;
        }

        .svcg-card-desc {
          font-size: 0.76rem;
          color: var(--text-muted);
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .svcg-arrow {
          color: var(--svc-color);
          opacity: 0;
          transform: translateX(-6px);
          transition: all 0.25s ease;
          flex-shrink: 0;
        }
        .svcg-card:hover .svcg-arrow { opacity: 1; transform: translateX(0); }
        /* Responsive */
        @media (max-width: 1024px) { .svcg-cards-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 640px)  { .svcg-cards-grid { grid-template-columns: 1fr; } .svcg-title { font-size: 2.2rem; } }
      `}</style>
    </section>
  );
}

/* Default export renders the grid on the home page */
export default function Services() {
  return <ServicesGrid />;
}
