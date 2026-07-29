'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function formatKSh(n) {
  return `KSh ${Number(n || 0).toLocaleString()}`;
}

export default function EventDetailModal({ event, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!event) return null;

  const imgUrl = event.coverPhoto?.asset?.url;
  const hasFundraising = event.status === 'Fundraising Now'
    && typeof event.fundraisingTarget === 'number'
    && event.fundraisingTarget > 0;
  const pct = hasFundraising
    ? Math.min(100, Math.round(((event.fundraisingRaised || 0) / event.fundraisingTarget) * 100))
    : null;

  return (
    <div className="event-modal" onClick={onClose}>
      <div className="event-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="event-modal-close" onClick={onClose} aria-label="Close">✕</button>

        {imgUrl && (
          <div className="event-modal-cover-wrap">
            <img src={imgUrl} alt={event.title} className="event-modal-cover" />
          </div>
        )}

        <div className="event-modal-body">
          <h2 className="event-modal-hero">{event.heroTagline || event.title}</h2>
          <p className="event-modal-subhead">{event.heroSubhead || event.shortDescription}</p>

          <div className="event-modal-meta">
            <span className="event-modal-meta-item">📅 {formatDate(event.date)}</span>
            <span className="event-modal-meta-item">📍 {event.location}</span>
          </div>

          {hasFundraising && (
            <div className="event-modal-progress-wrap">
              <div className="event-modal-progress-bar">
                <div className="event-modal-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="event-modal-progress-stats">
                <span><strong>{formatKSh(event.fundraisingRaised)}</strong> raised</span>
                <span>{pct}% of {formatKSh(event.fundraisingTarget)} goal</span>
              </div>
            </div>
          )}

          {Array.isArray(event.fullDescription) && event.fullDescription.length > 0 && (
            <div className="event-modal-section">
              <span className="event-modal-section-label">The Story</span>
              <div className="event-modal-story">
                <PortableText value={event.fullDescription} />
              </div>
            </div>
          )}

          {Array.isArray(event.budgetItems) && event.budgetItems.length > 0 && (
            <div className="event-modal-section">
              <span className="event-modal-section-label">What The Budget Covers</span>
              <ul className="event-modal-budget-list">
                {event.budgetItems.map((item, i) => (
                  <li key={i} className="event-modal-budget-item">
                    <strong>{item.label}:</strong> {item.detail}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="event-modal-section">
            <span className="event-modal-section-label">How To Give</span>
            <div className="event-modal-give">
              <div className="event-modal-give-row">
                <span className="event-modal-give-key">M-Pesa Paybill</span>
                <span className="event-modal-give-val">522533</span>
              </div>
              <div className="event-modal-give-row">
                <span className="event-modal-give-key">M-Pesa Account</span>
                <span className="event-modal-give-val">8047774</span>
              </div>
              <div className="event-modal-give-row">
                <span className="event-modal-give-key">International Wire</span>
                <span className="event-modal-give-val">1346992304</span>
              </div>
              <div className="event-modal-give-row">
                <span className="event-modal-give-key">SWIFT / Bank</span>
                <span className="event-modal-give-val">KCBLKENX · KCB Bank Kenya Ltd, Ugenya Branch</span>
              </div>
            </div>
            <a href="#donate" className="btn-primary event-modal-give-cta" onClick={onClose}>
              Donate Now →
            </a>
          </div>

          {event.whyThisSchool && (
            <div className="event-modal-section">
              <span className="event-modal-section-label">Why This School</span>
              <p className="event-modal-why">{event.whyThisSchool}</p>
            </div>
          )}

          {event.slug?.current && (
            <Link href={`/events/${event.slug.current}`} className="event-modal-permalink">
              🔗 View shareable page
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
