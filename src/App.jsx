import React, { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import AmbientEffects from './components/AmbientEffects';
import InvitationCover from './components/InvitationCover';
import WeddingHero from './components/WeddingHero';
import HandJoiningAnimation from './components/HandJoiningAnimation';
import WeddingCouple from './components/WeddingCouple';
import WeddingCountdown from './components/WeddingCountdown';
import WeddingVenue from './components/WeddingVenue';
import WeddingFooter from './components/WeddingFooter';
import MusicPlayer from './components/MusicPlayer';
import ShareInvitation from './components/ShareInvitation';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const musicPlayerRef = useRef(null);

  const handleOpenInvitation = () => {
    // Trigger YouTube music directly inside the user click gesture
    musicPlayerRef.current?.playFromGesture();
    window.scrollTo(0, 0);
    setIsInvitationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="invitation-page">
        <AnimatePresence>
          {!isInvitationOpen && <InvitationCover onOpen={handleOpenInvitation} />}
        </AnimatePresence>

        <AmbientEffects />

        <main>
          <WeddingHero key={isInvitationOpen ? 'hero-open' : 'hero-closed'} />
          <HandJoiningAnimation />
          <WeddingCouple />
          <WeddingCountdown />
          <WeddingVenue />
        </main>

        <WeddingFooter />

        <MusicPlayer ref={musicPlayerRef} isInvitationOpen={isInvitationOpen} />
        {isInvitationOpen && <ShareInvitation />}
      </div>
    </MotionConfig>
  );
}
