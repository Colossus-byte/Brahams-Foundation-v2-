import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { client } from '@/sanity/lib/client';
import { eventBySlugQuery } from '@/sanity/lib/queries';

export const revalidate = 60;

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

function formatKSh(n) {
  return `KSh ${Number(n || 0).toLocaleString()}`;
}

async function getEvent(slug) {
  try {
    return await client.fetch(eventBySlugQuery, { slug }, { cache: 'no-store' });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const event = await getEvent(params.slug);
  if (!event) return { title: 'Event | Brahams Foundation' };

  const description = event.heroSubhead || event.shortDescription || undefined;
  const imgUrl = event.coverPhoto?.asset?.url;

  return {
    title: `${event.title} | Brahams Foundation`,
    description,
    openGraph: {
      title: event.title,
      description,
      type: 'article',
      images: imgUrl ? [{ url: imgUrl }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description,
      images: imgUrl ? [imgUrl] : undefined,
    },
  };
}

export default async function EventDetailPage({ params }) {
  const event = await getEvent(params.slug);
  if (!event) notFound();

  const imgUrl = event.coverPhoto?.asset?.url;
  const categories = eventCategories(event);
  const hasFundraising = event.status === 'Fundraising Now'
    && typeof event.fundraisingTarget === 'number'
    && event.fundraisingTarget > 0;
  const pct = hasFundraising
    ? Math.min(100, Math.round(((event.fundraisingRaised || 0) / event.fundraisingTarget) * 100))
    : null;

  return (
    <>
      <Nav />
      <main>
        <article className="event-post">
          <div className="container event-post-container">
            <Link href="/#events" className="event-post-back">← Back to Events</Link>

            {imgUrl && (
              <div className="event-post-cover-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl} alt={event.title} className="event-post-cover" />
              </div>
            )}

            <h1 className="event-modal-hero">{event.heroTagline || event.title}</h1>
            <p className="event-modal-subhead">{event.heroSubhead || event.shortDescription}</p>

            {categories.length > 0 && (
              <div className="event-card-badges event-post-badges">
                {categories.map((cat) => (
                  <span key={cat} className="badge badge-cat">{cat}</span>
                ))}
              </div>
            )}

            <div className="event-modal-meta">
              <span className="event-modal-meta-item">📅 {formatEventDate(event)}</span>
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
              <Link href="/#donate" className="btn-primary event-modal-give-cta">
                Donate Now →
              </Link>
            </div>

            {event.whyThisSchool && (
              <div className="event-modal-section">
                <span className="event-modal-section-label">Why This School</span>
                <p className="event-modal-why">{event.whyThisSchool}</p>
              </div>
            )}

            {event.registrationLink && (
              <div className="event-post-register">
                <a href={event.registrationLink} target="_blank" rel="noopener noreferrer" className="event-btn event-btn-primary">
                  Register →
                </a>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
