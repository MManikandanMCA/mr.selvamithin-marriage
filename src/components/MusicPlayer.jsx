import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import './MusicPlayer.css';

const MusicPlayer = forwardRef(function MusicPlayer({ isInvitationOpen = true }, ref) {
  const playerRef = useRef(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const autoplayCheckTimerRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const startPlaybackWithCheck = useCallback((player) => {
    try {
      player.unMute();
      player.setVolume(70);
      player.playVideo();

      if (autoplayCheckTimerRef.current) {
        clearTimeout(autoplayCheckTimerRef.current);
      }

      autoplayCheckTimerRef.current = window.setTimeout(() => {
        try {
          const state = player.getPlayerState();
          // YT.PlayerState.PLAYING === 1, BUFFERING === 3
          if (state !== 1 && state !== 3) {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          }
        } catch {
          setAutoplayBlocked(true);
        }
      }, 1500);
    } catch {
      setAutoplayBlocked(true);
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      playFromGesture() {
        pendingPlayRef.current = true;
        setAutoplayBlocked(false);
        if (playerRef.current && isReadyRef.current) {
          pendingPlayRef.current = false;
          startPlaybackWithCheck(playerRef.current);
        }
      },
    }),
    [startPlaybackWithCheck]
  );

  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || !window.YT || !window.YT.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player('yt-wedding-music-player', {
        height: '1',
        width: '1',
        videoId: WEDDING_DETAILS.music.youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          playsinline: 1,
          playlist: WEDDING_DETAILS.music.youtubeId,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            isReadyRef.current = true;
            setIsReady(true);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              startPlaybackWithCheck(event.target);
            }
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (event.data === 1) {
              if (autoplayCheckTimerRef.current) {
                clearTimeout(autoplayCheckTimerRef.current);
              }
              setIsPlaying(true);
              setAutoplayBlocked(false);
            } else if (event.data === 2) {
              setIsPlaying(false);
            } else if (event.data === 0) {
              event.target.playVideo();
            }
          },
          onError: () => {
            if (!isMounted) return;
            setAutoplayBlocked(true);
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.body.appendChild(tag);
      }

      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        initPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (autoplayCheckTimerRef.current) {
        clearTimeout(autoplayCheckTimerRef.current);
      }
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [startPlaybackWithCheck]);

  const handleTapToPlay = () => {
    const player = playerRef.current;
    if (!player) return;
    try {
      player.unMute();
      player.setVolume(70);
      player.playVideo();
      setIsMuted(false);
      setAutoplayBlocked(false);
      setIsPlaying(true);
    } catch {
      setAutoplayBlocked(false);
    }
  };

  const togglePlayPause = () => {
    const player = playerRef.current;
    if (!player || !isReady) return;
    try {
      if (isPlaying) {
        player.pauseVideo();
        setIsPlaying(false);
      } else {
        if (isMuted) {
          player.unMute();
          setIsMuted(false);
        }
        player.playVideo();
        setAutoplayBlocked(false);
        setIsPlaying(true);
      }
    } catch {
      // Ignore transient player state error
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player || !isReady) return;
    try {
      if (isMuted) {
        player.unMute();
        setIsMuted(false);
      } else {
        player.mute();
        setIsMuted(true);
      }
    } catch {
      // Ignore transient player state error
    }
  };

  return (
    <>
      {/* Hidden YouTube Player Container */}
      <div className="yt-hidden-host" aria-hidden="true">
        <div id="yt-wedding-music-player" />
      </div>

      {/* Floating Wedding Music Dock */}
      {isInvitationOpen && (
        <motion.div
          className="music-dock"
          role="region"
          aria-label="Wedding background music controls"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <AnimatePresence>
            {autoplayBlocked && !isPlaying && (
              <motion.button
                type="button"
                className="music-tap-pill"
                onClick={handleTapToPlay}
                initial={{ opacity: 0, x: -16, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -12, scale: 0.92 }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Music size={16} />
                <span>Tap to Play Music</span>
              </motion.button>
            )}
          </AnimatePresence>

          <div className="music-controls-pill">
            <button
              type="button"
              className="music-icon-btn"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
              title={isPlaying ? 'Pause music' : 'Play music'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <div
              className={`music-waves ${isPlaying && !isMuted ? 'is-playing' : ''}`}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
              <span />
            </div>

            <button
              type="button"
              className="music-icon-btn music-icon-btn--subtle"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute wedding music' : 'Mute wedding music'}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
          </div>
        </motion.div>
      )}
    </>
  );
});

export default MusicPlayer;
