import React, { useEffect, useState } from 'react';
import type { Language } from '../types';
import { speech } from '../lib/speech';
import { t } from '../lib/translations';

interface SpeechPlayButtonProps {
  text: string;
  language: Language;
}

const SpeechPlayButton: React.FC<SpeechPlayButtonProps> = ({ text, language }) => {
  const [playing, setPlaying] = useState(false);
  const [fallback, setFallback] = useState(false);

  // Cancel speech on unmount so closing a modal mid-read stops audio.
  useEffect(() => {
    return () => { speech.stop(); };
  }, []);

  if (!speech.isSupported()) return null;

  const toggle = async () => {
    if (playing) {
      speech.stop();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    const { usedFallback } = await speech.speak(text, language, () => setPlaying(false));
    if (usedFallback) {
      setFallback(true);
      window.setTimeout(() => setFallback(false), 4000);
    }
  };

  return (
    <>
      <style>{`
        .spb-wrap {
          display: inline-flex; align-items: center; gap: 0.5rem;
          flex-wrap: wrap;
        }
        .spb-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          border: 1px solid rgba(217, 178, 95, 0.4);
          background: rgba(8, 12, 24, 0.5);
          color: var(--accent-primary);
          font-weight: 600;
          font-size: 0.82rem;
          letter-spacing: 0.02em;
          cursor: pointer;
          transition: background 140ms ease, color 140ms ease, border-color 140ms ease, transform 100ms ease;
        }
        .spb-btn:hover {
          background: rgba(217, 178, 95, 0.12);
          color: var(--color-text);
          border-color: rgba(217, 178, 95, 0.6);
        }
        .spb-btn.is-playing {
          background: linear-gradient(135deg, var(--gold), #f2e3bd);
          color: #0b0f1d;
          border-color: var(--gold);
          box-shadow: 0 4px 14px rgba(217, 178, 95, 0.35);
        }
        .spb-fallback {
          color: var(--color-text-dimmer);
          font-size: 0.78rem;
          font-style: italic;
        }
      `}</style>
      <span className="spb-wrap">
        <button
          type="button"
          className={`spb-btn${playing ? ' is-playing' : ''}`}
          onClick={toggle}
          aria-label={playing ? t('speechStop', language) : t('speechListen', language)}
        >
          {playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
          {playing ? t('speechStop', language) : t('speechListen', language)}
        </button>
        {fallback && <span className="spb-fallback">{t('speechFallbackEnglish', language)}</span>}
      </span>
    </>
  );
};

export default SpeechPlayButton;
