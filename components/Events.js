'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import EventDetailModal from './EventDetailModal';

const STATUS_TABS = [
  { value: 'All', label: 'All' },
  { value: 'Upcoming', label: 'Upcoming' },
  { value: 'Fundraising Now', label: 'Fundraising' },
  { value: 'Past', label: 'Past' },
];
const CATEGORIES = ['All', 'Sports', 'Education', 'Community', 'Environmental', 'Health', 'Women', 'Disability'];

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function formatMonthYear(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short',
  });
}

function formatEventDate(event) {
  if (event.endDate) {
    return `${formatMonthYear(event.date)} — ${formatMonthYear(event.endDate)}`;
  }
  return formatDate(event.date);
}

function eventCategories(event) {
  return Array.isArray(event.category) ? event.category : event.category ? [event.category] : [];
}

function StatusBadge({ status }) {
  const cls = status === 'Upcoming' ? 'badge badge-upcoming'
    : status === 'Fundraising Now' ? 'badge badge-fundraising'
    : status === 'Ongoing' ? 'badge badge-ongoing'
    : 'badge badge-past';
  const label = status === 'Fundraising Now' ? 'Fundraising Ongoing' : status;
  return <span className={cls}>{label}</span>;
}

export default function Events({ events = [] }) {
  const [activeStatus, setActiveStatus] = useState('All');
  const [activeCat, setActiveCat] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const upcoming = events.filter((e) => e.status === 'Upcoming');

  const filtered = events.filter((e) => {
    const matchStatus = activeStatus === 'All'
      || e.status === activeStatus
      || (activeStatus === 'Upcoming' && e.status === 'Fundraising Now');
    const matchCat = activeCat === 'All' || eventCategories(e).includes(activeCat);
    return matchStatus && matchCat;
  });

  return (
    <section className="events" id="events">
      <div className="container">
        <div className="events-header">
          <span className="section-label">Events & Programmes</span>
          <h2 className="events-title">Where Action Happens</h2>
          <p className="events-sub">Join us at our events, from sports tournaments to community outreach.</p>
        </div>

        {upcoming.length > 0 && (
          <div className="events-upcoming-strip">
            <span className="events-strip-label">🔥 Upcoming</span>
            <div className="events-strip-items">
              {upcoming.slice(0, 4).map((e) => (
                <span key={e._id} className="events-strip-item">
                  {e.title} · {formatDate(e.date)}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="events-filters">
          <div className="events-status-tabs">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                className={`events-tab${activeStatus === tab.value ? ' active' : ''}`}
                onClick={() => setActiveStatus(tab.value)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="events-categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`events-cat-pill${activeCat === cat ? ' active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="events-grid">
          {filtered.length === 0 ? (
            <div className="events-empty">
              <div className="events-empty-icon">🗓️</div>
              <h3 className="events-empty-title">
                {events.length === 0 ? 'Events Coming Soon' : 'No events match your filters'}
              </h3>
              <p className="events-empty-text">
                {events.length === 0
                  ? 'Our team is planning incredible events. Check back soon or follow us on social media.'
                  : 'Try adjusting the status or category filters above.'}
              </p>
            </div>
          ) : (
            filtered.map((event, i) => (
              <EventCard
                key={event._id}
                event={event}
                featured={event.featured && i === 0}
                onViewDetails={() => setSelectedEvent(event)}
              />
            ))
          )}
        </div>
      </div>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </section>
  );
}

function EventCard({ event, featured, onViewDetails }) {
  const imgUrl = event.coverPhoto?.asset?.url;
  const categories = eventCategories(event);
  const hasFundraising = event.status === 'Fundraising Now'
    && typeof event.fundraisingTarget === 'number'
    && event.fundraisingTarget > 0;
  const pct = hasFundraising
    ? Math.min(100, Math.round(((event.fundraisingRaised || 0) / event.fundraisingTarget) * 100))
    : null;
  const slug = event.slug?.current;
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    if (!slug || typeof window === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/events/${slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard write can be denied by the browser; the Share link still works as a fallback.
    }
  };

  return (
    <div className={`event-card${featured ? ' featured' : ''}`}>
      <div className="event-card-img-wrap">
        {imgUrl ? (
          <Image
            src={imgUrl}
            alt={event.title}
            fill
            className="event-card-img"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'var(--brahams-off-white)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
            🗓️
          </div>
        )}
        <div className="event-card-badges">
          <StatusBadge status={event.status} />
          {categories.map((cat) => (
            <span key={cat} className="badge badge-cat">{cat}</span>
          ))}
        </div>
      </div>
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <div className="event-card-meta">
          <span className="event-card-meta-item">📅 {formatEventDate(event)}</span>
          <span className="event-card-meta-item">📍 {event.location}</span>
        </div>
        <p className="event-card-desc">{event.shortDescription}</p>
        {hasFundraising && (
          <div className="event-card-progress">
            <div className="event-card-progress-bar">
              <div className="event-card-progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="event-card-progress-text">
              KSh {(event.fundraisingRaised || 0).toLocaleString()} of KSh {event.fundraisingTarget.toLocaleString()} raised
            </span>
          </div>
        )}
        <div className="event-card-actions">
          <button type="button" className="event-btn event-btn-outline" onClick={onViewDetails}>
            View Details
          </button>
          {event.registrationLink ? (
            <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="event-btn event-btn-primary">
              Register
            </a>
          ) : (
            <span className="event-btn event-btn-primary" style={{ opacity: 0.6, cursor: 'default' }}>Register</span>
          )}
        </div>
        {/*
          PROTECTED FEATURE — DO NOT REMOVE OR MODIFY WITHOUT EXPLICIT INSTRUCTION.
          Every event with a Sanity `slug.current` MUST render a link to its
          standalone page at /events/[slug] (app/events/[slug]/page.js) plus a
          "Copy link" button. This is required, not optional — see the
          "DO NOT REMOVE" section in CLAUDE.md. Verified by
          `npm run test:events` (scripts/verify-event-pages.mjs), which fetches
          every Sanity event with a slug and asserts /events/[slug] returns 200.
        */}
        {slug && (
          <div className="event-card-share">
            <Link
              href={`/events/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="event-card-permalink"
            >
              🔗 Share
            </Link>
            <span className="event-card-share-sep">·</span>
            <button
              type="button"
              className={`event-card-copy-btn${copied ? ' copied' : ''}`}
              onClick={handleCopyLink}
            >
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
