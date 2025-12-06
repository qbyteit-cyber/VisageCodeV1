
import React, { useState, useEffect } from 'react';
import { FaceIcon, PrivacyIcon, BookOpenIcon, BookmarkIcon } from './icons';
import AboutModal from './AboutModal';
import type { Language, LegalRoute } from '../types';
import { t } from '../lib/translations';
import logoUrl from '../assets/visagecode-logo.webp';

interface WelcomeScreenProps {
  onStartScan: () => void;
  onViewHistory: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (path: LegalRoute, event?: React.MouseEvent) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartScan, onViewHistory, language, onLanguageChange, onNavigate }) => {
  const [isAboutVisible, setIsAboutVisible] = useState(false);
  const [hasSavedReadings, setHasSavedReadings] = useState(false);

  useEffect(() => {
    try {
      const savedReadings = localStorage.getItem('alferasaHistory');
      if (savedReadings) {
        const parsedReadings = JSON.parse(savedReadings);
        if (Array.isArray(parsedReadings) && parsedReadings.length > 0) {
          setHasSavedReadings(true);
        }
      }
    } catch (e) {
      console.error("Failed to check for saved readings", e);
    }
  }, []);
  
  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'ro', name: 'Romanian' },
    { code: 'de', name: 'German' },
    { code: 'hi', name: 'Hindi' },
  ];

  const featureChips = [
    t('welcomeFeatureInstant', language),
    t('welcomeFeaturePrivacy', language),
    t('welcomeFeatureStory', language),
  ];

  return (
    <>
      <style>{`
        @keyframes textShine {
          0% { background-position: -200% center; }
          50% { background-position: 200% center; }
          100% { background-position: 200% center; }
        }
        .decode-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.15rem;
          border-radius: 999px;
          border: 1px solid rgba(217, 178, 95, 0.65);
          background: rgba(217, 178, 95, 0.12);
          color: var(--color-text);
          font-weight: 600;
          letter-spacing: 0.02em;
          box-shadow: 0 10px 28px rgba(0,0,0,0.35), 0 0 12px rgba(217, 178, 95, 0.3);
        }
        .decode-pill__text {
          background: linear-gradient(90deg, #b78a3c, #f3db9c, #b78a3c);
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 3s ease-in-out infinite;
        }
      `}</style>
      <div className="screen-center" style={{ position: 'relative', padding: '1rem', justifyContent: 'flex-start', paddingTop: 'calc(5vh + 24px)', overflow: 'hidden' }}>
        <div style={{ position: 'relative', width: '100%', zIndex: 1 }}>
          <div data-tour-id="language-selector" style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', width: '100%', flexWrap: 'wrap' }}>
            {languages.map(lang => (
              <button
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                className={language === lang.code ? 'btn-lang-active' : 'btn-lang'}
              >
                {lang.name}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', width: '100%', maxWidth: '1100px', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', alignItems: 'stretch' }}>
            <div style={{ textAlign: 'left', padding: '0 0.5rem' }}>
              <div style={{ marginBottom: '26px', display: 'inline-block' }}>
                <button className="decode-pill" type="button">
                  <PrivacyIcon style={{ width: '1.1rem', height: '1.1rem', color: 'var(--accent-primary)' }} />
                  <span className="decode-pill__text">DECODE YOUR ESSENCE</span>
                </button>
              </div>
              <h1 style={{
                color: 'var(--color-text)',
                marginBottom: '1.25rem',
                letterSpacing: '0.02em',
                lineHeight: 1.15,
                fontWeight: 600
              }}>
                {t('welcomeTitle', language)}
              </h1>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '1.15rem', maxWidth: '560px', marginBottom: '1.75rem', lineHeight: 1.55 }}>
                {t('welcomeSubtitle', language)}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.65rem', rowGap: '20px', marginBottom: '32px' }}>
                {featureChips.map(label => (
                  <span key={label} style={{ padding: '0.6rem 0.9rem', borderRadius: '999px', border: '1px solid rgba(217, 178, 95, 0.35)', background: 'rgba(8, 12, 24, 0.7)', color: 'var(--color-text-dim)', fontSize: '0.9rem', letterSpacing: '0.02em' }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>

              <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden', padding: '1.75rem', borderRadius: '1.5rem', boxShadow: '0 16px 50px rgba(0,0,0,0.65)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 25% 25%, rgba(35, 45, 70, 0.35), transparent 45%), radial-gradient(circle at 80% 10%, rgba(22, 28, 46, 0.4), transparent 38%)', pointerEvents: 'none', zIndex: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(12, 16, 28, 0.6), transparent 55%)', pointerEvents: 'none', zIndex: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '7.2rem', height: '7.2rem', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at 30% 30%, rgba(24, 30, 48, 0.7), rgba(5, 7, 16, 0.9))', border: '1px solid rgba(120, 150, 200, 0.5)', boxShadow: '0 0 18px rgba(20, 32, 56, 0.65)' }}>
                  <img
                    src={logoUrl}
                    alt="VisageCode"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '110%',
                      height: '110%',
                      objectFit: 'cover',
                      objectPosition: '50% 30%', // bias crop upward to center the head inside the circle
                      filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.2))',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', width: '100%' }}>
                  <button
                    data-tour-id="begin-reading-btn"
                    onClick={onStartScan}
                    className="btn btn-primary pearl-btn"
                    style={{ width: '100%', padding: '1rem 2rem', height: '46px', background: 'linear-gradient(135deg, #f2d58a, #e2b864)', color: '#0b0f1d' }}
                  >
                    {t('beginReading', language)}
                  </button>
                  {hasSavedReadings && (
                    <button
                      onClick={onViewHistory}
                      className="btn btn-secondary"
                      style={{ width: '100%', height: '46px', color: 'var(--accent-primary)' }}
                    >
                      <BookmarkIcon style={{width: '1.25rem', height: '1.25rem'}} />
                      {t('savedReadings', language)}
                    </button>
                  )}
                  <button
                    data-tour-id="learn-more-btn"
                    onClick={() => setIsAboutVisible(true)}
                    className="btn btn-secondary"
                    style={{ width: '100%', height: '46px', color: 'var(--accent-primary)' }}
                  >
                    <BookOpenIcon style={{width: '1.25rem', height: '1.25rem'}} />
                    {t('learnAbout', language)}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-dimmer)', fontSize: '0.875rem', flexWrap: 'wrap', justifyContent: 'center'}}>
              <PrivacyIcon style={{ width: '1.25rem', height: '1.25rem', color: 'var(--accent-primary)', opacity: 0.7 }} />
              <p style={{ fontSize: '0.875rem', margin: 0, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem' }}>
                <span>{t('privacyFirst', language)}</span>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/privacy" onClick={(event) => onNavigate('/privacy', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('privacyLinkPrivacy', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/terms" onClick={(event) => onNavigate('/terms', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('privacyLinkTerms', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/cookies" onClick={(event) => onNavigate('/cookies', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('privacyLinkCookies', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/trust-center" onClick={(event) => onNavigate('/trust-center', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('privacyLinkTrust', language)}</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {isAboutVisible && <AboutModal onClose={() => setIsAboutVisible(false)} />}
    </>
  );
};

export default WelcomeScreen;
