'use client';

import { useEffect, useRef } from 'react';
import CountUp from './CountUp';

const stats = [
  { num: '500+', label: 'Lives Impacted', href: '#gallery' },
  { num: '5', label: 'Active Programs', href: '#pillars' },
  { num: '4+', label: 'Partnerships', href: '#sponsors' },
  { num: '100%', label: 'Community', href: '#mission' },
];

export default function Impact() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="impact" id="impact" ref={ref}>
      <div className="container">
        <div className="impact-grid">
          <div className="fade-up">
            <span className="section-label">Our Progress</span>
            <h2 className="impact-title">Progress That Matters</h2>
            <p className="impact-body">
              Every percentage point represents a community uplifted, a talent discovered,
              a life redirected. We measure impact not just in numbers, but in the transformation
              we witness every day across Ugenya, Siaya, and beyond.
            </p>
          </div>

          <div className="fade-up" style={{ transitionDelay: '0.2s' }}>
            <div className="impact-stats-grid">
              {stats.map((s) => (
                <a key={s.label} href={s.href} className="impact-stat-card">
                  <div className="impact-stat-num"><CountUp value={s.num} /></div>
                  <div className="impact-stat-label">{s.label}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
