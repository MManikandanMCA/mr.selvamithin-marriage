import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronDown } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, FloralDivider, MandalaRing, WeddingBell } from './TraditionalOrnaments';
import './WeddingHero.css';

export default function WeddingHero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, 48]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('hand-joining-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" ref={heroRef} className="wedding-hero">
      {/* Parallax Background Layer using User's Backlit Silhouette Photo */}
      <motion.div className="wedding-hero__bg-wrap" style={{ y: bgY, scale: bgScale }}>
        <img
          src={WEDDING_DETAILS.images.heroBg}
          alt=""
          aria-hidden="true"
          className="wedding-hero__bg-ambient"
        />
        <img
          src={WEDDING_DETAILS.images.heroBg}
          alt="M. SelvaMithin Kumar and M. Nandhini silhouette holding wedding rings"
          className="wedding-hero__bg-main"
          fetchPriority="high"
        />
        <div className="wedding-hero__overlay" />
      </motion.div>

      {/* Traditional Royal Border Frame */}
      <div className="wedding-hero__frame" aria-hidden="true">
        <CornerFiligree position="tl" light />
        <CornerFiligree position="tr" light />
        <CornerFiligree position="bl" light />
        <CornerFiligree position="br" light />
      </div>

      {/* Animated Temple Bells */}
      <div className="wedding-hero__bells" aria-hidden="true">
        <WeddingBell side="left" />
        <WeddingBell side="right" />
      </div>

      {/* Subtle Rotating Sacred Mandala */}
      <div className="wedding-hero__mandala" aria-hidden="true">
        <MandalaRing size={560} opacity={0.18} />
      </div>

      {/* Main Hero Content */}
      <motion.div
        className="wedding-hero__content"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        {/* Glowing Interlocking Wedding Rings */}
        <motion.div
          className="wedding-hero__rings"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 110 56" width="84" height="44" fill="none">
            <defs>
              <linearGradient id="ringGoldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff4c4" />
                <stop offset="50%" stopColor="#e3b64f" />
                <stop offset="100%" stopColor="#9c6c18" />
              </linearGradient>
            </defs>
            <circle cx="40" cy="30" r="18" stroke="url(#ringGoldGrad)" strokeWidth="3.2" />
            <circle cx="70" cy="30" r="18" stroke="url(#ringGoldGrad)" strokeWidth="3.2" />
            {/* Diamond sparkle on ring */}
            <polygon points="70,6 75,12 70,17 65,12" fill="#fff7d6" stroke="#e3b64f" strokeWidth="1" />
          </svg>
        </motion.div>

        <motion.p
          className="wedding-hero__eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
        >
          {WEDDING_DETAILS.eyebrow}
        </motion.p>

        <motion.p
          className="wedding-hero__invite-label"
          initial={{ opacity: 0, letterSpacing: '0.45em' }}
          animate={{ opacity: 1, letterSpacing: '0.28em' }}
          transition={{ duration: 1, delay: 0.35 }}
        >
          {WEDDING_DETAILS.invitationTitle}
        </motion.p>

        <div className="wedding-hero__names">
          <motion.h1
            className="wedding-hero__name gold-gradient-text"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.5 }}
          >
            {WEDDING_DETAILS.groom.name}
          </motion.h1>

          <motion.span
            className="wedding-hero__amp"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            &amp;
          </motion.span>

          <motion.h2
            className="wedding-hero__name gold-gradient-text"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.85 }}
          >
            {WEDDING_DETAILS.bride.name}
          </motion.h2>
        </div>

        <FloralDivider light />

        <motion.div
          className="wedding-hero__details"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
        >
          <div className="wedding-hero__detail-pill">
            <Calendar size={18} strokeWidth={1.8} />
            <span>{WEDDING_DETAILS.dateDisplay}</span>
          </div>
          <div className="wedding-hero__detail-pill">
            <Clock size={18} strokeWidth={1.8} />
            <span>{WEDDING_DETAILS.timeDisplay}</span>
          </div>
          <div className="wedding-hero__detail-pill">
            <MapPin size={18} strokeWidth={1.8} />
            <span>{WEDDING_DETAILS.venue.shortDisplay}</span>
          </div>
        </motion.div>

        <motion.button
          type="button"
          className="wedding-hero__scroll-btn"
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.35 }}
          aria-label="Scroll down to view wedding invitation"
        >
          <span className="wedding-hero__scroll-text">Scroll to Begin the Journey</span>
          <motion.span
            className="wedding-hero__scroll-chevron"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={22} />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}
