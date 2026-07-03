'use client';

import { useState, useEffect } from 'react';

const WORK_ITEMS = [
  { label: 'Sports', href: '#dockets', flagship: true },
  { label: 'Social Economic Empowerment', href: '#dockets' },
  { label: 'Environmental Stewardship', href: '#dockets' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <img
              src="https://raw.githubusercontent.com/Colossus-byte/Brahams-Foundation-v2-/main/logo.jpg"
              alt="Brahams Foundation"
              className="nav-logo-img"
            />
            <span className="nav-logo-text">
              Brahams Foundation
              <span className="nav-logo-sub">Empowering Globally</span>
            </span>
          </a>

          <div className="nav-links">
            <a href="#mission" className="nav-link">Mission</a>

            {/* Our Work dropdown */}
            <div
              className={`nav-dropdown-wrap${workOpen ? ' open' : ''}`}
              onMouseEnter={() => setWorkOpen(true)}
              onMouseLeave={() => setWorkOpen(false)}
            >
              <button
                className="nav-link nav-dropdown-trigger"
                aria-expanded={workOpen}
                aria-haspopup="true"
              >
                Our Work <span className="nav-dropdown-chevron">▾</span>
              </button>
              <div className="nav-dropdown" role="menu">
                {WORK_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`nav-dropdown-item${item.flagship ? ' flagship' : ''}`}
                    role="menuitem"
                    onClick={() => setWorkOpen(false)}
                  >
                    {item.flagship && (
                      <span className="nav-dropdown-badge">⚽ Flagship Programme</span>
                    )}
                    <span className="nav-dropdown-label">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <a href="#education" className="nav-link">Education</a>
            <a href="#events" className="nav-link">Events</a>
            <a href="#impact" className="nav-link">Impact</a>
            <a href="#gallery" className="nav-link">Gallery</a>
            <a href="#contact" className="nav-link">Contact</a>
            <a href="#donate" className="nav-link nav-donate">Donate Now</a>
          </div>

          <button
            className={`nav-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`nav-mobile-overlay${menuOpen ? ' open' : ''}`}>
        <a href="#mission" className="nav-mobile-link" onClick={close}>Mission</a>

        {/* Our Work group */}
        <div className="nav-mobile-group">
          <span className="nav-mobile-group-label">Our Work</span>
          {WORK_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-mobile-sub-link"
              onClick={close}
            >
              {item.flagship && <span className="nav-mobile-flagship-star">★</span>}
              {item.label}
            </a>
          ))}
        </div>

        <a href="#education" className="nav-mobile-link" onClick={close}>Education</a>
        <a href="#events" className="nav-mobile-link" onClick={close}>Events</a>
        <a href="#impact" className="nav-mobile-link" onClick={close}>Impact</a>
        <a href="#gallery" className="nav-mobile-link" onClick={close}>Gallery</a>
        <a href="#contact" className="nav-mobile-link" onClick={close}>Contact</a>
        <a href="#donate" className="nav-mobile-donate" onClick={close}>Donate Now</a>
      </div>
    </>
  );
}
