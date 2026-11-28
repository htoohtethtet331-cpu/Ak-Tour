import React from 'react';
import { OFFICES_LIST, UI_TEXT } from '../data/akTourData';

export default function OfficesSection({ lang = 'my' }) {
  const t = UI_TEXT[lang] || UI_TEXT.my;
  const isEn = lang === 'en';

  return (
    <section className="offices-section" id="offices">
      <div className="section-container">
        <div className="section-header-center">
          <div className="badge-gold">{t.officesBadge}</div>
          <h2 className="section-title">
            {t.officesTitlePrefix}
            <span>{t.officesTitleHighlight}</span>
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>{t.officesDesc}</p>
        </div>

        <div className="offices-grid">
          {OFFICES_LIST.map((office) => (
            <div className="office-card" key={office.id}>
              <div>
                <div className="office-top">
                  <div className="office-title">
                    <span className="office-flag">{office.flag}</span>
                    <h3>{office.name}</h3>
                  </div>
                  <span className="office-badge">
                    {isEn ? office.badge_en : office.badge}
                  </span>
                </div>

                <ul className="office-details">
                  <li>
                    <strong>{t.labelAddress}</strong>
                    <span>{office.address}</span>
                  </li>
                  <li>
                    <strong>{t.labelContact}</strong>
                    <span>{office.contactPerson}</span>
                  </li>
                  <li>
                    <strong>{t.labelMobile}</strong>
                    <span>{office.mobile}</span>
                  </li>
                  {office.officePhone && (
                    <li>
                      <strong>{t.labelOfficePhone}</strong>
                      <span>{office.officePhone}</span>
                    </li>
                  )}
                  {office.email && (
                    <li>
                      <strong>{t.labelEmail}</strong>
                      <span>{office.email}</span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="office-actions">
                <a href={office.mobileHref} className="office-btn office-btn-call">
                  {t.callPrefix} ({office.contactPerson})
                </a>
                <a
                  href={office.secondaryActionHref}
                  target={office.secondaryActionHref.startsWith('http') ? '_blank' : undefined}
                  rel={
                    office.secondaryActionHref.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="office-btn office-btn-msg"
                >
                  {isEn ? office.secondaryActionLabel_en : office.secondaryActionLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
