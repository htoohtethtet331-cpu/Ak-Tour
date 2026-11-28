import React from 'react';
import { AK_TOUR_CONFIG, UI_TEXT } from '../data/akTourData';

export default function Footer({
  lang = 'my',
  onNavigateHomeSection,
  onNavigateNews
}) {
  const t = UI_TEXT[lang] || UI_TEXT.my;

  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-grid">
          <div>
            <a
              href="#home"
              className="brand"
              style={{ marginBottom: '14px' }}
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateHomeSection) onNavigateHomeSection('home');
              }}
            >
              <div className="brand-text">
                <span className="brand-name">AK TOUR (Alkharif Tourism)</span>
                <span className="brand-sub">{t.footerSub}</span>
              </div>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              {t.footerDesc}
            </p>
            <div className="social-row">
              <a
                href={AK_TOUR_CONFIG.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Facebook Page
              </a>
              <a
                href={AK_TOUR_CONFIG.telegramChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Telegram Channel
              </a>
              <a
                href={AK_TOUR_CONFIG.facebookMessengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                TikTok / YouTube
              </a>
            </div>
          </div>

          <div>
            <h4>{t.footerColServices}</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="#visa-info"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateHomeSection) onNavigateHomeSection('visa-info');
                  }}
                >
                  🇦🇪 Dubai Visa (30 Days, 60 Days)
                </a>
              </li>
              <li>
                <a
                  href="#visa-info"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateHomeSection) onNavigateHomeSection('visa-info');
                  }}
                >
                  🇴🇲 Oman Visa (10 Days, 30 Days)
                </a>
              </li>
              <li>
                <a
                  href="#visa-info"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateHomeSection) onNavigateHomeSection('visa-info');
                  }}
                >
                  🇹🇭 Thailand Tourist Visa (60 Days)
                </a>
              </li>
              <li>
                <a
                  href="#services-pin"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateHomeSection) onNavigateHomeSection('services-pin');
                  }}
                >
                  🪪 Dubai Resident (Freelance Visa)
                </a>
              </li>
              <li>
                <a
                  href="#news"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateNews) onNavigateNews();
                  }}
                >
                  📰 {t.navNews}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t.footerColPhones}</h4>
            <ul className="footer-links">
              <li>
                <a href="tel:+971522538986">🇦🇪 Dubai - +971 522538986 (Mr Tony)</a>
              </li>
              <li>
                <a href="tel:+959250793874">🇲🇲 Yangon - +959 250 793 874 (Ms Sanda)</a>
              </li>
              <li>
                <a href="tel:+959780645668">🇲🇲 Naypyitaw - +959 78064 5668 (Ms Thae Su)</a>
              </li>
              <li>
                <a href="tel:+96878142922">🇴🇲 Oman - +968 7814 2922 (Ms Lily)</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">{t.footerCopyright}</div>
      </div>
    </footer>
  );
}
