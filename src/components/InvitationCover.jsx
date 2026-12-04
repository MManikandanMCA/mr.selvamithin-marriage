import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Music, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, FloralDivider, MandalaRing, WeddingBell } from './TraditionalOrnaments';
import './InvitationCover.css';

export default function InvitationCover({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  // Lock background scroll while invitation cover is closed
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflowY;
    const prevBodyOverflow = document.body.style.overflowY;
    document.documentElement.style.overflowY = 'hidden';
    document.body.style.overflowY = 'hidden';

    return () => {
      document.documentElement.style.overflowY = prevHtmlOverflow;
      document.body.style.overflowY = prevBodyOverflow;
    };
  }, []);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <motion.div
      className="invite-cover"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.65 } }}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* Left Royal Silk Door */}
      <motion.div
        className="invite-door invite-door--left"
        initial={{ x: '0%' }}
        exit={{
          x: '-102%',
          transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
        }}
        aria-hidden="true"
      >
        <div className="invite-door__trim invite-door__trim--left" />
      </motion.div>

      {/* Right Royal Silk Door */}
      <motion.div
        className="invite-door invite-door--right"
        initial={{ x: '0%' }}
        exit={{
          x: '102%',
          transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
        }}
        aria-hidden="true"
      >
        <div className="invite-door__trim invite-door__trim--right" />
      </motion.div>

      {/* Subtle Ambient Photo Glow behind Doors */}
      <motion.div
        className="invite-cover__backdrop-glow"
        exit={{ opacity: 0, scale: 1.15, transition: { duration: 0.7 } }}
        aria-hidden="true"
      />

      {/* Center Sealed Royal Card */}
      <motion.div
        className="invite-cover__card"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{
          opacity: 0,
          scale: 1.08,
          y: -18,
          transition: { duration: 0.55, ease: 'easeInOut' },
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <CornerFiligree position="tl" light />
        <CornerFiligree position="tr" light />
        <CornerFiligree position="bl" light />
        <CornerFiligree position="br" light />

        <div className="invite-cover__bells" aria-hidden="true">
          <WeddingBell side="left" />
          <WeddingBell side="right" />
        </div>

        <div className="invite-cover__mandala" aria-hidden="true">
          <MandalaRing size={380} opacity={0.18} />
        </div>

        <div className="invite-cover__content">
          <div className="invite-cover__crest" aria-hidden="true">
            <Sparkles size={16} />
            <span>Shubha Vivah</span>
            <Sparkles size={16} />
          </div>

          <p className="invite-cover__eyebrow">{WEDDING_DETAILS.eyebrow}</p>
          <p className="invite-cover__label">{WEDDING_DETAILS.invitationTitle}</p>

          <h1 className="invite-cover__names gold-gradient-text">
            {WEDDING_DETAILS.groom.name}
            <span className="invite-cover__amp"> &amp; </span>
            {WEDDING_DETAILS.bride.name}
          </h1>

          <FloralDivider light />

          <p className="invite-cover__meta">
            {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.venue.shortDisplay}
          </p>

          <motion.button
            type="button"
            className="invite-open-btn"
            onClick={handleOpenClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            autoFocus
          >
            <span className="invite-open-btn__ring" aria-hidden="true" />
            <MailOpen size={20} />
            <span>Open Invitation</span>
          </motion.button>

          <p className="invite-cover__music-note">
            <Music size={14} />
            <span>Tap to open &amp; begin wedding music</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

