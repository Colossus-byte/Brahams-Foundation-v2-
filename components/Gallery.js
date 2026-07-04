'use client';

import { useState } from 'react';
import ImagePlaceholder from './ImagePlaceholder';

const STATIC_IMAGES = [
  // Sports
  { src: 'https://i.ibb.co/GvnNL8mr/sports-action.jpg', alt: 'Sports Action', category: 'sports' },
  { src: 'https://i.ibb.co/HDY70T3F/sports-team-1.jpg', alt: 'Sports Team', category: 'sports' },
  { src: 'https://i.ibb.co/C5sMc70j/sports-team-2.jpg', alt: 'Sports Team 2', category: 'sports' },
  { src: 'https://i.ibb.co/0jF0R15n/sports-school.jpg', alt: 'School Sports', category: 'sports' },
  { src: 'https://i.ibb.co/s9kJM2nr/sports-5.jpg', filename: 'sports-5.jpg', alt: 'Sports Activity', category: 'sports' },
  { src: 'https://i.ibb.co/9kQ8TfPr/sports-6.jpg', filename: 'sports-6.jpg', alt: 'Sports Activity', category: 'sports' },
  { src: 'https://i.ibb.co/FqKRyVWn/sports-7.jpg', filename: 'sports-7.jpg', alt: 'Sports Activity', category: 'sports' },
  { src: 'https://i.ibb.co/qF0FCnDF/sports-8.jpg', filename: 'sports-8.jpg', alt: 'Sports Activity', category: 'sports' },
  // Education
  { src: 'https://i.ibb.co/6RQmrtxt/edu-1.jpg', alt: 'Education Initiative', category: 'education' },
  { src: 'https://i.ibb.co/gLrhH3KD/edu-2.jpg', alt: 'Education Initiative', category: 'education' },
  { src: 'https://i.ibb.co/xtChcSqX/edu-3.jpg', alt: 'Education Initiative', category: 'education' },
  { src: 'https://i.ibb.co/FkM59sj2/edu-4.jpg', alt: 'Girl Child Education', category: 'education' },
  { src: 'https://i.ibb.co/tMSCgBfL/education-community.jpg', alt: 'Community Education', category: 'education' },
  // Environmental
  { src: 'https://i.ibb.co/23jcBJDr/environmental-1.jpg', filename: 'environmental-1.jpg', alt: 'Environmental Activity', category: 'environmental' },
  { src: 'https://i.ibb.co/4nV4sWFy/environmental-2.jpg', filename: 'environmental-2.jpg', alt: 'Environmental Activity', category: 'environmental' },
  { src: 'https://i.ibb.co/7NYsXCcn/environmental-3.jpg', filename: 'environmental-3.jpg', alt: 'Environmental Activity', category: 'environmental' },
  { src: 'https://i.ibb.co/YJfjSss/tree-planting.jpg', filename: 'environmental-4.jpg', alt: 'Environmental Activity', category: 'environmental' },
  { src: 'https://i.ibb.co/qYxTCn1x/environmental-5.jpg', filename: 'environmental-5.jpg', alt: 'Environmental Activity', category: 'environmental' },
  // Disability
  { src: 'https://i.ibb.co/d0MsbSrD/team-disability-outreach.jpg', alt: 'Disability Outreach', category: 'disability' },
  { src: 'https://i.ibb.co/6czDyCn3/disability-2.jpg', filename: 'disability-2.jpg', alt: 'Disability Inclusion', category: 'disability' },
  // Girl Child
  { src: 'https://i.ibb.co/gLrhH3KD/edu-2.jpg', alt: 'Girl Child Education', category: 'girlchild' },
  { src: 'https://i.ibb.co/xtChcSqX/edu-3.jpg', alt: 'Girl Child Empowerment', category: 'girlchild' },
  { src: 'https://i.ibb.co/svNQKBZT/girlchild-3.jpg', filename: 'girlchild-3.jpg', alt: 'Girl Child Initiative', category: 'girlchild' },
  // Community
  { src: 'https://i.ibb.co/k2KKQJHh/community-1.jpg', filename: 'community-1.jpg', alt: 'Community Outreach', category: 'community' },
  { src: 'https://i.ibb.co/vvTz2FLH/community-team.jpg', filename: 'community-2.jpg', alt: 'Community Outreach', category: 'community' },
  { src: null, filename: 'community-3.jpg', alt: 'Community Outreach', category: 'community' },
  { src: null, filename: 'community-4.jpg', alt: 'Community Outreach', category: 'community' },
  { src: null, filename: 'community-5.jpg', alt: 'Community Outreach', category: 'community' },
];

const FILTER_CATS = [
  { label: 'All', value: 'all' },
  { label: 'Sports', value: 'sports' },
  { label: 'Education', value: 'education' },
  { label: 'Environmental', value: 'environmental' },
  { label: 'Disability', value: 'disability' },
  { label: 'Girl Child', value: 'girlchild' },
  { label: 'Community', value: 'community' },
];

export default function Gallery({ albums = [] }) {
  const [activeCat, setActiveCat] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Sanity album images come first (real URLs from cdn.sanity.io)
  const sanityImages = albums.flatMap((album) =>
    (album.photos || []).map((p) => ({
      src: p.image?.asset?.url || null,
      filename: null,
      alt: p.caption || album.title,
      category: (album.category || 'all').toLowerCase(),
    })).filter((p) => p.src)
  );

  const allImages = [...sanityImages, ...STATIC_IMAGES];

  const filtered = activeCat === 'all'
    ? allImages
    : allImages.filter((img) => img.category === activeCat);

  const displayImages = filtered;

  const openLightbox = (idx) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImg = () => setLightboxIdx((i) => (i - 1 + displayImages.length) % displayImages.length);
  const nextImg = () => setLightboxIdx((i) => (i + 1) % displayImages.length);

  return (
    <>
      <section className="gallery" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <span className="section-label">Photo Gallery</span>
            <h2 className="gallery-title">Moments That Define Us</h2>
            <p className="gallery-sub">A visual story of transformation, unity, and hope.</p>
          </div>

          <div className="gallery-filters">
            {FILTER_CATS.map((cat) => (
              <button
                key={cat.value}
                className={`gallery-filter-btn${activeCat === cat.value ? ' active' : ''}`}
                onClick={() => setActiveCat(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="gallery-masonry">
            {displayImages.map((img, i) => (
              <div key={`${img.filename || img.src}-${i}`} className="gallery-item" onClick={() => openLightbox(i)}>
                {img.src ? (
                  <img src={img.src} alt={img.alt || 'Gallery photo'} className="gallery-item-img" />
                ) : (
                  <ImagePlaceholder
                    style={{ position: 'absolute', inset: 0 }}
                  />
                )}
                <div className="gallery-item-overlay">
                  <span className="gallery-item-zoom">⊕</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImg(); }}>‹</button>
          {displayImages[lightboxIdx].src ? (
            <img
              src={displayImages[lightboxIdx].src}
              alt={displayImages[lightboxIdx].alt || ''}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <ImagePlaceholder
              style={{ width: '600px', height: '420px', maxWidth: '88vw', borderRadius: 'var(--radius)' }}
              onClick={(e) => e.stopPropagation()}
            />
          )}
          <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); nextImg(); }}>›</button>
        </div>
      )}
    </>
  );
}
