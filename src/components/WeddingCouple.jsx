import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, FloralDivider } from './TraditionalOrnaments';
import './WeddingCouple.css';

export default function WeddingCouple() {
  return (
    <section id="couple-section" className="couple-section indian-mandala-bg">
      <div className="section-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow">Blessed Union</p>
          <h2 className="section-title">Bride &amp; Groom</h2>
          <p className="section-subtitle">
            Two souls walking together with the grace of elders and the warmth of family
          </p>
        </motion.div>

        <div className="couple-grid">
          {/* Bride Card — Enters from the Left */}
          <motion.article
            className="couple-card"
            initial={{ opacity: 0, x: -72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <CornerFiligree position="tl" />
            <CornerFiligree position="tr" />
            <CornerFiligree position="bl" />
            <CornerFiligree position="br" />

            <div className="couple-card__frame">
              <img
                src={WEDDING_DETAILS.images.coupleEngagement}
                alt="M. Nandhini — The Bride"
                className="couple-card__photo couple-card__photo--bride"
              />
              <div className="couple-card__frame-ring" aria-hidden="true" />
            </div>

            <motion.div
              className="couple-card__info"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <span className="couple-card__badge">{WEDDING_DETAILS.bride.role}</span>
              <h3 className="couple-card__name">{WEDDING_DETAILS.bride.name}</h3>
              <p className="couple-card__degree">
                <GraduationCap size={16} />
                <span>{WEDDING_DETAILS.bride.qualification}</span>
              </p>
              <p className="couple-card__blessings">{WEDDING_DETAILS.bride.blessings}</p>
            </motion.div>
          </motion.article>

          {/* Center Animated Floral Divider & Glowing "&" */}
          <motion.div
            className="couple-center"
            initial={{ opacity: 0, scale: 0.72 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.15 }}
          >
            <div className="couple-center__vine couple-center__vine--top" aria-hidden="true" />
            <div className="couple-center__emblem">
              <span className="couple-center__amp">&amp;</span>
            </div>
            <div className="couple-center__vine couple-center__vine--bottom" aria-hidden="true" />
            <div className="couple-center__mobile-divider">
              <FloralDivider centerSymbol="&" />
            </div>
          </motion.div>

          {/* Groom Card — Enters from the Right */}
          <motion.article
            className="couple-card"
            initial={{ opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <CornerFiligree position="tl" />
            <CornerFiligree position="tr" />
            <CornerFiligree position="bl" />
            <CornerFiligree position="br" />

            <div className="couple-card__frame">
              <img
                src={WEDDING_DETAILS.images.coupleEngagement}
                alt="M. SelvaMithin Kumar — The Groom"
                className="couple-card__photo couple-card__photo--groom"
              />
              <div className="couple-card__frame-ring" aria-hidden="true" />
            </div>

            <motion.div
              className="couple-card__info"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <span className="couple-card__badge">{WEDDING_DETAILS.groom.role}</span>
              <h3 className="couple-card__name">{WEDDING_DETAILS.groom.name}</h3>
              <p className="couple-card__degree">
                <GraduationCap size={16} />
                <span>{WEDDING_DETAILS.groom.qualification}</span>
              </p>
              <p className="couple-card__blessings">{WEDDING_DETAILS.groom.blessings}</p>
            </motion.div>
          </motion.article>
        </div>

        {/* Full Uncropped Couple Memories Showcase */}
        <motion.div
          className="couple-memories"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
        >
          <div className="couple-memories__header">
            <Sparkles size={18} />
            <span>Cherished Moments Together</span>
            <Sparkles size={18} />
          </div>

          <div className="couple-memories__grid">
            <motion.figure
              className="memory-frame"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="memory-frame__img-wrap">
                <img
                  src={WEDDING_DETAILS.images.coupleEngagement}
                  alt="M. SelvaMithin Kumar and M. Nandhini engagement celebration"
                  className="memory-frame__img"
                />
              </div>
              <figcaption className="memory-frame__caption">
                Engagement Celebration
              </figcaption>
            </motion.figure>

            <motion.figure
              className="memory-frame"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <div className="memory-frame__img-wrap memory-frame__img-wrap--temple">
                <img
                  src={WEDDING_DETAILS.images.coupleTemple}
                  alt="M. SelvaMithin Kumar and M. Nandhini seeking divine temple blessings"
                  className="memory-frame__img memory-frame__img--contain"
                />
              </div>
              <figcaption className="memory-frame__caption">
                Sacred Temple Blessings
              </figcaption>
            </motion.figure>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
