import React from 'react';
import { UI_TEXT, VISA_PILLS } from '../data/akTourData';
import PassportTicketCanvas from './PassportTicketCanvas';

export default function VisaSection({
  lang = 'my',
  selectedVisaId,
  onSelectVisa
}) {
  const t = UI_TEXT[lang] || UI_TEXT.my;
  const isEn = lang === 'en';
  const activeVisa = VISA_PILLS.find((v) => v.id === selectedVisaId) || VISA_PILLS[0];
  const requirementsList = isEn ? activeVisa.requirements_en : activeVisa.requirements;

  return (
    <section className="about-section" id="visa-info">
      <div className="section-container">
        <div className="about-grid">
          <div className="glass-card">
            <div className="badge-gold">{t.visaBadge}</div>
            <h2 className="section-title">
              {t.visaTitlePrefix}
              <span>{t.visaTitleHighlight}</span>
              {t.visaTitleSuffix}
            </h2>
            <p className="about-lead-text">{t.visaLead}</p>

            <div className="visa-selector-tabs">
              {VISA_PILLS.map((visa) => (
                <button
                  type="button"
                  key={visa.id}
                  onClick={() => onSelectVisa(visa.id)}
                  className={`visa-tab-btn ${activeVisa.id === visa.id ? 'active' : ''}`}
                >
                  <span className="tab-flag">{visa.flag}</span>
                  <span>{isEn ? visa.title_en : visa.title}</span>
                </button>
              ))}
            </div>

            <div className="req-box">
              <div className="req-box-header">
                <h3>
                  📌 {activeVisa.flag} {isEn ? activeVisa.title_en : activeVisa.title} (
                  {isEn ? activeVisa.subtitle_en : activeVisa.subtitle}) {t.visaReqSuffix}
                </h3>
                <span className="req-duration-tag">
                  {t.visaDurationPrefix}
                  {isEn ? activeVisa.duration_en : activeVisa.duration}
                </span>
              </div>
              <ul className="req-list">
                {requirementsList.map((req, index) => (
                  <li key={index}>
                    <span className="req-num">{index + 1}</span>
                    <span className="req-item-text">{req}</span>
                  </li>
                ))}
              </ul>
              <p className="req-note">{isEn ? activeVisa.note_en : activeVisa.note}</p>
            </div>

            <div className="notice-banner">{t.visaNotice}</div>
          </div>

          <div className="visa-canvas-showcase-col">
            <PassportTicketCanvas
              selectedVisaId={selectedVisaId}
              lang={lang}
              initialMode="both"
              compact={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
