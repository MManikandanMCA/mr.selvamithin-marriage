import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, FloralDivider } from './TraditionalOrnaments';
import './WeddingVenue.css';

export default function WeddingVenue() {
  return (
    <section id="venue-section" className="venue-section indian-mandala-bg">
      <div className="section-shell">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow">Celebrate With Us</p>
          <h2 className="section-title">Wedding Venue</h2>
          <p className="section-subtitle">
            Your presence and heartfelt blessings will make our celebration truly memorable
          </p>
        </motion.div>

        <motion.div
          className="venue-card"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <div className="venue-card__details">
            <div className="venue-pin-badge" aria-hidden="true">
              <MapPin size={28} />
            </div>

            <h3 className="venue-card__name">{WEDDING_DETAILS.venue.name}</h3>
            <p className="venue-card__location">
              {WEDDING_DETAILS.venue.city}, {WEDDING_DETAILS.venue.state}.
            </p>

            <FloralDivider />

            <div className="venue-meta-list">
              <div className="venue-meta-item">
                <Calendar size={19} />
                <div>
                  <span className="venue-meta-item__label">Wedding Date</span>
                  <strong className="venue-meta-item__value">
                    {WEDDING_DETAILS.fullDateText}
                  </strong>
                </div>
              </div>

              <div className="venue-meta-item">
                <Clock size={19} />
                <div>
                  <span className="venue-meta-item__label">Auspicious Celebration</span>
                  <strong className="venue-meta-item__value">
                    Family &amp; Friends Welcome
                  </strong>
                </div>
              </div>
            </div>

            <motion.a
              href={WEDDING_DETAILS.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-directions-btn"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Navigation size={18} />
              <span>Get Directions</span>
            </motion.a>
          </div>

          <div className="venue-card__map-wrap">
            <iframe
              title="MP Mahal, Sivakasi Google Map Location"
              src={WEDDING_DETAILS.venue.embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="venue-card__map"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
