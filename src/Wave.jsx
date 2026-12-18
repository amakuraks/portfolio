import { useEffect, useRef } from 'react';

// Translucent ribbons drifting across the gradient background.
const ribbons = [
  { y: 0.56, amp: 0.07, freq: 1.3, speed: 0.12, thick: 0.05, alpha: 0.10 },
  { y: 0.60, amp: 0.05, freq: 2.1, speed: -0.09, thick: 0.03, alpha: 0.08 },
  { y: 0.58, amp: 0.09, freq: 0.8, speed: 0.06, thick: 0.07, alpha: 0.06 },
];

export default function Wave() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let raf = 0;

    const curve = (r, p, t) => h * (r.y + r.amp * Math.sin(p * Math.PI * 2 * r.freq + t * r.speed) * Math.sin(p * Math.PI + t * r.speed * 0.5));

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const r of ribbons) {
        const step = 8;
        const band = (p) => h * r.thick * (0.6 + 0.4 * Math.sin(p * Math.PI * 3 + t * r.speed * 2));
        const grad = ctx.createLinearGradient(0, h * (r.y - r.amp), 0, h * (r.y + r.amp + r.thick));
        grad.addColorStop(0, `rgba(255,255,255,${r.alpha * 1.8})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');

        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, curve(r, x / w, t));
        for (let x = w + step; x >= 0; x -= step) ctx.lineTo(x, curve(r, x / w, t) + band(x / w));
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) ctx.lineTo(x, curve(r, x / w, t));
        ctx.strokeStyle = `rgba(255,255,255,${r.alpha * 2.5})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(0);
    };

    const loop = (ms) => {
      draw(ms / 1000);
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="wave" aria-hidden="true" />;
}
