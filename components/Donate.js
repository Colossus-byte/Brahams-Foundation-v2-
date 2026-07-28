'use client';

import { useState, useEffect, useRef } from 'react';

const CRYPTO_WALLET = 'TYjtZvpLhAttttQG6opzk8Ye8mjsBFdmec';

const LADDERS = {
  usd: {
    label: 'International',
    sublabel: 'USD · Card / Wire',
    flag: '🌍',
    defaultTier: '$50 Supporter',
    individual: [
      {
        label: '$10 Friend',
        impact: 'Supplies a child with exercise books, pens, and a ruler for a full school term.',
      },
      {
        label: '$50 Supporter',
        impact: 'Buys a complete school uniform and shoes for one vulnerable child.',
      },
      {
        label: '$150 Champion',
        impact: 'Covers one term\'s school fees for a child in public primary education in Siaya County.',
      },
    ],
    major: [
      {
        label: '$500 Benefactor',
        impact: 'Sponsors a youth athlete\'s full season: training, kit, and competition travel.',
      },
      {
        label: '$1,500 Visionary',
        impact: 'Funds a community environmental drive: tree planting, tools, and facilitation for 100+ residents.',
      },
      {
        label: '$5,000 Patron',
        impact: 'Co-sponsors a youth sports tournament or education workshop reaching 150+ participants in Siaya.',
      },
      {
        label: '$10,000 Luminary',
        impact: 'Launches a complete education or sports programme, covering staffing, equipment, and first-year operations.',
      },
      {
        label: 'Custom Partner',
        impact: 'Work with us directly to design a partnership aligned with your mission and giving goals.',
      },
    ],
  },
  kes: {
    label: 'Local',
    sublabel: 'KES · M-Pesa',
    flag: '🇰🇪',
    defaultTier: 'KES 5,000 Supporter',
    individual: [
      {
        label: 'KES 1,500 Friend',
        impact: 'Provides exercise books, pens, and stationery for one child for a full school term.',
      },
      {
        label: 'KES 5,000 Supporter',
        impact: 'Covers a child\'s school uniform, shoes, and basic hygiene supplies for a year.',
      },
      {
        label: 'KES 15,000 Champion',
        impact: 'Pays one full term\'s fees at a local public primary school in Ugenya.',
      },
    ],
    major: [
      {
        label: 'KES 50,000 Benefactor',
        impact: 'Equips an entire youth sports team with balls, bibs, cones, and training gear.',
      },
      {
        label: 'KES 150,000 Visionary',
        impact: 'Funds a girl-child empowerment and mentorship workshop for 50 students.',
      },
      {
        label: 'KES 400,000 Patron',
        impact: 'Co-sponsors a youth sports tournament or education workshop reaching 150+ participants across Ugenya.',
      },
      {
        label: 'KES 1,000,000 Luminary',
        impact: 'Establishes a community resource centre or launches a flagship programme from the ground up.',
      },
      {
        label: 'Custom Partner',
        impact: 'Partner with us to co-design an initiative tailored to your chosen focus area.',
      },
    ],
  },
};

export default function Donate() {
  const [activeLadder, setActiveLadder] = useState('usd');
  const [activeTier, setActiveTier] = useState('$50 Supporter');
  const [paymentPulsed, setPaymentPulsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [donateHref, setDonateHref] = useState('#');
  const pulseTimer = useRef(null);

  useEffect(() => {
    const addr = 'info' + '@' + 'brahamsfoundation' + '.org';
    setDonateHref('mailto:' + addr + '?subject=Donation%20Enquiry');
    return () => clearTimeout(pulseTimer.current);
  }, []);

  const switchLadder = (key) => {
    setActiveLadder(key);
    setActiveTier(LADDERS[key].defaultTier);
  };

  const selectTier = (label) => {
    setActiveTier(label);
    document.getElementById('payment-methods')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setPaymentPulsed(false);
    // Double rAF ensures the class removal renders before re-adding, restarting the animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPaymentPulsed(true);
        clearTimeout(pulseTimer.current);
        pulseTimer.current = setTimeout(() => setPaymentPulsed(false), 1600);
      });
    });
  };

  const copyWallet = () => {
    navigator.clipboard.writeText(CRYPTO_WALLET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const ladder = LADDERS[activeLadder];
  const allTiers = [...ladder.individual, ...ladder.major];
  const activeTierData = allTiers.find((t) => t.label === activeTier);

  return (
    <section className="donate" id="donate">
      <div className="container">
        <div className="donate-header">
          <span className="section-label">Support Our Mission</span>
          <h2 className="donate-title">Your Generosity<br /><em style={{ fontStyle: 'italic', color: 'var(--brahams-burgundy)' }}>Transforms Lives</em></h2>
          <p className="donate-sub">
            Every contribution, big or small, funds programmes that uplift communities,
            educate children, and build a better future for all.
          </p>

          {/* ── Ladder toggle ── */}
          <div className="donate-ladder-tabs">
            {Object.entries(LADDERS).map(([key, l]) => (
              <button
                key={key}
                className={`donate-ladder-tab${activeLadder === key ? ' active' : ''}`}
                onClick={() => switchLadder(key)}
              >
                <span className="donate-ladder-flag">{l.flag}</span>
                <span className="donate-ladder-info">
                  <span className="donate-ladder-name">{l.label}</span>
                  <span className="donate-ladder-sub">{l.sublabel}</span>
                </span>
              </button>
            ))}
          </div>

          {/* ── Tier groups ── */}
          <div className="donate-tiers">
            <div className="donate-tier-group">
              <span className="donate-tier-label">INDIVIDUAL GIVING</span>
              <div className="donate-tier-row">
                {ladder.individual.map((t) => (
                  <button
                    key={t.label}
                    className={`donate-tier${activeTier === t.label ? ' active' : ''}`}
                    onClick={() => selectTier(t.label)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="donate-tier-group">
              <span className="donate-tier-label">MAJOR GIVING</span>
              <div className="donate-tier-row">
                {ladder.major.map((t) => (
                  <button
                    key={t.label}
                    className={`donate-tier${activeTier === t.label ? ' active' : ''}`}
                    onClick={() => selectTier(t.label)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeTierData && (
            <p className="donate-impact">
              <span className="donate-impact-icon">✦</span> {activeTierData.impact}
            </p>
          )}

          <div className="donate-ctas">
            <a href={donateHref} className="btn-primary">
              Donate Now →
            </a>
            <a
              href="https://youtube.com/@brahamsfoundationmedia2131"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              ▶ Watch Our Story
            </a>
          </div>
        </div>

        {/* ── Payment method cards ── */}
        <div
          id="payment-methods"
          className={`donate-cards${paymentPulsed ? ' pulsed' : ''}`}
        >
          {/* KCB Local */}
          <div className="donate-card">
            <span className="donate-card-badge">Local · M-Pesa</span>
            <h3 className="donate-card-title">KCB Paybill (Kenya)</h3>
            <div className="donate-card-row">
              <span className="donate-card-key">Paybill Number</span>
              <span className="donate-card-val">522533</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Account Number</span>
              <span className="donate-card-val">8047774</span>
            </div>
            <div className="donate-card-steps">
              <ol>
                <li>Open M-Pesa on your phone</li>
                <li>Select <strong>Lipa na M-Pesa</strong></li>
                <li>Select <strong>Pay Bill</strong></li>
                <li>Enter Business No: <strong>522533</strong></li>
                <li>Enter Account No: <strong>8047774</strong></li>
                <li>Enter amount &amp; confirm with PIN</li>
              </ol>
            </div>
          </div>

          {/* KCB International (Featured) */}
          <div className="donate-card featured">
            <span className="donate-card-badge">International · Bank Wire</span>
            <h3 className="donate-card-title">KCB International Transfer</h3>
            <div className="donate-card-row">
              <span className="donate-card-key">Paybill</span>
              <span className="donate-card-val">522522</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Account No.</span>
              <span className="donate-card-val">1346992304</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Account Name</span>
              <span className="donate-card-val">Brahams Foundation</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">SWIFT / BIC</span>
              <span className="donate-card-val">KCBLKENX</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Bank</span>
              <span className="donate-card-val">KCB Bank Kenya Ltd</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Branch</span>
              <span className="donate-card-val">Ugenya, Siaya, Kenya</span>
            </div>
            <div className="donate-card-steps">
              <ol>
                <li>Log in to your bank&apos;s international transfer portal</li>
                <li>Enter the SWIFT code: <strong>KCBLKENX</strong></li>
                <li>Enter account number: <strong>1346992304</strong></li>
                <li>Beneficiary: <strong>Brahams Foundation</strong></li>
                <li>Include your name &amp; purpose in reference</li>
                <li>Submit and keep your transfer receipt</li>
              </ol>
            </div>
          </div>

          {/* Crypto */}
          <div className="donate-card">
            <span className="donate-card-badge">Crypto · USDT TRC20</span>
            <h3 className="donate-card-title">Cryptocurrency Donation</h3>
            <div className="donate-card-row">
              <span className="donate-card-key">Network</span>
              <span className="donate-card-val">TRON (TRC20)</span>
            </div>
            <div className="donate-card-row">
              <span className="donate-card-key">Token</span>
              <span className="donate-card-val">USDT</span>
            </div>
            <div className="donate-wallet">
              <span style={{ fontSize: '1.1rem', wordBreak: 'break-all', fontFamily: "'SFMono-Regular', Consolas, var(--font-outfit)", fontWeight: 700, color: 'var(--brahams-ink)', letterSpacing: '0.02em' }}>
                {CRYPTO_WALLET}
              </span>
              <button className="donate-copy-btn" onClick={copyWallet}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <div className="donate-card-steps" style={{ marginTop: '16px' }}>
              <ol>
                <li>Open your crypto wallet (Trust Wallet, etc.)</li>
                <li>Select <strong>Send</strong> then choose <strong>USDT</strong></li>
                <li>Select <strong>TRC20</strong> network</li>
                <li>Paste the wallet address above</li>
                <li>Enter amount &amp; confirm transaction</li>
              </ol>
            </div>
            <div className="donate-warning">
              Only send USDT on the <strong>TRC20 network</strong>. Sending on other networks will result in permanent loss of funds.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
