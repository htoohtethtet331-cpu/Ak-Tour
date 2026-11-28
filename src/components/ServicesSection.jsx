import React from 'react';
import { AK_TOUR_CONFIG, SERVICES_LIST, UI_TEXT } from '../data/akTourData';
import PassportTicketCanvas from './PassportTicketCanvas';

export default function ServicesSection({ lang = 'my' }) {
  const t = UI_TEXT[lang] || UI_TEXT.my;
  const isEn = lang === 'en';

  return (
    <section className="services-grid-section" id="services-pin">
      <div className="section-container">
        <div className="services-header">
          <div className="badge-gold">{t.servicesBadge}</div>
          <h2 className="section-title">
            {t.servicesTitlePrefix}
            <span>{t.servicesTitleHighlight}</span>
          </h2>
        </div>

        <div className="services-responsive-grid">
          {SERVICES_LIST.map((service) => {
            const chips = isEn ? service.highlights_en : service.highlights;
            const isTicketService = service.id === 'service-01';
            const isPassportService = service.id === 'service-03';

            return (
              <article className="service-card-v2" key={service.id}>
                <div className="service-card-v2-body">
                  <div className="service-card-top-row">
                    <span className="service-num-tag">
                      {isEn ? service.numTag_en : service.numTag}
                    </span>
                    <span className="service-card-v2-icon">{service.icon}</span>
                  </div>
                  <h3>{isEn ? service.title_en : service.title}</h3>
                  <p>{isEn ? service.description_en : service.description}</p>
                  <div className="service-highlights">
                    {chips.map((chip, idx) => (
                      <span className="highlight-chip" key={idx}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {isTicketService || isPassportService ? (
                  <div className="service-card-v2-preview">
                    <PassportTicketCanvas
                      selectedVisaId="dubai"
                      lang={lang}
                      initialMode={isPassportService ? 'passport' : 'ticket'}
                      compact={true}
                    />
                  </div>
                ) : null}

                <div className="service-card-v2-footer">
                  <a
                    href={AK_TOUR_CONFIG.facebookMessengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary service-cta-btn"
                  >
                    {isEn ? service.ctaText_en : service.ctaText}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
