import React, { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import { CornerFiligree, MandalaRing } from './TraditionalOrnaments';
import './HandJoiningAnimation.css';

export default function HandJoiningAnimation() {
  const containerRef = useRef(null);

  // Scroll-controlled choreography ONLY (no autoplay)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Hands start separated on left & right, then glide smoothly together as user scrolls
  const groomX = useTransform(scrollYProgress, [0, 0.6], ['-32%', '0%']);
  const groomRotate = useTransform(scrollYProgress, [0, 0.6], [-4, 0]);
  const brideX = useTransform(scrollYProgress, [0, 0.6], ['32%', '0%']);
  const brideRotate = useTransform(scrollYProgress, [0, 0.6], [4, 0]);

  // Split layers fade out right as the full unmasked original photo locks in seamlessly
  const splitOpacity = useTransform(scrollYProgress, [0, 0.52, 0.66], [1, 1, 0]);
  const joinedOpacity = useTransform(scrollYProgress, [0.46, 0.64], [0, 1]);
  const joinedScale = useTransform(scrollYProgress, [0.54, 0.88], [0.99, 1.03]);

  // Center bond spark visible while hands are approaching, merges into the union aura
  const bridgeOpacity = useTransform(scrollYProgress, [0.05, 0.38, 0.58], [0.7, 1, 0]);

  // Union golden glow, heart burst & sparkles when hands join
  const unionGlowOpacity = useTransform(scrollYProgress, [0.52, 0.72, 1], [0, 1, 0.95]);
  const unionGlowScale = useTransform(scrollYProgress, [0.52, 0.8], [0.5, 1.15]);
  const heartOpacity = useTransform(scrollYProgress, [0.56, 0.74], [0, 1]);
  const heartScale = useTransform(scrollYProgress, [0.56, 0.78], [0.45, 1]);

  // Message reveal: "Two Hearts, One Beautiful Journey"
  const messageOpacity = useTransform(scrollYProgress, [0.62, 0.8], [0, 1]);
  const messageY = useTransform(scrollYProgress, [0.62, 0.8], [24, 0]);

  // Helper prompt fades away once visitor begins scrolling through the stage
  const hintOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const progressBarScaleX = useTransform(scrollYProgress, [0, 0.65], [0.08, 1]);

  const burstParticles = useMemo(
    () => [
      { id: 1, x: '-36%', y: '-34%', size: 8, type: 'spark' },
      { id: 2, x: '38%', y: '-30%', size: 10, type: 'petal' },
      { id: 3, x: '-42%', y: '18%', size: 9, type: 'petal' },
      { id: 4, x: '44%', y: '22%', size: 7, type: 'spark' },
      { id: 5, x: '-18%', y: '-44%', size: 11, type: 'petal' },
      { id: 6, x: '22%', y: '-42%', size: 8, type: 'spark' },
      { id: 7, x: '-26%', y: '38%', size: 7, type: 'spark' },
      { id: 8, x: '28%', y: '36%', size: 10, type: 'petal' },
    ],
    []
  );

  return (
    <section
      id="hand-joining-section"
      ref={containerRef}
      className="hand-scroll-section"
      aria-label="Sacred Hand-Joining Scroll Experience"
    >
      <div className="hand-scroll-sticky">
        <div className="hand-scroll-mandala" aria-hidden="true">
          <MandalaRing size={540} opacity={0.14} />
        </div>

        <div className="hand-scroll-inner section-shell">
          <div className="hand-scroll-header">
            <p className="section-eyebrow section-eyebrow--light">A Sacred Promise</p>
            <h2 className="section-title section-title--light">Panigrahana — Joining of Hands</h2>
          </div>

          {/* Interactive Scroll Stage */}
          <div className="hand-stage">
            <CornerFiligree position="tl" light />
            <CornerFiligree position="tr" light />
            <CornerFiligree position="bl" light />
            <CornerFiligree position="br" light />

            {/* Golden Union Glow */}
            <motion.div
              className="hand-stage__union-glow"
              style={{ opacity: unionGlowOpacity, scale: unionGlowScale }}
              aria-hidden="true"
            />

            {/* Floating Petals & Sparkles around Joined Hands */}
            <motion.div
              className="hand-stage__particles"
              style={{ opacity: unionGlowOpacity }}
              aria-hidden="true"
            >
              {burstParticles.map((p) => (
                <span
                  key={p.id}
                  className={`hand-particle hand-particle--${p.type}`}
                  style={{
                    left: `calc(50% + ${p.x})`,
                    top: `calc(50% + ${p.y})`,
                    width: `${p.size}px`,
                    height: p.type === 'petal' ? `${p.size * 1.3}px` : `${p.size}px`,
                  }}
                />
              ))}
            </motion.div>

            {/* Frame matching original 678x452 (3:2) aspect ratio cleanly */}
            <div className="hand-canvas">
              {/* Central glowing spark before hands touch */}
              <motion.div
                className="hand-bridge-spark"
                style={{ opacity: bridgeOpacity }}
                aria-hidden="true"
              >
                <Sparkles size={22} />
              </motion.div>

              {/* Layer 1: Groom's Hand (slides in from left) */}
              <motion.div
                className="hand-layer hand-layer--groom"
                style={{
                  x: groomX,
                  rotate: groomRotate,
                  opacity: splitOpacity,
                }}
              >
                <img
                  src={WEDDING_DETAILS.images.weddingHands}
                  alt="Groom hand reaching forward"
                  className="hand-img hand-img--groom"
                />
              </motion.div>

              {/* Layer 2: Bride's Hand (slides in from right) */}
              <motion.div
                className="hand-layer hand-layer--bride"
                style={{
                  x: brideX,
                  rotate: brideRotate,
                  opacity: splitOpacity,
                }}
              >
                <img
                  src={WEDDING_DETAILS.images.weddingHands}
                  alt="Bride hand adorned with bangles and flowers reaching forward"
                  className="hand-img hand-img--bride"
                />
              </motion.div>

              {/* Layer 3: Full Original Unmasked Photo once united */}
              <motion.div
                className="hand-layer hand-layer--joined"
                style={{
                  opacity: joinedOpacity,
                  scale: joinedScale,
                }}
              >
                <img
                  src={WEDDING_DETAILS.images.weddingHands}
                  alt="Bride and groom hands joined together with sacred thread, gold ring, bangles, and flowers"
                  className="hand-img hand-img--full"
                />
              </motion.div>

              {/* Golden Heart Badge rising above the joined hands */}
              <motion.div
                className="hand-union-heart"
                style={{ opacity: heartOpacity, scale: heartScale }}
                aria-hidden="true"
              >
                <Heart size={28} fill="#f2d27a" color="#fff6d1" />
              </motion.div>
            </div>

            {/* Revealed Message & Scroll Progress */}
            <div className="hand-stage__footer">
              <motion.p
                className="hand-stage__hint"
                style={{ opacity: hintOpacity }}
              >
                Scroll slowly to bring our hands together
              </motion.p>

              <motion.div
                className="hand-stage__message-wrap"
                style={{ opacity: messageOpacity, y: messageY }}
              >
                <h3 className="hand-stage__message gold-gradient-text">
                  {WEDDING_DETAILS.handJoiningMessage}
                </h3>
                <p className="hand-stage__subnote">
                  Bound by love, blessed by tradition, united forever
                </p>
              </motion.div>

              <div className="hand-progress-track" aria-hidden="true">
                <motion.div
                  className="hand-progress-fill"
                  style={{ scaleX: progressBarScaleX }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
