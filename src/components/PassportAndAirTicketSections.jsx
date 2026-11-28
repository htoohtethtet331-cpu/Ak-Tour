import React from 'react';
import { AK_TOUR_CONFIG } from '../data/akTourData';
import PassportTicketCanvas from './PassportTicketCanvas';

export default function PassportAndAirTicketSections({ lang = 'my' }) {
  const isEn = lang === 'en';

  return (
    <>
      {/* =================================================
          ၁။ Dedicated Passport Renewal Section (400 AED)
         ================================================= */}
      <section className="dedicated-service-section" id="passport-renewal">
        <div className="section-container">
          <div className="about-grid">
            <div className="glass-card">
              <div className="badge-gold">
                {isEn
                  ? '🛂 1. Passport Renewal Service in UAE'
                  : '🛂 ၁။ Passport Renewal Service'}
              </div>
              <h2 className="section-title">
                {isEn ? (
                  <>
                    UAE <span>Passport Renewal Service</span>
                  </>
                ) : (
                  <>
                    UAE နိုင်ငံအတွင်း <span>ပတ်စပို့သက်တမ်းတိုး ဝန်ဆောင်မှု</span>
                  </>
                )}
              </h2>
              <p className="about-lead-text" style={{ marginBottom: '14px' }}>
                {isEn
                  ? 'AK Tour provides complete Passport Renewal assistance for Myanmar citizens living and working across the UAE.'
                  : 'UAE နိုင်ငံအတွင်း နေထိုင်အလုပ်လုပ်ကိုင်နေသော မြန်မာနိုင်ငံသားများအတွက် Passport Renewal Service ကို AK Tour မှ ကူညီဆောင်ရွက်ပေးနေပါသည်။'}
              </p>
              <p className="about-lead-text" style={{ marginBottom: '22px' }}>
                {isEn
                  ? 'If your passport is approaching expiration or needs renewal, reach out to AK Tour. We inspect each customer’s passport status individually and clearly explain all required documents and steps.'
                  : 'ပတ်စပို့သက်တမ်းကုန်ဆုံးရန် နီးကပ်နေသူများ၊ သက်တမ်းတိုးရန် လိုအပ်နေသူများအနေဖြင့် AK Tour ထံ ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။ Customer တစ်ဦးချင်းစီ၏ ပတ်စပို့အခြေအနေကို စစ်ဆေးပြီး လိုအပ်သော အချက်အလက်များနှင့် ဆောင်ရွက်ရမည့် လုပ်ငန်းစဉ်များကို ရှင်းလင်းအသိပေးပေးပါသည်။'}
              </p>

              <div className="ds-info-block">
                <h3>{isEn ? 'Service Details' : 'ဝန်ဆောင်မှုအချက်အလက်'}</h3>
                <ul className="ds-bullet-list">
                  <li>
                    <strong>{isEn ? 'Service Type – ' : 'ဝန်ဆောင်မှုအမျိုးအစား – '}</strong>
                    <span>Passport Renewal in UAE</span>
                  </li>
                  <li>
                    <strong>{isEn ? 'Service Fee – ' : 'ဝန်ဆောင်ခ – '}</strong>
                    <span className="ds-price-highlight">400 AED</span>
                  </li>
                  <li>
                    <strong>{isEn ? 'Scope – ' : 'ဝန်ဆောင်မှု – '}</strong>
                    <span>
                      {isEn
                        ? 'End-to-end passport renewal assistance'
                        : 'ပတ်စပို့သက်တမ်းတိုးခြင်းဆိုင်ရာ ကူညီဆောင်ရွက်မှု'}
                    </span>
                  </li>
                  <li>
                    <strong>Processing Time – </strong>
                    <span>
                      {isEn
                        ? 'Depends on the applicant’s status and relevant procedures.'
                        : 'လျှောက်ထားသူ၏ အခြေအနေနှင့် သက်ဆိုင်ရာလုပ်ငန်းစဉ်အပေါ် မူတည်ပါသည်။'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="ds-info-block" style={{ marginTop: '20px' }}>
                <h3>
                  {isEn
                    ? 'Why Choose AK Tour?'
                    : 'AK Tour ကို ဘာကြောင့်ရွေးချယ်သင့်သလဲ?'}
                </h3>
                <ul className="req-list">
                  <li>
                    <span className="req-num">✓</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Tailored service based on each customer’s individual needs'
                        : 'Customer တစ်ဦးချင်းစီ၏ လိုအပ်ချက်အလိုက် ဝန်ဆောင်မှုပေးခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">✓</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Clear guidance on all required documents and information'
                        : 'လိုအပ်သော အချက်အလက်များကို ရှင်းလင်းစွာ အသိပေးခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">✓</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Timely status updates throughout the renewal process'
                        : 'လုပ်ငန်းစဉ်အတွင်း လိုအပ်သလို အခြေအနေအသစ်များ အသိပေးခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">✓</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Responsible, systematic, and reliable assistance'
                        : 'တာဝန်ယူမှုရှိပြီး စနစ်တကျ ကူညီဆောင်ရွက်ပေးခြင်း'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="notice-banner" style={{ marginTop: '22px' }}>
                <strong>
                  {isEn
                    ? 'Need to renew your passport? Contact AK Tour today!'
                    : 'ပတ်စပို့သက်တမ်းတိုးရန် လိုအပ်နေပါသလား? AK Tour ကို ယနေ့ပဲ ဆက်သွယ်မေးမြန်းလိုက်ပါ။'}
                </strong>
              </div>

              <div style={{ marginTop: '20px' }}>
                <a
                  href={AK_TOUR_CONFIG.facebookMessengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {isEn
                    ? 'Inquire About Passport Renewal'
                    : 'ပတ်စပို့သက်တမ်းတိုးရန် ဆက်သွယ်မည်'}
                </a>
              </div>
            </div>

            {/* Right: Dedicated 3D Red Myanmar Passport Particle Canvas (No overlay div) */}
            <div className="visa-canvas-showcase-col">
              <PassportTicketCanvas
                selectedVisaId="dubai"
                lang={lang}
                initialMode="passport"
                compact={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          ၂။ Dedicated Air Ticket & Dummy Ticket Section
         ================================================= */}
      <section className="dedicated-service-section alt-bg" id="air-ticket">
        <div className="section-container">
          <div className="about-grid">
            <div className="glass-card">
              <div className="badge-gold">
                {isEn
                  ? '✈️ 2. International Air Ticket Service'
                  : '✈️ ၂။ Air Ticket Service'}
              </div>
              <h2 className="section-title">
                {isEn ? (
                  <>
                    International <span>Air Ticket Booking Service</span>
                  </>
                ) : (
                  <>
                    နိုင်ငံတကာ <span>လေယာဉ်လက်မှတ် ဝယ်ယူခြင်းဝန်ဆောင်မှု</span>
                  </>
                )}
              </h2>
              <p className="about-lead-text" style={{ marginBottom: '14px' }}>
                {isEn
                  ? 'Planning a trip? Whether for work, leisure, or international travel, AK Tour assists you in finding and booking the best flight tickets.'
                  : 'ခရီးသွားရန် စီစဉ်နေပါသလား? အလုပ်ကိစ္စ၊ အလည်အပတ်ခရီး သို့မဟုတ် နိုင်ငံတကာခရီးစဉ်များအတွက် လေယာဉ်လက်မှတ် ရှာဖွေဝယ်ယူလိုပါက AK Tour မှ ကူညီဆောင်ရွက်ပေးပါသည်။'}
              </p>
              <p className="about-lead-text" style={{ marginBottom: '22px' }}>
                {isEn
                  ? 'AK Tour checks seat availability, flight schedules, and fares across international airlines to present options tailored to your travel plan.'
                  : 'AK Tour သည် နိုင်ငံတကာခရီးစဉ်များအတွက် လေယာဉ်လက်မှတ် ရရှိနိုင်မှု၊ ခရီးစဉ်အချိန်ဇယားနှင့် ဈေးနှုန်းများကို စုံစမ်းပေးပြီး Customer ၏ ခရီးသွားအစီအစဉ်နှင့် ကိုက်ညီသော ရွေးချယ်စရာများကို တင်ပြပေးပါသည်။'}
              </p>

              <div className="ds-info-block">
                <h3>{isEn ? 'Our Flight Services' : 'ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုများ'}</h3>
                <ul className="req-list">
                  <li>
                    <span className="req-num">1</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'International flight ticket inquiry & booking'
                        : 'နိုင်ငံတကာ လေယာဉ်လက်မှတ် စုံစမ်းဝယ်ယူခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">2</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Route & airline comparison and consultation'
                        : 'ခရီးစဉ်နှင့် လေကြောင်းလိုင်း ရွေးချယ်မှုများ စုံစမ်းပေးခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">3</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'One-way and Round-trip ticket arrangements'
                        : 'One-way နှင့် Round-trip ခရီးစဉ်များအတွက် လက်မှတ်စုံစမ်းခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">4</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Real-time fare & seat availability verification'
                        : 'လက်မှတ်ဈေးနှုန်းနှင့် ထိုင်ခုံရရှိနိုင်မှု စစ်ဆေးပေးခြင်း'}
                    </span>
                  </li>
                  <li>
                    <span className="req-num">5</span>
                    <span className="req-item-text">
                      {isEn
                        ? 'Fast E-ticket issuance upon booking confirmation'
                        : 'Booking အတည်ပြုပြီးနောက် E-ticket ရရှိရန် ကူညီဆောင်ရွက်ပေးခြင်း'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="ds-two-col-boxes" style={{ marginTop: '22px' }}>
                <div className="ds-sub-box">
                  <h4>📋 {isEn ? 'Details Needed for Inquiry' : 'လက်မှတ်စုံစမ်းရန် လိုအပ်သော အချက်အလက်များ'}</h4>
                  <ul>
                    <li>• {isEn ? 'Departure City' : 'ထွက်ခွာမည့်မြို့'}</li>
                    <li>• {isEn ? 'Destination City or Country' : 'သွားရောက်မည့်မြို့ သို့မဟုတ် နိုင်ငံ'}</li>
                    <li>• {isEn ? 'Travel Date' : 'ခရီးသွားမည့်ရက်'}</li>
                    <li>• {isEn ? 'One-way or Round-trip' : 'One-way သို့မဟုတ် Round-trip'}</li>
                    <li>• {isEn ? 'Number of Passengers' : 'ခရီးသည်အရေအတွက်'}</li>
                  </ul>
                </div>

                <div className="ds-sub-box">
                  <h4>🎫 {isEn ? 'Dummy Ticket Service' : 'Dummy Ticket Service'}</h4>
                  <p>
                    {isEn
                      ? 'Need flight itinerary proof for a visa application? Inquire about our Dummy Ticket Service — '
                      : 'Visa လျှောက်ထားရာတွင် ခရီးစဉ်အစီအစဉ် အထောက်အထားလိုအပ်သူများအတွက် Dummy Ticket Service ကိုလည်း စုံစမ်းမေးမြန်းနိုင်ပါသည်။ ဝန်ဆောင်ခမှာ ရွေးချယ်ထားသော အမျိုးအစားအလိုက် '}
                    <strong style={{ color: 'var(--gold-deep)' }}>50 AED / 150 AED</strong>
                    {isEn ? '.' : ' ဖြစ်ပါသည်။'}
                  </p>
                  <small style={{ display: 'block', marginTop: '8px', color: 'var(--text-muted)' }}>
                    {isEn
                      ? '* Note: A Dummy Ticket is not a confirmed ticket for actual travel. Please verify acceptance with the relevant Visa Authority in advance.'
                      : '* Dummy Ticket သည် အမှန်တကယ် ခရီးသွားအသုံးပြုနိုင်သော Confirmed Air Ticket မဟုတ်ပါ။ သက်ဆိုင်ရာ Visa Authority ၏ လက်ခံမှုကို ကြိုတင်စစ်ဆေးရန် လိုအပ်ပါသည်။'}
                  </small>
                </div>
              </div>

              <p className="req-note" style={{ marginTop: '16px' }}>
                {isEn
                  ? 'Flight ticket prices vary depending on destination, travel dates, airline, and seat availability. Contact us to confirm current live fares.'
                  : 'လေယာဉ်လက်မှတ်ဈေးနှုန်းများသည် သွားရောက်မည့်နိုင်ငံ၊ ခရီးသွားမည့်ရက်၊ လေကြောင်းလိုင်းနှင့် ထိုင်ခုံရရှိနိုင်မှုအပေါ် မူတည်၍ အပြောင်းအလဲရှိနိုင်ပါသည်။ ထို့ကြောင့် လက်ရှိအချိန်တွင် ရရှိနိုင်သော ဈေးနှုန်းကို စုံစမ်းအတည်ပြုပေးပါသည်။'}
              </p>

              <div style={{ marginTop: '20px' }}>
                <a
                  href={AK_TOUR_CONFIG.facebookMessengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {isEn
                    ? 'Inquire About Air Tickets on Messenger'
                    : 'လေယာဉ်လက်မှတ် ဈေးနှုန်းနှင့် ခရီးစဉ် စုံစမ်းရန်'}
                </a>
              </div>
            </div>

            {/* Right: Dedicated flydubai Boarding Pass Air Ticket Particle Canvas (No overlay div) */}
            <div className="visa-canvas-showcase-col">
              <PassportTicketCanvas
                selectedVisaId="dubai"
                lang={lang}
                initialMode="ticket"
                compact={false}
              />
            </div>
          </div>

          <div className="partner-trust-banner">
            <h3>AK Tour – Your Trusted Travel Service Partner</h3>
            <p className="partner-sub">Passport, Visa, Travel and Tour Services in Dubai and Myanmar.</p>
            <div className="partner-pillars">
              <span>Good Service</span>
              <span>•</span>
              <span>Take Responsibility</span>
              <span>•</span>
              <span>Fast Process</span>
            </div>
            <p className="partner-mm">
              {isEn
                ? 'Experience reliable, responsible travel and visa solutions with AK Tour.'
                : 'သင့်ခရီးသွားအစီအစဉ်များအတွက် ယုံကြည်စိတ်ချရသော ဝန်ဆောင်မှုကို AK Tour နှင့်အတူ ရယူလိုက်ပါ။'}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
