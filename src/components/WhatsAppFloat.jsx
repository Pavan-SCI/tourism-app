import React, { useState, useEffect } from 'react';

const WA_LINK = 'https://wa.me/message/QMCEMTLUMR6QD1';

export default function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [hasBeenSeen, setHasBeenSeen] = useState(false);

  // Auto-show the chat bubble after 4 seconds on first load
  useEffect(() => {
    if (!hasBeenSeen) {
      const timer = setTimeout(() => {
        setShowBubble(true);
        setHasBeenSeen(true);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [hasBeenSeen]);

  const handleToggle = () => {
    setIsOpen(prev => !prev);
    setShowBubble(false);
  };

  const handleChatNow = () => {
    window.open(WA_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="wa-float-root">

        {/* Notification bubble (pops up after 4s) */}
        {showBubble && !isOpen && (
          <div className="wa-notif-bubble" onClick={handleToggle}>
            <button
              className="wa-notif-close"
              onClick={(e) => { e.stopPropagation(); setShowBubble(false); }}
              aria-label="Close"
            >×</button>
            <p className="wa-notif-text">
              💬 Need help planning your Sri Lanka trip? Chat with us on WhatsApp!
            </p>
          </div>
        )}

        {/* Expanded chat card */}
        {isOpen && (
          <div className="wa-chat-card">
            <div className="wa-card-header">
              <div className="wa-agent-info">
                <div className="wa-agent-avatar">
                  <img src="/images/logo.jpeg" alt="Reisenova" />
                </div>
                <div className="wa-agent-text">
                  <strong>Reisenova Travels</strong>
                  <span className="wa-online-dot">● Online</span>
                </div>
              </div>
              <button className="wa-card-close" onClick={handleToggle} aria-label="Close chat">×</button>
            </div>

            <div className="wa-card-body">
              <div className="wa-message-bubble">
                <p>Hello there! 👋</p>
                <p>Welcome to <strong>Reisenova Travels & Tours</strong>. How can we help you plan your perfect Sri Lanka adventure today?</p>
              </div>
              <span className="wa-timestamp">Typically replies instantly</span>
            </div>

            <div className="wa-card-footer">
              <button onClick={handleChatNow} className="wa-start-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>Start Chat on WhatsApp</span>
              </button>
            </div>
          </div>
        )}

        {/* Main FAB button */}
        <button
          className={`wa-fab ${isOpen ? 'open' : ''}`}
          onClick={handleToggle}
          aria-label="Chat on WhatsApp"
          title="Chat with us on WhatsApp"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          )}

          {/* Pulse ring animation (only when closed) */}
          {!isOpen && <span className="wa-fab-pulse" />}
        </button>
      </div>

      <style>{`
        .wa-float-root {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
        }

        /* ── FAB Button ── */
        .wa-fab {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #25D366;
          color: #fff;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 24px rgba(37, 211, 102, 0.45), 0 2px 8px rgba(0,0,0,0.15);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s;
          position: relative;
          flex-shrink: 0;
        }
        .wa-fab:hover {
          transform: scale(1.1);
          background: #20ba5a;
        }
        .wa-fab.open {
          background: #128C7E;
          transform: scale(1);
        }

        /* Pulse animation ring */
        .wa-fab-pulse {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(37, 211, 102, 0.35);
          animation: wa-pulse 2s ease-out infinite;
          pointer-events: none;
        }
        @keyframes wa-pulse {
          0%   { transform: scale(1); opacity: 0.8; }
          70%  { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        /* ── Notification bubble ── */
        .wa-notif-bubble {
          background: #fff;
          border-radius: 16px 16px 4px 16px;
          padding: 1rem 1.2rem;
          max-width: 280px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.14);
          cursor: pointer;
          position: relative;
          animation: wa-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          border: 1px solid rgba(37,211,102,0.2);
        }
        .wa-notif-bubble::after {
          content: '';
          position: absolute;
          bottom: -8px;
          right: 18px;
          width: 0;
          height: 0;
          border-left: 10px solid transparent;
          border-right: 4px solid transparent;
          border-top: 10px solid #fff;
          filter: drop-shadow(0 2px 2px rgba(0,0,0,0.08));
        }
        .wa-notif-close {
          position: absolute;
          top: 6px;
          right: 10px;
          background: none;
          border: none;
          font-size: 1.1rem;
          line-height: 1;
          cursor: pointer;
          color: #aaa;
          padding: 2px 4px;
        }
        .wa-notif-close:hover { color: #555; }
        .wa-notif-text {
          font-size: 0.82rem;
          line-height: 1.5;
          color: #333;
          font-family: var(--font-sans, sans-serif);
          margin: 0;
          padding-right: 1rem;
        }

        /* ── Expanded Chat Card ── */
        .wa-chat-card {
          width: 310px;
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 12px 50px rgba(0,0,0,0.18);
          overflow: hidden;
          animation: wa-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes wa-slide-up {
          from { opacity: 0; transform: translateY(16px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .wa-card-header {
          background: linear-gradient(135deg, #128C7E, #25D366);
          padding: 1.1rem 1.2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .wa-agent-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .wa-agent-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          overflow: hidden;
          border: 2px solid rgba(255,255,255,0.5);
          background: #fff;
          flex-shrink: 0;
        }
        .wa-agent-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .wa-agent-text {
          display: flex;
          flex-direction: column;
        }
        .wa-agent-text strong {
          color: #fff;
          font-size: 0.9rem;
          font-weight: 800;
          font-family: var(--font-sans, sans-serif);
        }
        .wa-online-dot {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.85);
          font-weight: 500;
          font-family: var(--font-sans, sans-serif);
          margin-top: 1px;
        }

        .wa-card-close {
          background: rgba(255,255,255,0.2);
          border: none;
          color: #fff;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          font-size: 1.2rem;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .wa-card-close:hover { background: rgba(255,255,255,0.35); }

        .wa-card-body {
          background: #e5ddd5;
          padding: 1.1rem;
          background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAI0lEQVR4nO3BMQEAAADCoPVP7WsIoAAAAAAAAAAAAAAAeAMBxAACiAABJRU5ErkJggg==");
        }

        .wa-message-bubble {
          background: #fff;
          border-radius: 12px 12px 12px 4px;
          padding: 0.85rem 1rem;
          max-width: 90%;
          box-shadow: 0 1px 3px rgba(0,0,0,0.12);
        }
        .wa-message-bubble p {
          font-size: 0.84rem;
          color: #303030;
          line-height: 1.55;
          margin: 0 0 0.4rem;
          font-family: var(--font-sans, sans-serif);
        }
        .wa-message-bubble p:last-child { margin-bottom: 0; }

        .wa-timestamp {
          display: block;
          font-size: 0.68rem;
          color: #888;
          margin-top: 0.5rem;
          font-family: var(--font-sans, sans-serif);
        }

        .wa-card-footer {
          padding: 0.85rem 1.1rem;
          background: #fff;
        }

        .wa-start-btn {
          width: 100%;
          background: #25D366;
          color: #fff;
          border: none;
          border-radius: 50px;
          padding: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          font-size: 0.86rem;
          font-weight: 800;
          cursor: pointer;
          font-family: var(--font-sans, sans-serif);
          box-shadow: 0 4px 14px rgba(37,211,102,0.35);
          transition: transform 0.2s, filter 0.2s;
        }
        .wa-start-btn:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }

        @media (max-width: 480px) {
          .wa-float-root { bottom: 20px; right: 16px; }
          .wa-chat-card { width: calc(100vw - 40px); }
        }
      `}</style>
    </>
  );
}
