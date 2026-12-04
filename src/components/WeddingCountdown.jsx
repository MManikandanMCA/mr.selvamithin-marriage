import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree } from './TraditionalOrnaments';
import './WeddingCountdown.css';

function computeTimeRemaining(targetArgs) {
  const target = new Date(...targetArgs).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return {
      isWeddingArrived: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    isWeddingArrived: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownTile({ value, label }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="countdown-tile">
      <div className="countdown-tile__box">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="countdown-tile__number gold-gradient-text"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown-tile__label">{label}</span>
    </div>
  );
}

export default function WeddingCountdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeTimeRemaining(WEDDING_DETAILS.targetDateArgs)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeRemaining(WEDDING_DETAILS.targetDateArgs));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown-section" className="countdown-section">
      <div className="section-shell">
        <motion.div
          className="countdown-card"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <CornerFiligree position="tl" light />
          <CornerFiligree position="tr" light />
          <CornerFiligree position="bl" light />
          <CornerFiligree position="br" light />

          <div className="section-header countdown-header">
            <p className="section-eyebrow section-eyebrow--light">Counting Every Moment</p>
            <h2 className="section-title section-title--light">
              Until We Say &ldquo;Forever&rdquo;
            </h2>
            <p className="section-subtitle section-subtitle--light">
              {WEDDING_DETAILS.fullDateText} &bull; {WEDDING_DETAILS.timeDisplay} &bull;{' '}
              {WEDDING_DETAILS.venue.shortDisplay}
            </p>
          </div>

          {timeLeft.isWeddingArrived ? (
            <motion.div
              className="countdown-arrived"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <div className="countdown-arrived__icons" aria-hidden="true">
                <Sparkles size={24} />
                <Heart size={28} fill="#f2d27a" />
                <Sparkles size={24} />
              </div>
              <h3 className="countdown-arrived__title gold-gradient-text">
                Today Is the Wedding Celebration!
              </h3>
              <p className="countdown-arrived__msg">
                Warmest congratulations to {WEDDING_DETAILS.groom.name} &amp;{' '}
                {WEDDING_DETAILS.bride.name}. May your life together be filled with eternal joy,
                prosperity, and love!
              </p>
            </motion.div>
          ) : (
            <div className="countdown-grid" role="timer" aria-live="polite">
              <CountdownTile value={timeLeft.days} label="Days" />
              <CountdownTile value={timeLeft.hours} label="Hours" />
              <CountdownTile value={timeLeft.minutes} label="Minutes" />
              <CountdownTile value={timeLeft.seconds} label="Seconds" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
