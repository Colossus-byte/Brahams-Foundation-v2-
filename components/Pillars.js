'use client';

import { useEffect, useRef, useState } from 'react';

const pillars = [
  {
    icon: '🌟',
    name: 'Talent & Education',
    status: 'ACTIVE',
    desc: 'We identify and nurture raw talent through sports, academic mentorship, and skills training. From grassroots football to classroom support, we give young people in Siaya County and beyond the tools to build extraordinary futures.',
  },
  {
    icon: '🏥',
    name: 'Better Health Care',
    status: 'COMING SOON',
    desc: 'Access to quality healthcare is a right, not a privilege. Brahams Foundation is actively developing community health programmes to bring essential services closer to underserved families across our counties of operation.',
  },
  {
    icon: '♿',
    name: 'People With Disabilities',
    status: 'ACTIVE',
    desc: 'We champion inclusion and dignity for every person regardless of ability. Through outreach, awareness, and direct support, we work to ensure people with disabilities are seen, heard, and fully included in our community programmes.',
  },
  {
    icon: '👩‍💼',
    name: 'Women Empowerment',
    status: 'ACTIVE',
    desc: 'We believe in the power of women to transform communities. Through girl child education support, mentorship, and economic empowerment initiatives, we are building a generation of confident, capable women leaders.',
  },
  {
    icon: '💼',
    name: 'Employment',
    status: 'COMING SOON',
    desc: 'Dignified work transforms lives and builds resilient communities. We are developing skills training and micro-enterprise programmes to create sustainable employment pathways for youth and women across our regions.',
  },
];

export default function Pillars() {
  const ref = useRef(null);
  const [openStates, setOpenStates] = useState(() => pillars.map(() => false));

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggle = (i) => setOpenStates((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <section className="pillars" id="pillars" ref={ref}>
      <div className="container">
        <div className="pillars-header fade-up">
          <div>
            <span className="section-label">5 Focus Areas</span>
            <h2 className="pillars-title">Where We Direct<br />Our Energy</h2>
          </div>
          <p className="pillars-text">
            Every programme we run, every initiative we launch, flows through one of these five
            transformational focus areas, chosen because they represent the most urgent needs
            in our communities and the greatest opportunities for lasting change.
          </p>
        </div>

        <div className="pillars-grid fade-up" style={{ transitionDelay: '0.2s' }}>
          {pillars.map((p, i) => (
            <div key={p.name} className="pillar-item-wrap">
              <button
                type="button"
                className={`pillar-item${openStates[i] ? ' active' : ''}`}
                onClick={() => toggle(i)}
                aria-expanded={openStates[i]}
              >
                <div className="pillar-icon">{p.icon}</div>
                <h3 className="pillar-name">{p.name}</h3>
              </button>

              <div className={`pillar-detail-wrap${openStates[i] ? ' open' : ''}`}>
                <div className="pillar-detail">
                  <button
                    type="button"
                    className="pillar-detail-close"
                    onClick={() => toggle(i)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                  <span className="pillar-detail-icon">{p.icon}</span>
                  <h4 className="pillar-detail-name">{p.name}</h4>
                  <span className={`pillar-status${p.status === 'ACTIVE' ? ' active' : ' soon'}`}>
                    {p.status}
                  </span>
                  <p className="pillar-detail-text">{p.desc}</p>
                  <a href="#donate" className="btn-primary pillar-detail-cta">Support This Initiative</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
