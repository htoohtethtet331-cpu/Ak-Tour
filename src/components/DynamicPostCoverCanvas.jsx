import React, { useEffect, useRef } from 'react';

const W = 640;
const H = 640;

function traceOriginalPalmCutout(c) {
  c.beginPath();
  c.moveTo(180, 394);
  c.lineTo(180, 218);
  c.quadraticCurveTo(138, 258, 96, 303);
  c.quadraticCurveTo(115, 236, 162, 204);
  c.quadraticCurveTo(108, 203, 52, 204);
  c.quadraticCurveTo(105, 166, 167, 181);
  c.quadraticCurveTo(130, 144, 91, 102);
  c.quadraticCurveTo(156, 118, 194, 175);
  c.quadraticCurveTo(232, 118, 297, 102);
  c.quadraticCurveTo(258, 144, 221, 181);
  c.quadraticCurveTo(283, 166, 336, 204);
  c.quadraticCurveTo(280, 203, 226, 204);
  c.quadraticCurveTo(273, 236, 292, 303);
  c.quadraticCurveTo(250, 258, 208, 218);
  c.lineTo(208, 394);
  c.closePath();
  c.fill();
}

function wrapCanvasLines(ctx, text, maxWidth, maxLines = 4) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) {
    if (ctx.measureText(current).width > maxWidth) {
      const chars = Array.from(current);
      let clipped = '';
      for (const ch of chars) {
        if (ctx.measureText(clipped + ch + '…').width > maxWidth) break;
        clipped += ch;
      }
      lines.push(clipped + '…');
    } else {
      lines.push(current);
    }
  }
  return lines;
}

export default function DynamicPostCoverCanvas({
  title = 'AK Tour Official Update',
  categoryLabel = '🇦🇪 Visa သတင်းနှင့် လမ်းညွှန်',
  className = '',
  onClick
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Luxury dark-gold gradient background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#1B160C');
    bgGrad.addColorStop(0.55, '#332712');
    bgGrad.addColorStop(1, '#4A3718');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Soft radial golden glow
    const radial = ctx.createRadialGradient(W * 0.78, H * 0.24, 12, W * 0.78, H * 0.24, 260);
    radial.addColorStop(0, 'rgba(239, 224, 138, 0.22)');
    radial.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, W, H);

    // 3. AK Tour Palm-Arch watermark bottom-right
    const offLogo = document.createElement('canvas');
    offLogo.width = 400;
    offLogo.height = 400;
    const offCtx = offLogo.getContext('2d');
    const logoGrad = offCtx.createLinearGradient(12, 40, 388, 360);
    logoGrad.addColorStop(0, '#EFE08A');
    logoGrad.addColorStop(0.5, '#D4AF37');
    logoGrad.addColorStop(1, '#B88917');
    offCtx.fillStyle = logoGrad;
    offCtx.beginPath();
    offCtx.moveTo(12, 388);
    offCtx.lineTo(12, 200);
    offCtx.arc(200, 200, 188, Math.PI, Math.PI * 0.5, false);
    offCtx.lineTo(12, 388);
    offCtx.closePath();
    offCtx.fill();
    offCtx.globalCompositeOperation = 'destination-out';
    traceOriginalPalmCutout(offCtx);

    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.drawImage(offLogo, W - 245, H - 245, 205, 205);
    ctx.restore();

    // 4. Inner gold hairline frame with generous safe margin
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // 5. Category label
    ctx.font = '700 18px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
    ctx.fillStyle = '#EFE08A';
    ctx.fillText(categoryLabel, 60, 96);

    ctx.strokeStyle = 'rgba(229, 193, 88, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(60, 118);
    ctx.lineTo(240, 118);
    ctx.stroke();

    // 6. Dynamic Post Title wrapped safely inside margins (no left/right clipping)
    ctx.font = '800 30px "Plus Jakarta Sans", "Noto Sans Myanmar", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    const lines = wrapCanvasLines(ctx, title, W - 120, 4);
    lines.forEach((line, idx) => {
      ctx.fillText(line, 60, 200 + idx * 52);
    });

    // 7. Bottom Brand Signature
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(239, 224, 138, 0.82)';
    ctx.fillText('AK TOUR • ALKHARIF TOURISM DUBAI', 60, H - 60);
  }, [title, categoryLabel]);

  return (
    <div
      className={`dynamic-canvas-cover-wrap ${className}`}
      onClick={onClick}
      style={{ width: '100%', height: '100%', overflow: 'hidden' }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  );
}
