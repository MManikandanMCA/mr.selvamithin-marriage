import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { FloralDivider } from './TraditionalOrnaments';
import './WeddingFooter.css';

export default function WeddingFooter() {
  return (
    <footer className="wedding-footer">
      <div className="section-shell wedding-footer__inner">
        <motion.div
          className="wedding-footer__couple-signoff"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="wedding-footer__bless-text">With Warmest Regards &amp; Blessings</p>
          <h3 className="wedding-footer__names gold-gradient-text">
            {WEDDING_DETAILS.groom.name} &amp; {WEDDING_DETAILS.bride.name}
          </h3>
          <p className="wedding-footer__date-venue">
            {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.venue.shortDisplay}
          </p>
        </motion.div>

        <FloralDivider light />

        <div className="wedding-footer__dev-card">
          <p className="wedding-footer__copyright">{WEDDING_DETAILS.developer.copyright}</p>

          <div className="wedding-footer__dev-profile">
            <a
              href={WEDDING_DETAILS.developer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wedding-footer__avatar-frame"
              aria-label={`View ${WEDDING_DETAILS.developer.name} on Instagram`}
            >
              <img
                src={WEDDING_DETAILS.developer.photo}
                alt={WEDDING_DETAILS.developer.name}
                className="wedding-footer__avatar-img"
              />
            </a>

            <div className="wedding-footer__dev-meta">
              <p className="wedding-footer__developed-by">
                Developed with <span aria-label="love">❤️</span> by
              </p>
              <p className="wedding-footer__dev-name">{WEDDING_DETAILS.developer.name}</p>
              <p className="wedding-footer__dev-role">{WEDDING_DETAILS.developer.role}</p>
            </div>
          </div>

          <div className="wedding-footer__links">
            <a
              href={`mailto:${WEDDING_DETAILS.developer.email}`}
              className="wedding-footer__link"
            >
              <Mail size={16} />
              <span>{WEDDING_DETAILS.developer.email}</span>
            </a>

            <a
              href={`tel:${WEDDING_DETAILS.developer.phone}`}
              className="wedding-footer__link"
            >
              <Phone size={16} />
              <span>{WEDDING_DETAILS.developer.phone}</span>
            </a>

            <a
              href={WEDDING_DETAILS.developer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wedding-footer__link"
            >
              <Instagram size={16} />
              <span>@its.manikandan_</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
