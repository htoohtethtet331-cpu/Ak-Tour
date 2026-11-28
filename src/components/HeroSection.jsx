import React from 'react';
import { AK_TOUR_CONFIG, UI_TEXT, VISA_PILLS } from '../data/akTourData';

export default function HeroSection({
  lang = 'my',
  selectedVisaId,
  onSelectVisa,
  onNavigateNews
}) {
  const t = UI_TEXT[lang] || UI_TEXT.my;
  const isEn = lang === 'en';

  return (
    <section className="hero-section" id="home">
      <div className="section-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="badge-gold">{t.heroBadge}</div>
            <h1 className="hero-title">
              {t.heroTitlePrefix}
              <span>{t.heroTitleHighlight}</span>
              {t.heroTitleSuffix}
            </h1>
            <p className="hero-greeting">{t.heroGreeting}</p>

            <div className="visa-pills">
              {VISA_PILLS.map((visa) => {
                const isActive = selectedVisaId === visa.id;
                return (
                  <button
                    type="button"
                    key={visa.id}
                    onClick={() => {
                      onSelectVisa(visa.id);
                      const el = document.getElementById('visa-info');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`visa-pill ${isActive ? 'visa-pill-active' : ''}`}
                  >
                    <span className="flag">{visa.flag}</span>
                    <div className="visa-pill-text">
                      <span>{isEn ? visa.title_en : visa.title}</span>
                      <small>{isEn ? visa.subtitle_en : visa.subtitle}</small>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hero-actions">
              <a
                href={AK_TOUR_CONFIG.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {t.heroPrimaryBtn}
              </a>
              <button
                type="button"
                onClick={onNavigateNews}
                className="btn-outline"
              >
                {t.heroSecondaryBtn}
              </button>
            </div>
          </div>

          <div className="hero-brand-showcase">
            <div className="hero-brand-emblem-frame">
              <svg
                className="hero-brand-logo-svg"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="AK Tour — Alkharif Tourism Logo"
              >
                <defs>
                  <linearGradient id="akHeroGoldGrad" x1="8%" y1="6%" x2="92%" y2="94%">
                    <stop offset="0%" stopColor="#F3DC89" />
                    <stop offset="42%" stopColor="#E1BC52" />
                    <stop offset="78%" stopColor="#CFA632" />
                    <stop offset="100%" stopColor="#B3881A" />
                  </linearGradient>
                  <mask id="akHeroPalmCutout">
                    <rect width="400" height="400" fill="white" />
                    <path
                      d="M 180 394 L 180 218 Q 138 258 96 303 Q 115 236 162 204 Q 108 203 52 204 Q 105 166 167 181 Q 130 144 91 102 Q 156 118 194 175 Q 232 118 297 102 Q 258 144 221 181 Q 283 166 336 204 Q 280 203 226 204 Q 273 236 292 303 Q 250 258 208 218 L 208 394 Z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <path
                  d="M 12 388 L 12 200 A 188 188 0 1 1 200 388 Z"
                  fill="url(#akHeroGoldGrad)"
                  mask="url(#akHeroPalmCutout)"
                />
              </svg>
            </div>
            <div className="hero-brand-caption">
              <span className="hero-brand-caption-title">AK TOUR</span>
              <span className="hero-brand-caption-sub">ALKHARIF TOURISM • EST. DUBAI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
