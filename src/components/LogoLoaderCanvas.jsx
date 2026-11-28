import React, { useEffect, useRef } from 'react';

const SIZE = 220;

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

export default function LogoLoaderCanvas({
  label = 'AK Tour သတင်းနှင့် အချက်အလက်များ ရယူနေပါသည်...',
  subLabel = 'ခေတ္တစောင့်ဆိုင်းပေးပါ'
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-render the crisp AK Tour logo onto an offscreen 400x400 canvas
    const offLogo = document.createElement('canvas');
    offLogo.width = 400;
    offLogo.height = 400;
    const offCtx = offLogo.getContext('2d');

    const drawLogoWithShimmer = (shimmerOffset) => {
      offCtx.clearRect(0, 0, 400, 400);
      offCtx.save();

      const grad = offCtx.createLinearGradient(0, 20, 400, 380);
      grad.addColorStop(0, '#EFE08A');
      grad.addColorStop(Math.max(0.05, Math.min(0.95, shimmerOffset - 0.15)), '#D4AF37');
      grad.addColorStop(Math.max(0.1, Math.min(0.98, shimmerOffset)), '#FFF6C2');
      grad.addColorStop(Math.max(0.15, Math.min(0.99, shimmerOffset + 0.15)), '#CDA030');
      grad.addColorStop(1, '#B88917');
      offCtx.fillStyle = grad;

      offCtx.beginPath();
      offCtx.moveTo(12, 388);
      offCtx.lineTo(12, 200);
      offCtx.arc(200, 200, 188, Math.PI, Math.PI * 0.5, false);
      offCtx.lineTo(12, 388);
      offCtx.closePath();
      offCtx.fill();

      offCtx.globalCompositeOperation = 'destination-out';
      traceOriginalPalmCutout(offCtx);
      offCtx.restore();
    };

    // Orbiting gold particles
    const orbitParticles = Array.from({ length: 42 }, (_, i) => ({
      angle: (i / 42) * Math.PI * 2,
      radius: 74 + (i % 3) * 11,
      speed: 0.022 + (i % 4) * 0.004,
      size: 1.6 + (i % 3) * 0.9,
      alpha: 0.4 + (i % 5) * 0.12
    }));

    let startTime = performance.now();
    let rafId = null;

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, SIZE, SIZE);

      const cx = SIZE / 2;
      const cy = SIZE / 2;

      // Soft pulsing ambient gold halo
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.2);
      const haloGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 98);
      haloGrad.addColorStop(0, `rgba(229, 193, 88, ${0.24 + pulse * 0.12})`);
      haloGrad.addColorStop(0.65, `rgba(212, 175, 55, ${0.08 + pulse * 0.05})`);
      haloGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 98, 0, Math.PI * 2);
      ctx.fill();

      // Outer rotating golden arc ring 1
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 2.1);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, 82, 0, Math.PI * 1.15);
      ctx.stroke();
      ctx.restore();

      // Outer counter-rotating golden arc ring 2
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-elapsed * 1.5);
      ctx.strokeStyle = 'rgba(239, 224, 138, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, 90, Math.PI * 0.3, Math.PI * 1.25);
      ctx.stroke();
      ctx.restore();

      // Swirling gold dust particles
      orbitParticles.forEach((p) => {
        p.angle += p.speed;
        const r = p.radius + Math.sin(elapsed * 2.5 + p.angle) * 3.5;
        const px = cx + Math.cos(p.angle) * r;
        const py = cy + Math.sin(p.angle) * r;

        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw central AK Tour Original Logo with sweeping gold shimmer
      const shimmerPos = (elapsed * 0.65) % 1;
      drawLogoWithShimmer(shimmerPos);

      const logoSize = 112 + Math.sin(elapsed * 3.2) * 2.5;
      ctx.save();
      ctx.shadowColor = 'rgba(181, 142, 36, 0.28)';
      ctx.shadowBlur = 16;
      ctx.drawImage(
        offLogo,
        cx - logoSize / 2,
        cy - logoSize / 2,
        logoSize,
        logoSize
      );
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="ak-logo-loader-wrap" role="status" aria-live="polite">
      <div className="ak-logo-loader-canvas-box">
        <canvas
          ref={canvasRef}
          style={{ width: `${SIZE}px`, height: `${SIZE}px`, display: 'block' }}
        />
      </div>
      <h3 className="ak-loader-title">{label}</h3>
      <p className="ak-loader-sub">{subLabel}</p>
      <div className="ak-loader-bar-track">
        <div className="ak-loader-bar-fill" />
      </div>
    </div>
  );
}
