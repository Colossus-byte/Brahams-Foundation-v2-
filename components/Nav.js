'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const WORK_ITEMS = [
  { label: 'Sports', href: '/#dockets', flagship: true },
  { label: 'Social Economic Empowerment', href: '/#dockets' },
  { label: 'Environmental Stewardship', href: '/#dockets' },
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

  // Mobile links must close the overlay (and release the body scroll lock)
  // before the jump happens, otherwise `overflow: hidden` on body silently
  // swallows the scroll-to-anchor while the menu is still fading out.
  // Off the homepage (e.g. /news), there's no matching element to scroll to,
  // so let the browser navigate to "/#anchor" normally instead of intercepting.
  const navigateTo = (e, href) => {
    setMenuOpen(false);
    setWorkOpen(false);
    document.body.style.overflow = '';

    if (window.location.pathname !== '/') return;

    e.preventDefault();
    const hash = href.replace(/^\//, '');
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <>
      <nav className={`nav${(scrolled || menuOpen) ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="/" className="nav-logo">
            <img
              src="https://i.ibb.co/yFSqjQqZ/logo.jpg"
              alt="Brahams Foundation"
              className="nav-logo-img"
            />
            <span className="nav-logo-text">
              Brahams Foundation
              <span className="nav-logo-sub">Empowering Globally</span>
            </span>
          </a>

          <div className="nav-links">
            <a href="/#mission" className="nav-link">Mission</a>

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

            <a href="/#education" className="nav-link">Education</a>
            <a href="/#events" className="nav-link">Events</a>
            <a href="/#impact" className="nav-link">Impact</a>
            <Link href="/news" className="nav-link">News</Link>
            <a href="/#gallery" className="nav-link">Gallery</a>
            <a href="/#contact" className="nav-link">Contact</a>
            <a href="/#donate" className="nav-link nav-donate">Donate Now</a>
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
        <a href="/#mission" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#mission')}>Mission</a>

        {/* Our Work group */}
        <div className="nav-mobile-group">
          <span className="nav-mobile-group-label">Our Work</span>
          {WORK_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-mobile-sub-link"
              onClick={(e) => navigateTo(e, item.href)}
            >
              {item.flagship && <span className="nav-mobile-flagship-star">★</span>}
              {item.label}
            </a>
          ))}
        </div>

        <a href="/#education" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#education')}>Education</a>
        <a href="/#events" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#events')}>Events</a>
        <a href="/#impact" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#impact')}>Impact</a>
        <Link href="/news" className="nav-mobile-link" onClick={() => { setMenuOpen(false); setWorkOpen(false); document.body.style.overflow = ''; }}>News</Link>
        <a href="/#gallery" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#gallery')}>Gallery</a>
        <a href="/#contact" className="nav-mobile-link" onClick={(e) => navigateTo(e, '/#contact')}>Contact</a>
        <a href="/#donate" className="nav-mobile-donate" onClick={(e) => navigateTo(e, '/#donate')}>Donate Now</a>
      </div>
    </>
  );
}
