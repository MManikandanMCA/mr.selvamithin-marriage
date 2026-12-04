import React, { useMemo } from 'react';
import './AmbientEffects.css';

/**
 * Lightweight GPU-accelerated falling petals & floating golden dust across the page.
 * Kept restrained in count so animations stay silky-smooth at 60fps on mobile and 4K.
 */
export default function AmbientEffects() {
  const petals = useMemo(
    () => [
      { id: 1, left: '6%', delay: '0s', duration: '14s', size: 15, hue: 'rose', drift: '45px' },
      { id: 2, left: '16%', delay: '3.2s', duration: '17s', size: 13, hue: 'marigold', drift: '-38px' },
      { id: 3, left: '28%', delay: '6.5s', duration: '15s', size: 16, hue: 'rose', drift: '52px' },
      { id: 4, left: '42%', delay: '1.8s', duration: '18s', size: 12, hue: 'gold', drift: '-42px' },
      { id: 5, left: '58%', delay: '5.1s', duration: '16s', size: 15, hue: 'marigold', drift: '36px' },
      { id: 6, left: '72%', delay: '2.4s', duration: '14.5s', size: 14, hue: 'rose', drift: '-48px' },
      { id: 7, left: '84%', delay: '7.4s', duration: '17.5s', size: 16, hue: 'gold', drift: '40px' },
      { id: 8, left: '93%', delay: '4.3s', duration: '15.5s', size: 13, hue: 'marigold', drift: '-34px' },
    ],
    []
  );

  const sparkles = useMemo(
    () => [
      { id: 1, left: '11%', top: '18%', delay: '0.2s', duration: '5.5s', size: 5 },
      { id: 2, left: '24%', top: '62%', delay: '1.6s', duration: '6.2s', size: 4 },
      { id: 3, left: '37%', top: '34%', delay: '2.8s', duration: '5.8s', size: 6 },
      { id: 4, left: '53%', top: '76%', delay: '0.9s', duration: '6.5s', size: 4 },
      { id: 5, left: '67%', top: '24%', delay: '3.1s', duration: '5.4s', size: 5 },
      { id: 6, left: '79%', top: '54%', delay: '1.4s', duration: '6.1s', size: 6 },
      { id: 7, left: '89%', top: '32%', delay: '2.2s', duration: '5.9s', size: 4 },
      { id: 8, left: '91%', top: '81%', delay: '0.5s', duration: '6.6s', size: 5 },
    ],
    []
  );

  return (
    <div className="ambient-layer" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={`ambient-petal ambient-petal--${p.hue}`}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift-x': p.drift,
          }}
        />
      ))}

      {sparkles.map((s) => (
        <span
          key={s.id}
          className="ambient-sparkle"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}
