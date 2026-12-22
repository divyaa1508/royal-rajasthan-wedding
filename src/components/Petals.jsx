import { useEffect, useRef } from 'react';

/* Girte hue genda (marigold) aur gulab ki pankhudiyan — lightweight canvas animation */
export default function Petals({ active = true }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const colors = ['#f59e1b', '#f7b733', '#e8572b', '#c81d4e', '#f28aa0', '#ffcf5a'];
    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = w < 600 ? 12 : 24;
    const make = (initial) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -20,
      r: 4 + Math.random() * 5,
      vy: 0.35 + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.015,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.03,
      color: colors[Math.floor(Math.random() * colors.length)],
      flip: Math.random() * Math.PI,
    });
    const petals = Array.from({ length: count }, () => make(true));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      petals.forEach((p, i) => {
        p.sway += p.swaySpeed;
        p.flip += 0.03;
        p.y += p.vy;
        p.x += Math.sin(p.sway) * 0.6;
        p.rot += p.vr;
        if (p.y > h + 20) petals[i] = make(false);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.7 + 0.3);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.quadraticCurveTo(p.r * 0.9, -p.r * 0.2, 0, p.r);
        ctx.quadraticCurveTo(-p.r * 0.9, -p.r * 0.2, 0, -p.r);
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = '#7a2a10';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 0.7);
        ctx.lineTo(0, p.r * 0.7);
        ctx.stroke();
        ctx.restore();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [active]);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}
