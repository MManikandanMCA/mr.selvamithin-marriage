import React from 'react';
import { motion } from 'framer-motion';

/**
 * Traditional South Indian Temple Bell (animated gentle pendulum swing).
 */
export function WeddingBell({ side = 'left' }) {
  const isLeft = side === 'left';
  return (
    <motion.div
      className={`wedding-bell wedding-bell--${side}`}
      initial={{ opacity: 0, y: -24 }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: isLeft ? [-4, 4, -4] : [4, -4, 4],
      }}
      transition={{
        opacity: { duration: 1, delay: 0.35 },
        y: { duration: 1, delay: 0.35 },
        rotate: {
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: isLeft ? 0 : 0.4,
        },
      }}
      aria-hidden="true"
      style={{ transformOrigin: 'top center' }}
    >
      <svg viewBox="0 0 80 130" width="64" height="104" fill="none">
        <defs>
          <linearGradient id={`bellGold-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff2bc" />
            <stop offset="45%" stopColor="#d8a83e" />
            <stop offset="100%" stopColor="#8a5f14" />
          </linearGradient>
        </defs>
        {/* Hanging Chain */}
        <line x1="40" y1="0" x2="40" y2="34" stroke={`url(#bellGold-${side})`} strokeWidth="2.5" />
        <circle cx="40" cy="14" r="3" fill="#f2d27a" />
        <circle cx="40" cy="26" r="3" fill="#f2d27a" />
        {/* Kalash / Top Crown */}
        <path
          d="M32 36 C32 31, 48 31, 48 36 L44 43 L36 43 Z"
          fill={`url(#bellGold-${side})`}
        />
        {/* Bell Dome */}
        <path
          d="M35 43 C24 47, 20 65, 17 83 C15 91, 11 94, 9 96 L71 96 C69 94, 65 91, 63 83 C60 65, 56 47, 45 43 Z"
          fill={`url(#bellGold-${side})`}
          stroke="#fff0b3"
          strokeWidth="1"
        />
        {/* Decorative Bands */}
        <path d="M21 76 Q40 81 59 76" stroke="#6b1124" strokeWidth="2" opacity="0.65" />
        <path d="M16 88 Q40 93 64 88" stroke="#6b1124" strokeWidth="1.5" opacity="0.55" />
        {/* Bell Clapper */}
        <circle cx="40" cy="101" r="6" fill="#f5d376" stroke="#8a5f14" strokeWidth="1.5" />
        {/* Hanging Floral Tassel */}
        <circle cx="40" cy="113" r="3" fill="#e86f7c" />
        <circle cx="40" cy="121" r="2.2" fill="#f2d27a" />
      </svg>
    </motion.div>
  );
}

/**
 * Ornate Royal Indian Corner Filigree used to frame hero & luxury cards.
 */
export function CornerFiligree({ position = 'tl', light = false }) {
  const strokeColor = light ? '#f2d27a' : '#c89b3c';
  const transforms = {
    tl: 'rotate(0deg)',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      className={`corner-filigree corner-filigree--${position}`}
      viewBox="0 0 90 90"
      fill="none"
      aria-hidden="true"
      style={{ transform: transforms[position] }}
    >
      <path
        d="M4 68 L4 14 Q4 4 14 4 L68 4"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 52 L12 18 Q12 12 18 12 L52 12"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeOpacity="0.7"
      />
      <path
        d="M16 16 C28 16, 30 28, 20 34 C14 38, 12 28, 16 16 Z"
        stroke={strokeColor}
        strokeWidth="1.2"
        fill={strokeColor}
        fillOpacity="0.16"
      />
      <circle cx="16" cy="16" r="3.2" fill={strokeColor} />
      <circle cx="34" cy="12" r="2" fill={strokeColor} fillOpacity="0.85" />
      <circle cx="12" cy="34" r="2" fill={strokeColor} fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Animated Sacred Floral & Lotus Divider
 */
export function FloralDivider({ light = false, centerSymbol = null }) {
  const color = light ? '#f2d27a' : '#c89b3c';
  return (
    <motion.div
      className="floral-divider"
      initial={{ opacity: 0, scaleX: 0.75 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <span className="floral-divider__line" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
      {centerSymbol ? (
        <span className="floral-divider__symbol">{centerSymbol}</span>
      ) : (
        <svg viewBox="0 0 64 36" width="52" height="30" fill="none" aria-hidden="true">
          <path
            d="M32 4 C36 12, 39 18, 32 28 C25 18, 28 12, 32 4 Z"
            fill={color}
            fillOpacity="0.88"
          />
          <path
            d="M32 27 C24 23, 18 17, 14 10 C22 12, 28 18, 32 27 Z"
            fill={color}
            fillOpacity="0.58"
          />
          <path
            d="M32 27 C40 23, 46 17, 50 10 C42 12, 36 18, 32 27 Z"
            fill={color}
            fillOpacity="0.58"
          />
          <circle cx="10" cy="20" r="2.2" fill={color} />
          <circle cx="54" cy="20" r="2.2" fill={color} />
          <circle cx="32" cy="31" r="2.5" fill={color} />
        </svg>
      )}
      <span className="floral-divider__line" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </motion.div>
  );
}

/**
 * Rotating Sacred Mandala Ring Backdrop (subtle, GPU-composited)
 */
export function MandalaRing({ size = 420, opacity = 0.14, className = '' }) {
  return (
    <motion.svg
      className={`mandala-ring ${className}`}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      style={{ opacity }}
      animate={{ rotate: 360 }}
      transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="100" cy="100" r="94" stroke="#e6c678" strokeWidth="0.7" strokeDasharray="3 5" />
      <circle cx="100" cy="100" r="78" stroke="#e6c678" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="58" stroke="#e6c678" strokeWidth="0.6" strokeDasharray="2 4" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = (idx * 360) / 16;
        return (
          <g key={idx} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 10 C105 22, 105 32, 100 42 C95 32, 95 22, 100 10 Z"
              stroke="#f2d27a"
              strokeWidth="0.75"
              fill="#f2d27a"
              fillOpacity="0.08"
            />
            <circle cx="100" cy="50" r="1.4" fill="#f2d27a" />
          </g>
        );
      })}
    </motion.svg>
  );
}
