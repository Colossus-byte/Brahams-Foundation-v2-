import CountUp from './CountUp';

export default function Hero({ settings }) {
  const subtext = settings?.heroSubtext ||
    'Brahams Foundation unites communities through sports, education, environmental stewardship, and economic empowerment, building a future where every life matters.';

  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="hero-body container">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            Kenyan NGO · Siaya · Kakamega · Trans Nzoia · Nairobi · Mombasa
          </div>

          <h1 className="hero-headline">
            {settings?.heroHeadline || (
              <>
                Empowering<br />
                <em>Globally.</em><br />
                Changing Lives.
              </>
            )}
          </h1>

          <p className="hero-subtext">{subtext}</p>

          <div className="hero-ctas">
            <a href="#mission" className="btn-primary">
              Discover Our Mission →
            </a>
            <a href="#donate" className="btn-outline">
              Support Us
            </a>
          </div>
        </div>

        <div className="hero-emblem">
          <div className="hero-emblem-ring">
            <img
              src="https://i.ibb.co/yFSqjQqZ/logo.jpg"
              alt="Brahams Foundation"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                border: '3px solid var(--brahams-line)',
                flexShrink: 0,
                objectFit: 'cover',
                padding: 0,
              }}
            />
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stats-inner">
          {[
            { num: '3', label: 'Core Dockets', href: '#dockets' },
            { num: '5', label: 'Focus Areas', href: '#pillars' },
            { num: '500+', label: 'Lives Impacted', href: '#gallery' },
            { num: '5', label: 'Counties Active', href: '#mission' },
          ].map((s) => (
            <a key={s.label} href={s.href} className="hero-stat">
              <div className="hero-stat-num"><CountUp value={s.num} /></div>
              <div className="hero-stat-label">{s.label}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
