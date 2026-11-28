import React, { useState } from 'react';
import { AK_TOUR_CONFIG, UI_TEXT } from '../data/akTourData';

export default function Navbar({
  slotRef,
  lang = 'my',
  onToggleLang,
  activePage,
  onNavigateHomeSection,
  onNavigateNews
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TEXT[lang] || UI_TEXT.my;

  const handleNavClick = (action) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(() => onNavigateHomeSection('home'));
            }}
          >
            <div className="brand-logo-slot" id="brand-logo-slot" ref={slotRef}>
              <svg
                className="brand-logo-svg"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="akOriginalGoldNav" x1="0%" y1="15%" x2="100%" y2="85%">
                    <stop offset="0%" stopColor="#EFE08A" />
                    <stop offset="45%" stopColor="#E0C35A" />
                    <stop offset="100%" stopColor="#CDA030" />
                  </linearGradient>
                  <mask id="akOriginalPalmMaskNav">
                    <rect width="400" height="400" fill="white" />
                    <path
                      d="M 180 392
                         L 180 218
                         Q 138 258 96 303
                         Q 115 236 162 204
                         Q 108 203 52 204
                         Q 105 166 167 181
                         Q 130 144 91 102
                         Q 156 118 194 175
                         Q 232 118 297 102
                         Q 258 144 221 181
                         Q 283 166 336 204
                         Q 280 203 226 204
                         Q 273 236 292 303
                         Q 250 258 208 218
                         L 208 392 Z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <path
                  d="M 12 388 L 12 200 A 188 188 0 1 1 200 388 Z"
                  fill="url(#akOriginalGoldNav)"
                  mask="url(#akOriginalPalmMaskNav)"
                />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">{AK_TOUR_CONFIG.brandName}</span>
              <span className="brand-sub">{AK_TOUR_CONFIG.tagline}</span>
            </div>
          </a>

          <ul className="nav-links">
            <li>
              <a
                href="#home"
                className={activePage === 'home' ? 'active-nav-link' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHomeSection('home');
                }}
              >
                {t.navHome}
              </a>
            </li>
            <li>
              <a
                href="#visa-info"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHomeSection('visa-info');
                }}
              >
                {t.navVisa}
              </a>
            </li>
            <li>
              <a
                href="#services-pin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHomeSection('services-pin');
                }}
              >
                {t.navServices}
              </a>
            </li>
            <li>
              <a
                href="#news"
                className={activePage === 'news' ? 'active-nav-link' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateNews();
                }}
              >
                {t.navNews}
              </a>
            </li>
            <li>
              <a
                href="#offices"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHomeSection('offices');
                }}
              >
                {t.navOffices}
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            {/* Language Switcher Pill (MY / EN) */}
            <div className="lang-switch-pill" role="group" aria-label="Language switcher">
              <button
                type="button"
                onClick={() => onToggleLang('my')}
                className={`lang-opt-btn ${lang === 'my' ? 'active' : ''}`}
              >
                🇲🇲 MY
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`lang-opt-btn ${lang === 'en' ? 'active' : ''}`}
              >
                🇬🇧 EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick(onNavigateNews)}
              className={`mobile-news-btn ${activePage === 'news' ? 'active' : ''}`}
            >
              {t.navNews}
            </button>

            <a
              href={AK_TOUR_CONFIG.facebookMessengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
            >
              <span className="cta-full-text">{t.navCtaFull}</span>
              <span className="cta-short-text">{t.navCtaShort}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-down Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        >
          <nav
            className="mobile-nav-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-lang-row">
              <span>Language / ဘာသာစကား</span>
              <div className="lang-switch-pill">
                <button
                  type="button"
                  onClick={() => onToggleLang('my')}
                  className={`lang-opt-btn ${lang === 'my' ? 'active' : ''}`}
                >
                  🇲🇲 မြန်မာ
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`lang-opt-btn ${lang === 'en' ? 'active' : ''}`}
                >
                  🇬🇧 English
                </button>
              </div>
            </div>

            <button
              type="button"
              className={`mobile-drawer-link ${activePage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick(() => onNavigateHomeSection('home'))}
            >
              🏠 {t.navHome}
            </button>
            <button
              type="button"
              className="mobile-drawer-link"
              onClick={() => handleNavClick(() => onNavigateHomeSection('visa-info'))}
            >
              🛂 {t.navVisa}
            </button>
            <button
              type="button"
              className="mobile-drawer-link"
              onClick={() => handleNavClick(() => onNavigateHomeSection('services-pin'))}
            >
              ✨ {t.navServices}
            </button>
            <button
              type="button"
              className={`mobile-drawer-link ${activePage === 'news' ? 'active' : ''}`}
              onClick={() => handleNavClick(onNavigateNews)}
            >
              📰 {t.navNews}
            </button>
            <button
              type="button"
              className="mobile-drawer-link"
              onClick={() => handleNavClick(() => onNavigateHomeSection('offices'))}
            >
              📍 {t.navOffices}
            </button>

            <div className="mobile-drawer-cta-wrap">
              <a
                href={AK_TOUR_CONFIG.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: '100%' }}
              >
                💬 {t.navCtaFull}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
