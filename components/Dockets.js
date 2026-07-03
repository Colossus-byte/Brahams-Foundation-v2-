'use client';

import { useEffect, useRef } from 'react';
import ImagePlaceholder from './ImagePlaceholder';

const dockets = [
  {
    num: '01',
    title: 'Sports',
    badge: 'Talent Development',
    filename: 'sports-brahams-team.jpg',
    desc: 'Nurturing athletic excellence from grassroots to global stages. We identify, train, and equip young talents across football, athletics, and more, giving youth a competitive edge and a pathway to professional careers.',
  },
  {
    num: '02',
    title: 'Social Economic Empowerment',
    badge: 'Economic Growth',
    filename: 'community-cleanup.jpg',
    desc: 'Unlocking sustainable livelihoods through skills training, micro-enterprise support, and financial literacy. We equip communities, especially women and youth, with tools to build economic independence.',
  },
  {
    num: '03',
    title: 'Environmental Stewardship',
    badge: 'Environmental Conservation',
    filename: 'tree-planting.jpg',
    desc: 'Championing environmental conservation through tree planting, clean-up drives, and climate education. We equip communities to protect their natural resources and build a greener, more sustainable future.',
  },
];

export default function Dockets() {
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
    <section className="dockets" id="dockets" ref={ref}>
      <div className="container">
        <div className="dockets-header fade-up">
          <span className="section-label">3 Core Dockets</span>
          <h2 className="dockets-title">Our Work in the World</h2>
          <p className="dockets-sub">Three pillars driving transformation, locally rooted and globally inspired.</p>
        </div>

        {/* Sports flagship callout */}
        <div className="sports-callout fade-up">
          <span className="sports-callout-badge">⚽ Flagship Programme · Sports</span>
          <p className="sports-callout-lead">
            Sport is the universal language. It crosses borders, breaks barriers, and builds
            character in ways few other forces can.
          </p>
          <p className="sports-callout-body">
            For young people in Siaya and beyond, a football pitch is not just a playing field —
            it is a classroom, a stage, and a lifeline. At Brahams Foundation, Sports is our
            entry point into communities, our proof of concept for what belief in young people
            can produce, and our most powerful tool for identifying raw talent that would
            otherwise go unnoticed.
          </p>
          <p className="sports-callout-body">
            Every athlete we develop carries Brahams values of discipline, resilience, and
            ambition far beyond the pitch.
          </p>
        </div>

        <div className="dockets-grid">
          {dockets.map((d, i) => (
            <div key={d.num} className="docket-card fade-up" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="docket-img-wrap">
                {/* Placeholder — replace with <img src={d.filename}> once images are uploaded */}
                <ImagePlaceholder
                  label={d.filename}
                  style={{ position: 'absolute', inset: 0 }}
                />
                <div className="docket-img-overlay" />
                <span className="docket-num">{d.num}</span>
                <span className="docket-badge">{d.badge}</span>
              </div>
              <div className="docket-body">
                <h3 className="docket-title">{d.title}</h3>
                <p className="docket-desc">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
