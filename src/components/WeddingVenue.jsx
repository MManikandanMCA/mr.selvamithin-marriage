import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, FloralDivider } from './TraditionalOrnaments';
import './WeddingVenue.css';

function VenueCard({ event, reverseLayout = false }) {
  return (
    <motion.article
      className={`venue-card ${reverseLayout ? 'venue-card--reverse' : ''}`}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85 }}
    >
      <CornerFiligree position="tl" />
      <CornerFiligree position="tr" />
      <CornerFiligree position="bl" />
      <CornerFiligree position="br" />

      <div className="venue-card__details">
        <span className="venue-card__badge">
          <Sparkles size={13} />
          <span>{event.badge}</span>
        </span>

        <div className="venue-pin-badge" aria-hidden="true">
          <MapPin size={26} />
        </div>

        <h3 className="venue-card__name">{event.name}</h3>
        <p className="venue-card__location">
          {event.city}, {event.state}.
        </p>

        <FloralDivider />

        <div className="venue-meta-list">
          <div className="venue-meta-item">
            <Calendar size={19} />
            <div>
              <span className="venue-meta-item__label">Occasion</span>
              <strong className="venue-meta-item__value">{event.dateText}</strong>
            </div>
          </div>

          <div className="venue-meta-item">
            <Clock size={19} />
            <div>
              <span className="venue-meta-item__label">{event.timeLabel}</span>
              <strong className="venue-meta-item__value">{event.timeText}</strong>
            </div>
          </div>
        </div>

        <motion.a
          href={event.mapsUrl}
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
          title={`${event.name}, ${event.city} Satellite Map`}
          src={event.embedMapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="venue-card__map"
        />
      </div>
    </motion.article>
  );
}

export default function WeddingVenue() {
  const events = [WEDDING_DETAILS.venue, WEDDING_DETAILS.reception];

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
          <h2 className="section-title">Wedding &amp; Reception Venues</h2>
          <p className="section-subtitle">
            Your presence and heartfelt blessings will make our celebrations truly memorable
          </p>
        </motion.div>

        <div className="venue-list">
          {events.map((event, idx) => (
            <VenueCard
              key={event.badge}
              event={event}
              reverseLayout={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
