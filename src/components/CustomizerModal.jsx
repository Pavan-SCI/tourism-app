import React, { useState } from 'react';
import { X, Calendar, Compass, Hotel, Users, Check, ArrowRight, ArrowLeft, Send } from 'lucide-react';

const INTEREST_IMAGES = {
  wildlife: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=600',
  culture: 'https://images.unsplash.com/photo-1588598126483-2476d531770b?q=80&w=600',
  beaches: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=80&w=600',
  hiking: 'https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=600',
  family: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?q=80&w=600'
};

export default function CustomizerModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    duration: '8-14 Days',
    interest: 'culture',
    accommodation: 'Boutique Villas',
    travelers: 'Romantic Couple',
    name: '',
    email: '',
    phone: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleOptionSelect = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getDynamicItinerary = () => {
    const { interest, duration } = formData;
    let title = 'Cultural Kingdoms & Highlands';
    let route = 'Colombo ➔ Sigiriya ➔ Kandy ➔ Ella ➔ Galle ➔ Colombo';
    let price = '$1,450 - $1,950';

    if (interest === 'wildlife') {
      title = 'Wild Leopards & Nature Safaris';
      route = 'Colombo ➔ Kandy ➔ Ella ➔ Yala ➔ Mirissa ➔ Colombo';
      price = '$1,680 - $2,250';
    } else if (interest === 'beaches') {
      title = 'Sun-kissed Coastal Sanctuary';
      route = 'Colombo ➔ Galle ➔ Weligama ➔ Mirissa ➔ Tangalle';
      price = '$1,200 - $1,800';
    } else if (interest === 'hiking') {
      title = 'Highland Hikes & Emerald Valleys';
      route = 'Colombo ➔ Kandy ➔ Hatton ➔ Ella ➔ Horton Plains';
      price = '$1,350 - $1,850';
    } else if (interest === 'family') {
      title = 'Elephant Encounters & Family Fun';
      route = 'Colombo ➔ Pinnawala ➔ Sigiriya ➔ Kandy ➔ Bentota';
      price = '$1,500 - $2,100';
    }

    return { title, route, price };
  };

  const itinerary = getDynamicItinerary();

  return (
    <div className="modal-backdrop">
      <div className="modal-content glass-card">
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-area">
            <Compass className="secondary-color spin-slow" size={24} />
            <h2>Design Your Custom Tour</h2>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close Modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Progress Indicator */}
        {!submitted && (
          <div className="modal-progress">
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${(step / 5) * 100}%` }} 
              />
            </div>
            <span className="progress-text">Step {step} of 5</span>
          </div>
        )}

        {/* Wizard Form Content */}
        {!submitted && (
          <div className="modal-body">
            {step === 1 && (
              <div className="step-content fade-in-anim">
                <div className="step-icon"><Calendar size={32} /></div>
                <h3>How long is your ideal holiday?</h3>
                <p className="step-desc">Select the duration that matches your schedule. We adjust pacing accordingly.</p>
                <div className="options-grid">
                  {['5-7 Days', '8-14 Days', '15+ Days'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`option-btn ${formData.duration === d ? 'selected' : ''}`}
                      onClick={() => handleOptionSelect('duration', d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="step-content fade-in-anim">
                <div className="step-icon"><Compass size={32} /></div>
                <h3>What are you most excited to experience?</h3>
                <p className="step-desc">Choose a core interest and we will prioritize it in your customized route.</p>
                <div className="options-grid interest-options">
                  {[
                    { id: 'culture', label: 'Culture & Heritage' },
                    { id: 'wildlife', label: 'Wildlife Safaris' },
                    { id: 'beaches', label: 'Pristine Beaches' },
                    { id: 'hiking', label: 'Hiking & Adventure' },
                    { id: 'family', label: 'Leisure & Family' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-btn interest-btn ${formData.interest === opt.id ? 'selected' : ''}`}
                      onClick={() => handleOptionSelect('interest', opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="step-content fade-in-anim">
                <div className="step-icon"><Hotel size={32} /></div>
                <h3>Select your style of accommodation</h3>
                <p className="step-desc">We handpick lodges and hotels that deliver exceptional comfort and hospitality.</p>
                <div className="options-grid">
                  {[
                    'Luxury Eco Lodges',
                    'Boutique Villas',
                    '5-Star Heritage Manors',
                    'Premium Comfort'
                  ].map((style) => (
                    <button
                      key={style}
                      type="button"
                      className={`option-btn ${formData.accommodation === style ? 'selected' : ''}`}
                      onClick={() => handleOptionSelect('accommodation', style)}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="step-content fade-in-anim">
                <div className="step-icon"><Users size={32} /></div>
                <h3>Who will you be traveling with?</h3>
                <p className="step-desc">This helps us allocate room configurations and custom transport vehicles.</p>
                <div className="options-grid">
                  {[
                    'Solo Traveler',
                    'Romantic Couple',
                    'Family Group',
                    'Friends Reunion'
                  ].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`option-btn ${formData.travelers === p ? 'selected' : ''}`}
                      onClick={() => handleOptionSelect('travelers', p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="step-content fade-in-anim">
                <h3>Your Personalized Itinerary Suggestion</h3>
                <p className="step-desc">Based on your choices, here is a preview of your tailored Sri Lankan journey.</p>
                
                <div className="itinerary-preview-card">
                  <div 
                    className="itinerary-preview-img" 
                    style={{ backgroundImage: `url(${INTEREST_IMAGES[formData.interest]})` }}
                  />
                  <div className="itinerary-preview-details">
                    <span className="itinerary-lbl">Recommended Route</span>
                    <h4>{itinerary.title}</h4>
                    <p className="itinerary-route">{itinerary.route}</p>
                    <div className="itinerary-meta">
                      <span><strong>Duration:</strong> {formData.duration}</span>
                      <span><strong>Style:</strong> {formData.accommodation}</span>
                      <span><strong>Est. Price:</strong> {itinerary.price} / person</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="customizer-form">
                  <h4 className="form-sub-title">Enter your contact details to receive a full bespoke itinerary</h4>
                  <div className="form-group-row">
                    <input 
                      type="text" 
                      placeholder="Your Full Name" 
                      required 
                      value={formData.name} 
                      onChange={(e) => handleOptionSelect('name', e.target.value)}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required 
                      value={formData.email} 
                      onChange={(e) => handleOptionSelect('email', e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn-primary form-submit-btn">
                    <span>Get Detailed Itinerary</span>
                    <Send size={16} />
                  </button>
                </form>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="modal-footer">
              {step > 1 && (
                <button type="button" onClick={prevStep} className="btn-back">
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
              )}
              {step < 5 ? (
                <button type="button" onClick={nextStep} className="btn-primary btn-next">
                  <span>Continue</span>
                  <ArrowRight size={16} />
                </button>
              ) : null}
            </div>
          </div>
        )}

        {/* Submission Success State */}
        {submitted && (
          <div className="modal-body success-body text-center fade-in-anim">
            <div className="success-circle">
              <Check size={48} className="success-check-icon" />
            </div>
            <h3 className="success-title">Thank You, {formData.name}!</h3>
            <p className="success-desc">
              Your customized tour request has been compiled. Our Sri Lankan travel experts are already crafting your bespoke proposal for <strong>{formData.duration}</strong>.
            </p>
            <div className="submission-summary">
              <p><strong>Proposed Trip:</strong> {itinerary.title}</p>
              <p><strong>Style:</strong> {formData.accommodation} for a {formData.travelers}</p>
              <p>We have sent a confirmation email to <strong>{formData.email}</strong>. We will get back to you within 24 hours.</p>
            </div>
            <button onClick={onClose} className="btn-primary">
              Close Customizer
            </button>
          </div>
        )}
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(10, 34, 27, 0.75);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .modal-content {
          width: 100%;
          max-width: 680px;
          background-color: var(--bg-cream);
          border-radius: 24px;
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.3);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: 90vh;
        }

        .modal-header {
          padding: 1.5rem 2rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-color);
        }

        .modal-title-area {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .modal-title-area h2 {
          font-size: 1.5rem;
          color: var(--primary);
          font-family: var(--font-serif);
        }

        .close-btn {
          color: var(--text-muted);
          transition: var(--transition-fast);
          padding: 0.5rem;
          border-radius: 50%;
          background: rgba(18, 60, 48, 0.04);
        }

        .close-btn:hover {
          color: var(--accent);
          background: rgba(229, 62, 62, 0.08);
        }

        /* Progress Bar */
        .modal-progress {
          padding: 1rem 2rem 0.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .progress-bar-bg {
          flex: 1;
          height: 6px;
          background-color: var(--border-color);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background-color: var(--secondary);
          border-radius: 10px;
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .progress-text {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          min-width: 70px;
          text-align: right;
        }

        .modal-body {
          padding: 2rem;
          overflow-y: auto;
          flex: 1;
        }

        .step-content {
          text-align: center;
        }

        .step-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(18, 60, 48, 0.04);
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .step-content h3 {
          font-size: 1.6rem;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .step-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          max-width: 460px;
          margin: 0 auto 2rem;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          max-width: 540px;
          margin: 0 auto;
        }

        .interest-options {
          grid-template-columns: repeat(2, 1fr);
        }

        .option-btn {
          padding: 1.25rem 1rem;
          border-radius: 12px;
          border: 1.5px solid var(--border-color);
          background-color: var(--bg-white);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--primary);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
          transition: var(--transition-smooth);
        }

        .option-btn:hover {
          border-color: var(--secondary);
          background-color: rgba(200, 156, 60, 0.03);
          transform: translateY(-2px);
        }

        .option-btn.selected {
          border-color: var(--primary);
          background-color: var(--primary);
          color: var(--bg-cream);
          box-shadow: 0 8px 20px rgba(18, 60, 48, 0.2);
        }

        /* Step 5 Itinerary Card */
        .itinerary-preview-card {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--bg-white);
          border: 1.5px solid var(--border-color);
          box-shadow: var(--card-shadow);
          text-align: left;
          margin-bottom: 2rem;
        }

        .itinerary-preview-img {
          background-size: cover;
          background-position: center;
        }

        .itinerary-preview-details {
          padding: 1.5rem;
        }

        .itinerary-lbl {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--secondary);
          display: block;
          margin-bottom: 0.25rem;
        }

        .itinerary-preview-details h4 {
          font-size: 1.25rem;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .itinerary-route {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .itinerary-meta {
          font-size: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          color: var(--text-dark);
          border-top: 1px solid var(--border-color);
          padding-top: 0.75rem;
        }

        .customizer-form {
          text-align: left;
          max-width: 580px;
          margin: 0 auto;
        }

        .form-sub-title {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--primary);
          margin-bottom: 1rem;
          font-weight: 700;
          text-align: center;
        }

        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .customizer-form input {
          width: 100%;
          padding: 0.9rem 1.2rem;
          border-radius: 10px;
          border: 1.5px solid var(--border-color);
          background-color: var(--bg-white);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--text-dark);
          transition: var(--transition-fast);
        }

        .customizer-form input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(18, 60, 48, 0.08);
        }

        .form-submit-btn {
          width: 100%;
          justify-content: center;
        }

        /* Success screen styles */
        .success-body {
          padding: 3rem 2rem;
        }

        .success-circle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background-color: rgba(18, 60, 48, 0.08);
          color: var(--primary);
          margin-bottom: 1.5rem;
          animation: scaleUp 0.5s ease-out;
        }

        @keyframes scaleUp {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .success-title {
          font-size: 2rem;
          color: var(--primary);
          margin-bottom: 1rem;
        }

        .success-desc {
          font-size: 1rem;
          color: var(--text-muted);
          max-width: 480px;
          margin: 0 auto 2rem;
        }

        .submission-summary {
          background-color: var(--bg-white);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.25rem;
          margin: 0 auto 2.5rem;
          max-width: 480px;
          text-align: left;
          font-size: 0.9rem;
          color: var(--text-dark);
          box-shadow: var(--card-shadow);
        }

        .submission-summary p {
          margin-bottom: 0.5rem;
        }

        .submission-summary p:last-child {
          margin-bottom: 0;
          border-top: 1px solid var(--border-color);
          padding-top: 0.5rem;
          margin-top: 0.5rem;
          color: var(--text-muted);
        }

        /* Footer buttons */
        .modal-footer {
          display: flex;
          justify-content: space-between;
          margin-top: 2rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .btn-back {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-weight: 700;
          font-size: 0.9rem;
        }

        .btn-back:hover {
          color: var(--primary);
        }

        .btn-next {
          margin-left: auto;
        }

        /* Responsive */
        @media (max-width: 576px) {
          .options-grid {
            grid-template-columns: 1fr;
          }
          .interest-options {
            grid-template-columns: 1fr;
          }
          .itinerary-preview-card {
            grid-template-columns: 1fr;
          }
          .itinerary-preview-img {
            height: 120px;
          }
          .form-group-row {
            grid-template-columns: 1fr;
          }
          .modal-content {
            height: 95vh;
          }
        }
      `}</style>
    </div>
  );
}
