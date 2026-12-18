import { useEffect, useRef, useState } from 'react';

// keys: left/right arrows switch screenshots (only while this gallery is the open panel).
export default function Gallery({ shots, keys = false }) {
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const n = shots.length;

  useEffect(() => {
    if (!keys || n < 2) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        setI((x) => (x + (e.key === 'ArrowRight' ? 1 : -1) + n) % n);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keys, n]);

  if (!n) return <div className="shot placeholder">Screenshots coming soon</div>;

  const go = (d) => setI((x) => (x + d + n) % n);
  const shot = shots[i];

  return (
    <figure className="gallery">
      <div
        className="shot"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (n > 1 && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
      </div>
      {n > 1 && (
        <figcaption className="gal-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot">‹</button>
          <span aria-live="polite">{i + 1} / {n}</span>
          <button type="button" onClick={() => go(1)} aria-label="Next screenshot">›</button>
        </figcaption>
      )}
    </figure>
  );
}
