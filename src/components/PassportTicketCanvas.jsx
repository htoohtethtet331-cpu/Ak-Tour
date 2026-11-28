import React, { useEffect, useRef } from 'react';

export const ROUTE_BY_VISA = {
  dubai: {
    from: 'RGN',
    to: 'DXB',
    flight: 'FZ 1580',
    gate: '04',
    seat: '16A',
    date: '24.12.2026',
    time: '08:30 AM',
    airlineA: 'fly',
    airlineB: 'dubai'
  },
  oman: {
    from: 'DXB',
    to: 'MCT',
    flight: 'WY 604',
    gate: '08',
    seat: '12F',
    date: '26.12.2026',
    time: '10:15 AM',
    airlineA: 'fly',
    airlineB: 'dubai'
  },
  thailand: {
    from: 'RGN',
    to: 'BKK',
    flight: 'TG 304',
    gate: '02',
    seat: '14A',
    date: '28.12.2026',
    time: '09:45 AM',
    airlineA: 'fly',
    airlineB: 'dubai'
  },
  'malaysia-egypt': {
    from: 'DXB',
    to: 'CAI',
    flight: 'MS 911',
    gate: '11',
    seat: '09C',
    date: '30.12.2026',
    time: '01:20 PM',
    airlineA: 'fly',
    airlineB: 'dubai'
  }
};

function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = typeof r === 'number' ? { tl: r, tr: r, br: r, bl: r } : r;
  ctx.beginPath();
  ctx.moveTo(x + rad.tl, y);
  ctx.lineTo(x + w - rad.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad.tr);
  ctx.lineTo(x + w, y + h - rad.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad.br, y + h);
  ctx.lineTo(x + rad.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad.bl);
  ctx.lineTo(x, y + rad.tl);
  ctx.quadraticCurveTo(x, y, x + rad.tl, y);
  ctx.closePath();
}

export function drawMyanmarStateSeal(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const goldGrad = ctx.createLinearGradient(-45, -45, 45, 45);
  goldGrad.addColorStop(0, '#FFF5C0');
  goldGrad.addColorStop(0.4, '#F2D368');
  goldGrad.addColorStop(0.75, '#D4AF37');
  goldGrad.addColorStop(1, '#A67C14');

  ctx.fillStyle = goldGrad;
  ctx.strokeStyle = goldGrad;

  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 11 : 4.6;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = -31 + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -2, 14, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -2, 10, 0, Math.PI * 2);
  ctx.fill();

  [-1, 1].forEach((dir) => {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(16, -15);
    ctx.quadraticCurveTo(26, -24, 34, -18);
    ctx.quadraticCurveTo(39, -12, 34, -2);
    ctx.quadraticCurveTo(40, 6, 37, 16);
    ctx.lineTo(22, 18);
    ctx.quadraticCurveTo(18, 8, 16, -4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  ctx.beginPath();
  ctx.moveTo(-38, 17);
  ctx.quadraticCurveTo(0, 12, 38, 17);
  ctx.lineTo(34, 25);
  ctx.quadraticCurveTo(0, 20, -34, 25);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawRedMyanmarPassport(ctx, cx, cy, scale = 1, shimmerPhase = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.scale(scale, scale);

  const w = 188;
  const h = 258;
  const x = -w / 2;
  const y = -h / 2;

  ctx.save();
  ctx.shadowColor = 'rgba(120, 18, 28, 0.26)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 8;
  ctx.shadowOffsetY = 12;

  ctx.fillStyle = '#F3F4F6';
  roundedRectPath(ctx, x + 8, y - 5, w - 4, h, 14);
  ctx.fill();

  const coverGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  coverGrad.addColorStop(0, '#C82337');
  coverGrad.addColorStop(0.55, '#B01B2E');
  coverGrad.addColorStop(1, '#8A1120');
  ctx.fillStyle = coverGrad;
  roundedRectPath(ctx, x, y, w, h, { tl: 6, tr: 16, br: 16, bl: 6 });
  ctx.fill();
  ctx.restore();

  const shimmerOffset = Math.sin(shimmerPhase * 1.4) * 20;
  const foilGrad = ctx.createLinearGradient(
    x + 20 + shimmerOffset,
    y + 30,
    x + w - 20 + shimmerOffset,
    y + h - 30
  );
  foilGrad.addColorStop(0, '#FBE68B');
  foilGrad.addColorStop(0.5, '#D4AF37');
  foilGrad.addColorStop(1, '#AA7C11');

  ctx.fillStyle = foilGrad;
  ctx.textAlign = 'center';
  ctx.font = '700 10.5px "Noto Sans Myanmar", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ပြည်ထောင်စုသမ္မတမြန်မာနိုင်ငံတော်', 3, y + 48);

  drawMyanmarStateSeal(ctx, 3, y + 106, 0.88);

  ctx.fillStyle = foilGrad;
  ctx.font = '700 7.6px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('REPUBLIC OF THE UNION OF MYANMAR', 3, y + 153);

  ctx.font = '700 13px "Noto Sans Myanmar", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('နိုင်ငံကူးလက်မှတ်', 3, y + 190);

  ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PASSPORT', 3, y + 211);

  const chipW = 24;
  const chipH = 14;
  const chipX = 3 - chipW / 2;
  const chipY = y + 225;
  ctx.strokeStyle = foilGrad;
  ctx.lineWidth = 1.4;
  roundedRectPath(ctx, chipX, chipY, chipW, chipH, 2.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(3, chipY + chipH / 2, 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

export function drawBoardingPassTicket(
  ctx,
  cx,
  cy,
  scale = 1,
  shimmerPhase = 0,
  routeInfo = ROUTE_BY_VISA.dubai
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.scale(scale, scale);

  const w = 390;
  const h = 152;
  const x = -w / 2;
  const y = -h / 2;
  const stubX = x + 282;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 12;

  const bodyGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  bodyGrad.addColorStop(0, '#FFFFFF');
  bodyGrad.addColorStop(0.65, '#F8FAFC');
  bodyGrad.addColorStop(1, '#E2E8F0');
  ctx.fillStyle = bodyGrad;
  roundedRectPath(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundedRectPath(ctx, x, y, w, h, 14);
  ctx.clip();

  const headerGrad = ctx.createLinearGradient(x, y, x + w, y);
  headerGrad.addColorStop(0, '#BAE6FD');
  headerGrad.addColorStop(0.5, '#93C5FD');
  headerGrad.addColorStop(1, '#7DD3FC');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(x, y, w, 34);

  ctx.textAlign = 'left';
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#F59E0B';
  ctx.fillText(routeInfo.airlineA || 'fly', x + 16, y + 22);
  ctx.fillStyle = '#0369A1';
  ctx.fillText(routeInfo.airlineB || 'dubai', x + 35, y + 22);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BOARDING PASS', x + 188, y + 21);

  ctx.fillStyle = '#0369A1';
  ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('dubai', stubX + 10, y + 21);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 8px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BOARDING PASS', stubX + 44, y + 21);

  ctx.fillStyle = '#0F172A';
  const barX = x + 15;
  let curY = y + 44;
  const weights = [
    2.5, 1.2, 3.2, 1.2, 1.8, 2.8, 1.2, 1.5, 3.0, 1.2, 2.2, 1.4, 2.8, 1.2, 2.0,
    3.2, 1.2, 1.8, 2.4
  ];
  weights.forEach((bw, idx) => {
    if (idx % 2 === 0) {
      ctx.fillRect(barX, curY, 24, bw);
    }
    curY += bw + 1.8;
  });

  const infoX = x + 48;
  ctx.fillStyle = '#475569';
  ctx.font = '600 7.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Name :', infoX, y + 50);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('AK TOUR VIP', infoX, y + 61);

  ctx.fillStyle = '#475569';
  ctx.font = '600 7px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Date :', infoX, y + 73);
  ctx.fillText('Time :', infoX + 48, y + 73);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 8.2px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(routeInfo.date || '24.12.2026', infoX, y + 83);
  ctx.fillText(routeInfo.time || '08:30 AM', infoX + 48, y + 83);

  const pillGrad = ctx.createLinearGradient(infoX, y + 91, infoX + 90, y + 114);
  pillGrad.addColorStop(0, '#BBF7D0');
  pillGrad.addColorStop(1, '#93C5FD');
  ctx.fillStyle = pillGrad;
  roundedRectPath(ctx, infoX, y + 91, 92, 23, 6);
  ctx.fill();

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 8px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${routeInfo.flight}   G${routeInfo.gate}   ${routeInfo.seat}`,
    infoX + 6,
    y + 106
  );

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${routeInfo.from}  ▸  ${routeInfo.to}`, infoX, y + 138);

  ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(stubX, y + 6);
  ctx.lineTo(stubX, y + h - 6);
  ctx.stroke();
  ctx.setLineDash([]);

  const sx = stubX + 12;
  ctx.fillStyle = '#475569';
  ctx.font = '600 7.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Name :', sx, y + 48);
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('AK TOUR VIP', sx, y + 59);
  ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${routeInfo.from} ▸ ${routeInfo.to}`, sx, y + 104);

  ctx.restore();
  ctx.restore();
}

export default function PassportTicketCanvas({
  selectedVisaId = 'dubai',
  initialMode = 'both',
  compact = false
}) {
  const canvasRef = useRef(null);
  const routeRef = useRef(ROUTE_BY_VISA[selectedVisaId] || ROUTE_BY_VISA.dubai);

  useEffect(() => {
    routeRef.current = ROUTE_BY_VISA[selectedVisaId] || ROUTE_BY_VISA.dubai;
  }, [selectedVisaId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 540;
    const H = compact ? 330 : 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.display = 'block';

    let rafId = null;
    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const floatY = Math.sin(time * 1.4) * 3.5;
      const activeRoute = routeRef.current;

      if (initialMode === 'both') {
        drawBoardingPassTicket(ctx, cx + 46, cy + 54 - floatY * 0.5, compact ? 0.8 : 0.88, time, activeRoute);
        drawRedMyanmarPassport(ctx, cx - 76, cy - 16 + floatY, compact ? 0.86 : 0.96, time);
      } else if (initialMode === 'passport') {
        drawRedMyanmarPassport(ctx, cx, cy + floatY, compact ? 0.96 : 1.12, time);
      } else {
        drawBoardingPassTicket(ctx, cx, cy + floatY, compact ? 0.92 : 1.06, time, activeRoute);
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [initialMode, compact]);

  return (
    <div className="passport-ticket-canvas-card">
      <div className="pt-canvas-stage-wrap">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
