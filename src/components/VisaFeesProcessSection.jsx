import React, { useState } from 'react';
import { AK_TOUR_CONFIG } from '../data/akTourData';
import VisaDocumentCanvas from './VisaDocumentCanvas';

const VISA_FEE_CARDS = [
  {
    id: 'dubai',
    flag: '🇦🇪',
    title_my: '၁။ Dubai Visa ဝန်ဆောင်မှု',
    title_en: '1. Dubai Visa Service',
    desc_my: 'ဒူဘိုင်းသို့ အလည်အပတ် သို့မဟုတ် ခရီးသွားရန် Visa လျှောက်ထားလိုသူများအတွက် ဝန်ဆောင်မှုပေးပါတယ်။',
    desc_en: 'Visa application assistance for travelers visiting or touring Dubai.',
    rows: [
      { name_my: '၁ လ Dubai Visa', name_en: '1-Month Dubai Visa', fee: '500 AED' },
      { name_my: '၂ လ Dubai Visa', name_en: '2-Month Dubai Visa', fee: '800 AED' }
    ]
  },
  {
    id: 'oman',
    flag: '🇴🇲',
    title_my: '၂။ Oman Visa ဝန်ဆောင်မှု',
    title_en: '2. Oman Visa Service',
    desc_my: 'အိုမန်နိုင်ငံသို့ သွားရောက်လိုသူများအတွက် ၁ လ Visa လျှောက်ထားမှုကို ကူညီဆောင်ရွက်ပေးပါတယ်။',
    desc_en: '1-Month Oman Visa application support for travelers heading to Oman.',
    rows: [
      { name_my: '၁ လ Oman Visa', name_en: '1-Month Oman Visa', fee: '400 AED' }
    ]
  },
  {
    id: 'egypt',
    flag: '🇪🇬',
    title_my: '၃။ Egypt Visa ဝန်ဆောင်မှု',
    title_en: '3. Egypt Visa Service',
    desc_my: 'အီဂျစ်နိုင်ငံသို့ သွားရောက်လိုသူများအတွက် Visa လျှောက်ထားမှုကို ကူညီဆောင်ရွက်ပေးပါတယ်။',
    desc_en: 'Complete Egypt Visa application assistance for travelers visiting Egypt.',
    rows: [
      { name_my: 'Egypt Visa', name_en: 'Egypt Visa', fee: '500 AED' }
    ]
  }
];

const PROCESS_STEPS = [
  { num: '၁', num_en: '01', title_my: 'စုံစမ်းမေးမြန်းခြင်း', title_en: 'Inquiry', desc_my: 'မိမိသွားလိုသည့် နိုင်ငံနှင့် Visa အမျိုးအစားကို AK Tour သို့ ဆက်သွယ်မေးမြန်းပါ။', desc_en: 'Contact AK Tour with your destination country and preferred visa type.' },
  { num: '၂', num_en: '02', title_my: 'လိုအပ်ချက်စစ်ဆေးခြင်း', title_en: 'Requirement Check', desc_my: 'လျှောက်ထားသူ၏ အခြေအနေနှင့် လိုအပ်သည့် စာရွက်စာတမ်းများကို ဝန်ထမ်းများက စစ်ဆေးပေးပါမယ်။', desc_en: 'Our team reviews your eligibility and required documents.' },
  { num: '၃', num_en: '03', title_my: 'ဈေးနှုန်းနှင့် အချိန်အတည်ပြုခြင်း', title_en: 'Fee & Timeline Confirmation', desc_my: 'ဝန်ဆောင်ခနှင့် ခန့်မှန်းကြာချိန်ကို လုပ်ငန်းစဉ်မစတင်မီ ရှင်းလင်းအတည်ပြုပေးပါမယ်။', desc_en: 'Service fees and estimated processing times are confirmed clearly before starting.' },
  { num: '၄', num_en: '04', title_my: 'စာရွက်စာတမ်းနှင့် ငွေပေးချေမှု', title_en: 'Documents & Payment', desc_my: 'လိုအပ်သည့် အချက်အလက်များနှင့် စာရွက်စာတမ်းများ တင်ပြပြီး ငွေပေးချေမှု ပြုလုပ်ပါမယ်။', desc_en: 'Submit your documents and complete the confirmed payment.' },
  { num: '၅', num_en: '05', title_my: 'Visa လျှောက်ထားဆောင်ရွက်ခြင်း', title_en: 'Visa Submission', desc_my: 'AK Tour မှ လျှောက်ထားမှုကို ဆက်လက်ဆောင်ရွက်ပေးပါမယ်။', desc_en: 'AK Tour submits and manages your visa application.' },
  { num: '၆', num_en: '06', title_my: 'အခြေအနေအသိပေးခြင်း', title_en: 'Status Updates', desc_my: 'လုပ်ငန်းစဉ်အတွင်း လိုအပ်သည့် Update များကို အသိပေးပါမယ်။', desc_en: 'Receive timely progress updates throughout the process.' },
  { num: '၇', num_en: '07', title_my: 'နောက်ဆုံးရလဒ်ပေးအပ်ခြင်း', title_en: 'Final Result Delivery', desc_my: 'Visa လျှောက်ထားမှု၏ နောက်ဆုံးရလဒ်နှင့် သက်ဆိုင်ရာစာရွက်စာတမ်းများကို ပြန်လည်ပေးအပ်ပါမယ်။', desc_en: 'Receive your final visa result and official documents.' }
];

export default function VisaFeesProcessSection({ lang = 'my' }) {
  const [activeCountry, setActiveCountry] = useState('dubai');
  const isEn = lang === 'en';

  return (
    <section className="visa-fees-section" id="visa-fees">
      <div className="section-container">
        <div className="vf-top-grid">
          <div>
            <div className="badge-gold">
              {isEn ? '🛂 AK Tour Visa Services & Fees' : '🛂 AK Tour ရဲ့ Visa ဝန်ဆောင်မှုများ'}
            </div>
            <h2 className="section-title">
              {isEn ? (
                <>Dubai, Oman &amp; Egypt <span>Visa Service Fees</span></>
              ) : (
                <>ဒူဘိုင်း၊ အိုမန် နှင့် အီဂျစ် <span>Visa ဝန်ဆောင်မှုနှင့် နှုန်းထားများ</span></>
              )}
            </h2>
            <p className="about-lead-text" style={{ marginBottom: '24px' }}>
              {isEn
                ? 'AK Tour assists travelers applying for Dubai, Oman, and Egypt visas with clear pricing and step-by-step guidance.'
                : 'AK Tour မှတစ်ဆင့် ဒူဘိုင်း (Dubai)၊ အိုမန် (Oman) နှင့် အီဂျစ် (Egypt) နိုင်ငံများသို့ သွားရောက်လိုသူများအတွက် Visa လျှောက်ထားရာတွင် ကူညီဆောင်ရွက်ပေးနေပါတယ်။'}
            </p>

            <div className="vf-cards-list">
              {VISA_FEE_CARDS.map((card) => (
                <div
                  key={card.id}
                  onClick={() => setActiveCountry(card.id)}
                  className={`vf-country-block ${activeCountry === card.id ? 'active' : ''}`}
                >
                  <h3>{card.flag} {isEn ? card.title_en : card.title_my}</h3>
                  <p>{isEn ? card.desc_en : card.desc_my}</p>
                  <table className="vf-fee-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Visa Type' : 'Visa အမျိုးအစား'}</th>
                        <th>{isEn ? 'Service Fee' : 'ဝန်ဆောင်ခ'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {card.rows.map((r, i) => (
                        <tr key={i}>
                          <td>{isEn ? r.name_en : r.name_my}</td>
                          <td className="vf-fee-amount">{r.fee}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>

          <div className="vf-canvas-col">
            <VisaDocumentCanvas selectedCountry={activeCountry} />
          </div>
        </div>

        <div className="vf-process-wrap">
          <h3 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '20px' }}>
            {isEn
              ? 'AK Tour 7-Step Visa Application Process'
              : 'AK Tour မှ Visa လျှောက်ထားရာတွင် ဆောင်ရွက်ပေးသည့် လုပ်ငန်းစဉ်'}
          </h3>
          <div className="vf-steps-grid">
            {PROCESS_STEPS.map((s) => (
              <div className="vf-step-item" key={s.num}>
                <span className="vf-step-num">{isEn ? s.num_en : s.num}</span>
                <h4>{isEn ? s.title_en : s.title_my}</h4>
                <p>{isEn ? s.desc_en : s.desc_my}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="vf-bottom-grid">
          <div className="vf-notice-box">
            <h4>⚠️ {isEn ? 'Important Notice' : 'သတိပြုရန်'}</h4>
            <p>
              {isEn
                ? 'Visa processing times and approval depend on each applicant’s case, document completeness, and review by the relevant authorities. Visa approval cannot be guaranteed. Please confirm service fees, requirements, and estimated timelines with AK Tour before starting.'
                : 'Visa လျှောက်ထားမှု၏ Processing Time နှင့် Approval သည် လျှောက်ထားသူ၏ Case၊ စာရွက်စာတမ်းပြည့်စုံမှုနှင့် သက်ဆိုင်ရာအာဏာပိုင်အဖွဲ့၏ စိစစ်မှုအပေါ် မူတည်နိုင်ပါတယ်။ Visa Approval ကို အာမခံမပေးနိုင်ပါ။ လျှောက်ထားမှုမစတင်မီ ဝန်ဆောင်ခ၊ လိုအပ်ချက်နှင့် ခန့်မှန်းကြာချိန်ကို AK Tour နှင့် အတည်ပြုပါ။'}
            </p>
          </div>

          <div className="vf-inquiry-box">
            <h4>📩 {isEn ? 'Contact AK Tour to Apply' : 'AK Tour ကို ဆက်သွယ်မေးမြန်းရန်'}</h4>
            <p>
              {isEn
                ? 'To apply for a Dubai, Oman, or Egypt Visa, please send us:'
                : 'ဒူဘိုင်း၊ အိုမန် သို့မဟုတ် အီဂျစ် Visa လျှောက်ထားချင်ပါက အောက်ပါအချက်များကို ပေးပို့ပြီး စုံစမ်းနိုင်ပါတယ်။'}
            </p>
            <ul>
              <li>• {isEn ? 'Destination country' : 'သွားလိုသည့် နိုင်ငံ'}</li>
              <li>• {isEn ? 'Preferred visa type' : 'လျှောက်ထားလိုသည့် Visa အမျိုးအစား'}</li>
              <li>• {isEn ? 'Current country of residence' : 'လက်ရှိနေထိုင်သည့် နိုင်ငံ'}</li>
              <li>• {isEn ? 'Intended travel date' : 'ခရီးသွားရန် ရည်ရွယ်ထားသည့် ရက်စွဲ'}</li>
            </ul>
            <a
              href={AK_TOUR_CONFIG.facebookMessengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: '14px' }}
            >
              💬 {isEn ? 'Send Details on Messenger' : 'Messenger မှ ပေးပို့စုံစမ်းရန်'}
            </a>
          </div>
        </div>

        <p className="vf-tagline-footer">
          <strong>AK Tour — Passport, Visa, Travel and Tour Services in Dubai and Myanmar</strong>
          <br />
          {isEn
            ? 'Committed to good service, full responsibility, and fast processing.'
            : 'ဝန်ဆောင်မှုကောင်းမွန်မှု၊ တာဝန်ယူဆောင်ရွက်မှုနှင့် လုပ်ငန်းစဉ်မြန်ဆန်မှုကို အလေးထားပြီး ကူညီပေးနေပါတယ်။'}
        </p>
      </div>
    </section>
  );
}
