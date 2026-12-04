import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, Share2, X } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';
import './ShareInvitation.css';

export default function ShareInvitation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () => {
    if (typeof window !== 'undefined' && window.location) {
      return window.location.href;
    }
    return '';
  };

  const handlePrimaryShare = async () => {
    const shareUrl = getCurrentUrl();
    const isTouchOrMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches ||
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));

    if (isTouchOrMobile && typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Wedding Invitation — M. SelvaMithin Kumar & M. Nandhini',
          text: WEDDING_DETAILS.shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // If user cancelled native sheet, do nothing; otherwise fall back to share menu
        if (err && err.name === 'AbortError') return;
      }
    }

    setMenuOpen((prev) => !prev);
  };

  const handleNativeShareFromMenu = async () => {
    const shareUrl = getCurrentUrl();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Wedding Invitation — M. SelvaMithin Kumar & M. Nandhini',
          text: WEDDING_DETAILS.shareText,
          url: shareUrl,
        });
        setMenuOpen(false);
      } catch {
        // Ignore cancellation
      }
    }
  };

  const handleWhatsAppShare = () => {
    const shareUrl = getCurrentUrl();
    const message = encodeURIComponent(`${WEDDING_DETAILS.shareText}\n${shareUrl}`);
    window.open(`https://wa.me/?text=${message}`, '_blank', 'noopener,noreferrer');
    setMenuOpen(false);
  };

  const handleFacebookShare = () => {
    const shareUrl = encodeURIComponent(getCurrentUrl());
    const quote = encodeURIComponent(WEDDING_DETAILS.shareText);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${quote}`,
      '_blank',
      'noopener,noreferrer'
    );
    setMenuOpen(false);
  };

  const handleCopyLink = async () => {
    const shareUrl = getCurrentUrl();
    const fullText = `${WEDDING_DETAILS.shareText}\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const hasNativeShare = typeof navigator !== 'undefined' && Boolean(navigator.share);

  return (
    <div className="share-dock">
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="share-popover"
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="Share wedding invitation"
          >
            <div className="share-popover__header">
              <span>Share Invitation</span>
              <button
                type="button"
                className="share-popover__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close share options"
              >
                <X size={16} />
              </button>
            </div>

            <div className="share-popover__actions">
              {hasNativeShare && (
                <button
                  type="button"
                  className="share-option-btn"
                  onClick={handleNativeShareFromMenu}
                >
                  <Share2 size={17} />
                  <span>Device Share</span>
                </button>
              )}

              <button
                type="button"
                className="share-option-btn"
                onClick={handleWhatsAppShare}
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                className="share-option-btn"
                onClick={handleFacebookShare}
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
                </svg>
                <span>Facebook</span>
              </button>

              <button
                type="button"
                className="share-option-btn"
                onClick={handleCopyLink}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? 'Copied Invitation!' : 'Copy Link'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="share-fab"
        onClick={handlePrimaryShare}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Share wedding invitation"
        aria-expanded={menuOpen}
      >
        <Share2 size={19} />
        <span>Share</span>
      </motion.button>
    </div>
  );
}
