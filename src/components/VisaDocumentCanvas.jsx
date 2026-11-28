import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const VISA_DOCS = {
  dubai: {
    header: 'UAE ENTRY / TOURIST VISA',
    type: '1 Month (500 AED) • 2 Months (800 AED)',
    country: 'United Arab Emirates (Dubai)',
    fee: '500 – 800 AED',
    code: 'DXB-AK-2026'
  },
  oman: {
    header: 'OMAN VISIT VISA',
    type: '1 Month Oman Visit Visa (400 AED)',
    country: 'Sultanate of Oman',
    fee: '400 AED',
    code: 'MCT-AK-2026'
  },
  egypt: {
    header: 'EGYPT TOURIST VISA',
    type: 'Egypt Entry Visa (500 AED)',
    country: 'Arab Republic of Egypt',
    fee: '500 AED',
    code: 'CAI-AK-2026'
  }
};

function drawVisaDocument(ctx, cx, cy, scale, timeSec, docInfo) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const floatY = Math.sin(timeSec * 2.1) * 4;
  const rot3D = Math.cos(timeSec * 1.4) * 0.05;
  ctx.translate(0, floatY);
  ctx.rotate(-0.05 + Math.sin(timeSec * 1.1) * 0.02);
  ctx.transform(Math.cos(rot3D), Math.sin(rot3D) * 0.08, -0.03, 1, 0, 0);

  const w = 310;
  const h = 360;
  const x = -w / 2;
  const y = -h / 2;

  ctx.save();
  ctx.shadowColor = 'rgba(20, 16, 10, 0.22)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = 12;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#E5E7EB';
  ctx.fillRect(x + 4, y + 4, w, h);
  ctx.restore();

  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(x + 6, y + 6, w, h);

  const paperGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  paperGrad.addColorStop(0, '#FFFFFF');
  paperGrad.addColorStop(0.6, '#FAF9F6');
  paperGrad.addColorStop(1, '#F1EFEA');
  ctx.fillStyle = paperGrad;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#1E293B';
  ctx.textAlign = 'center';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(docInfo.header, 0, y + 42);

  const leftX = x + 28;
  const rightX = x + w - 28;
  const fields = [
    { label: 'Applicant :', val: 'AK TOUR CLIENT' },
    { label: 'Destination :', val: docInfo.country },
    { label: 'Visa Type :', val: docInfo.type },
    { label: 'Reference :', val: docInfo.code },
    { label: 'Service Fee :', val: docInfo.fee },
    { label: 'Handled By :', val: 'Alkharif Tourism (AK Tour)' }
  ];

  ctx.textAlign = 'left';
  fields.forEach((f, idx) => {
    const rowY = y + 76 + idx * 24;
    ctx.fillStyle = '#475569';
    ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(f.label, leftX, rowY);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(f.val, leftX + 74, rowY);

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(leftX + 70, rowY + 4);
    ctx.lineTo(rightX, rowY + 4);
    ctx.stroke();
  });

  const authY = y + 230;
  ctx.fillStyle = '#1E293B';
  ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('VISA APPLICATION AUTHORIZED', leftX, authY);

  const notes = [
    '• Document & requirement verification completed by AK Tour',
    '• Processing time & service fee confirmed prior to submission',
    '• Regular application status updates provided until final result'
  ];
  ctx.fillStyle = '#64748B';
  ctx.font = '500 8px "Plus Jakarta Sans", sans-serif';
  notes.forEach((n, i) => {
    ctx.fillText(n, leftX, authY + 16 + i * 13);
    ctx.strokeStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(leftX, authY + 20 + i * 13);
    ctx.lineTo(rightX, authY + 20 + i * 13);
    ctx.stroke();
  });

  const sealX = x + 64;
  const sealY = y + h - 46;
  ctx.save();
  ctx.strokeStyle = 'rgba(71, 85, 105, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(71, 85, 105, 0.78)';
  ctx.font = '800 6.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ALKHARIF', sealX, sealY - 2);
  ctx.fillText('TOURISM', sealX, sealY + 7);
  ctx.restore();

  ctx.save();
  ctx.translate(x + w - 82, y + h - 68);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#2563EB';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-48, -14, 96, 28);
  ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
  ctx.fillRect(-48, -14, 96, 28);
  ctx.fillStyle = '#1D4ED8';
  ctx.textAlign = 'center';
  ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('APPROVED', 0, 5);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x + w - 122, y + h - 32);
  ctx.quadraticCurveTo(x + w - 98, y + h - 46, x + w - 84, y + h - 32);
  ctx.quadraticCurveTo(x + w - 70, y + h - 22, x + w - 42, y + h - 38);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + w - 126, y + h - 26);
  ctx.lineTo(x + w - 34, y + h - 26);
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.font = '600 7.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Immigration Officer.', x + w - 80, y + h - 15);
  ctx.restore();

  ctx.restore();
}

export default function VisaDocumentCanvas({ selectedCountry = 'dubai' }) {
  const canvasRef = useRef(null);
  const animRef = useRef({ scale: 0.5, rotZ: -0.25, skew: 0.2 });
  const docInfo = VISA_DOCS[selectedCountry] || VISA_DOCS.dubai;

  useEffect(() => {
    gsap.fromTo(
      animRef.current,
      { scale: 0.6, rotZ: -0.22, skew: 0.2 },
      { scale: 1, rotZ: 0, skew: 0, duration: 1.05, ease: 'back.out(1.7)' }
    );
  }, [selectedCountry]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 440;
    const H = 440;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles = Array.from({ length: 120 }, (_, i) => ({
      angle: (i / 120) * Math.PI * 2,
      rx: 150 + (i % 5) * 14,
      ry: 165 + (i % 4) * 12,
      speed: 0.008 + (i % 3) * 0.003,
      size: 1.5 + (i % 3) * 0.9,
      color: i % 3 === 0 ? '#2563EB' : '#D4AF37',
      alpha: 0.35 + (i % 4) * 0.14
    }));

    let rafId = null;
    const start = performance.now();

    const render = (now) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const st = animRef.current;

      const glow = ctx.createRadialGradient(cx, cy, 30, cx, cy, 200);
      glow.addColorStop(0, 'rgba(212, 175, 55, 0.16)');
      glow.addColorStop(0.6, 'rgba(37, 99, 235, 0.06)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      particles.forEach((p, idx) => {
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * p.rx;
        const py = cy + Math.sin(p.angle) * p.ry;
        ctx.save();
        ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(t * 2.5 + idx));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(st.rotZ);
      ctx.transform(st.scale, st.skew * st.scale, 0, st.scale, 0, 0);
      drawVisaDocument(ctx, 0, 0, 0.98, t, docInfo);
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [docInfo]);

  return (
    <div style={{ width: '100%', maxWidth: '420px', margin: '0 auto' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
    </div>
  );
}
