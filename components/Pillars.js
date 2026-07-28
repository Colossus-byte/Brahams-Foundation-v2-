'use client';

import { useEffect, useRef, useState } from 'react';

const pillars = [
  {
    icon: '🌟',
    name: 'Talent & Education',
    status: 'ACTIVE',
    desc: 'We identify and nurture raw talent through sports, academic mentorship, and skills training. From grassroots football to classroom support, we give young people in Siaya County and beyond the tools to build extraordinary futures.',
    programme: {
      name: 'Exercise Book na Kalamu',
      desc: 'A school supply initiative ensuring every vulnerable learner in public schools has access to an exercise book and pen. The programme is delivered by Sports teachers in public schools who also serve as Brahams Foundation members, supported by willing individuals and visitors who join them in the community schools. Exercise Book na Kalamu operates under a simple belief: no child should sit in a classroom without the basic tools to learn.',
    },
  },
  {
    icon: '🏥',
    name: 'Better Health Care',
    status: 'ACTIVE',
    desc: 'Access to quality healthcare is a right, not a privilege. Brahams Foundation is actively developing community health programmes to bring essential services closer to underserved families across our counties of operation.',
    programme: {
      name: 'Matibabu Mtaani',
      desc: 'A mobile healthcare initiative that brings health services directly to the people. Matibabu Mtaani delivers care through mobile clinics, health camps, and community dispensaries, reaching communities that would otherwise have to travel long distances for basic medical attention. The programme also provides health services during Brahams Foundation sports events, ensuring participants and spectators alike have access to care when and where they need it.',
    },
  },
  {
    icon: '♿',
    name: 'People With Disabilities',
    status: 'ACTIVE',
    desc: 'We champion inclusion and dignity for every person regardless of ability. Through outreach, awareness, and direct support, we work to ensure people with disabilities are seen, heard, and fully included in our community programmes.',
    programme: {
      name: 'Badilisha Maisha',
      desc: 'A programme built around the belief that disability is not inability. Badilisha Maisha empowers persons with disabilities and the wider community by creating spaces where people share their life experiences, ambitions, and aspirations. The programme hosts community gatherings where persons with disabilities tell their stories, share the lessons they have learned, and inspire others. Badilisha Maisha exists to prove that a turnaround moment is possible for everyone.',
    },
  },
  {
    icon: '👩‍💼',
    name: 'Women Empowerment',
    status: 'ACTIVE',
    desc: 'We believe in the power of women to transform communities. Through girl child education support, mentorship, and economic empowerment initiatives, we are building a generation of confident, capable women leaders.',
    programme: {
      name: 'Boresha Elimu',
      desc: 'A gender empowerment initiative that supports the girl child through education and supports women through economic participation. Boresha Elimu provides school uniforms for vulnerable girls in public schools, sourced from women in the community who are skilled in tailoring. The programme serves two purposes at once: it gives girls the confidence, hygiene, and dignity that a proper uniform provides, while creating income and recognition for women artisans in the community. When a girl puts on her uniform, a woman earned from making it.',
    },
  },
  {
    icon: '💼',
    name: 'Employment',
    status: 'ACTIVE',
    desc: 'Dignified work transforms lives and builds resilient communities. We are developing skills training and micro-enterprise programmes to create sustainable employment pathways for youth and women across our regions.',
    programme: {
      name: 'Nyumba Tano Initiative',
      desc: 'A youth empowerment and leadership development programme that creates economic opportunities through collective action. The Nyumba Tano Initiative groups five people who share similar ambitions, skills, or professional interests and supports them as a unit. The programme offers seed grants and mentorship to these groups, operating on a core belief: when an idea is supported and a team is formed around it, opportunities are not waited for but created. Nyumba Tano turns individual ambition into collective enterprise.',
    },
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

                  <div className="pillar-programme">
                    <div className="pillar-programme-header">
                      <h5 className="pillar-programme-name">{p.programme.name}</h5>
                      <span className="pillar-programme-badge">Active</span>
                    </div>
                    <p className="pillar-programme-desc">{p.programme.desc}</p>
                  </div>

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
