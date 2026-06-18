
import React, { useState, useEffect, useRef } from 'react';
import { AlFerasaHeadIcon, FaceIcon, PrivacyIcon, BookOpenIcon, BookmarkIcon, UploadIcon } from './icons';
import AboutModal from './AboutModal';
import type { Language, LegalRoute } from '../types';
import { t } from '../lib/translations';

interface WelcomeScreenProps {
  onStartScan: () => void;
  onUploadPhoto: (imageData: string) => void;
  onViewHistory: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (path: LegalRoute, event?: React.MouseEvent) => void;
  /** Show the "🎁 A friend invited you to a compatibility check" banner. */
  inviteActive?: boolean;
  /** Called when the user taps the ✕ on the invite banner. */
  onDismissInvite?: () => void;
}

// Largest dimension (px) we keep when normalizing an uploaded gallery photo —
// matches the rough size of a camera capture and keeps the base64 small enough
// for localStorage history and the Gemini request.
const MAX_UPLOAD_DIMENSION = 1024;

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartScan, onUploadPhoto, onViewHistory, language, onLanguageChange, onNavigate, inviteActive, onDismissInvite }) => {
  const [isAboutVisible, setIsAboutVisible] = useState(false);
  const [hasSavedReadings, setHasSavedReadings] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset so selecting the same file again still fires onChange.
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width >= height && width > MAX_UPLOAD_DIMENSION) {
          height = Math.round((height * MAX_UPLOAD_DIMENSION) / width);
          width = MAX_UPLOAD_DIMENSION;
        } else if (height > width && height > MAX_UPLOAD_DIMENSION) {
          width = Math.round((width * MAX_UPLOAD_DIMENSION) / height);
          height = MAX_UPLOAD_DIMENSION;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, width, height);
        onUploadPhoto(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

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

  return (
    <>
      <div className="screen-center" style={{ position: 'relative', padding: '1rem', justifyContent: 'flex-start', paddingTop: '5vh', overflow: 'hidden' }}>
        <div style={{ position: 'relative', width: '100%', zIndex: 1 }}>
          {inviteActive && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', margin: '0 auto 1.5rem', padding: '0.7rem 1rem', maxWidth: '40rem', background: 'rgba(217, 178, 95, 0.14)', border: '1px solid rgba(217, 178, 95, 0.35)', borderRadius: '0.85rem', color: 'var(--accent-primary)', fontSize: '0.92rem', fontWeight: 600, textAlign: 'center' }}>
              <span style={{ flex: 1 }}>{t('inviteReceivedBanner', language)}</span>
              {onDismissInvite && (
                <button
                  type="button"
                  onClick={onDismissInvite}
                  aria-label={t('ariaDismissInvite', language)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', padding: '0.25rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', flexShrink: 0 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '1rem', height: '1rem' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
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
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.8rem', borderRadius: '999px', border: '1px solid rgba(217, 178, 95, 0.35)', background: 'rgba(217, 178, 95, 0.08)', color: 'var(--accent-primary)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                <PrivacyIcon style={{ width: '1rem', height: '1rem', color: 'var(--accent-primary)' }} />
                <span className="shine-text">{t('welcomeBadge', language)}</span>
              </div>
              <h1 style={{
                color: 'var(--color-text)',
                marginBottom: '1rem',
                letterSpacing: '0.02em',
                lineHeight: 1.15,
                fontWeight: 600
              }}>
                {t('welcomeTitle', language)}
              </h1>
              <p style={{ color: 'var(--color-text-dim)', fontSize: '1.15rem', maxWidth: '560px', marginBottom: '1.75rem', lineHeight: 1.7 }}>
                {t('welcomeSubtitle', language)}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {[t('welcomeChipInstant', language), t('welcomeChipPrivacy', language), t('welcomeChipStory', language)].map(label => (
                  <span key={label} style={{ padding: '0.6rem 0.9rem', borderRadius: '999px', border: '1px solid rgba(217, 178, 95, 0.35)', background: 'rgba(8, 12, 24, 0.7)', color: 'var(--color-text-dim)', fontSize: '0.9rem', letterSpacing: '0.02em' }}>
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden', padding: '1.75rem', borderRadius: '1.5rem', boxShadow: '0 16px 50px rgba(0,0,0,0.55), 0 12px 32px rgba(217, 178, 95, 0.18)' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 25% 25%, rgba(217, 178, 95, 0.18), transparent 40%), radial-gradient(circle at 80% 10%, rgba(236, 215, 164, 0.12), transparent 35%)', pointerEvents: 'none', zIndex: 0 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(217, 178, 95, 0.12), transparent 50%)', pointerEvents: 'none', zIndex: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '6.5rem', height: '6.5rem', borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, rgba(236, 215, 164, 0.35), rgba(5, 7, 16, 0.6))', border: '1px solid rgba(217, 178, 95, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(217, 178, 95, 0.4)' }}>
                  <FaceIcon style={{
                    width: '4.5rem',
                    height: '4.5rem',
                    color: 'var(--accent-primary)',
                    filter: 'drop-shadow(0 0 15px rgba(217, 178, 95, 0.55))'
                  }} />
                </div>
                <p style={{ color: 'var(--color-text-dim)', margin: '0 0 0.5rem', textAlign: 'center', lineHeight: 1.5 }}>
                  {t('welcomeCardTagline', language)}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
                  <button
                    data-tour-id="begin-reading-btn"
                    onClick={onStartScan}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '1rem 2rem' }}
                  >
                    {t('beginReading', language)}
                  </button>
                  <button
                    data-tour-id="upload-photo-btn"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    <UploadIcon style={{ width: '1.25rem', height: '1.25rem' }} />
                    {t('uploadPhoto', language)}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    name="photo-upload"
                    accept="image/*"
                    onChange={handleFileSelected}
                    style={{ display: 'none' }}
                    aria-hidden="true"
                  />
                  {hasSavedReadings && (
                    <button
                      onClick={onViewHistory}
                      className="btn btn-secondary"
                      style={{ width: '100%' }}
                    >
                      <BookmarkIcon style={{width: '1.25rem', height: '1.25rem'}} />
                      {t('savedReadings', language)}
                    </button>
                  )}
                  <button
                    data-tour-id="learn-more-btn"
                    onClick={() => setIsAboutVisible(true)}
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    <BookOpenIcon style={{width: '1.25rem', height: '1.25rem'}} />
                    {t('learnAbout', language)}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-dimmer)', fontSize: '0.875rem', flexWrap: 'wrap', justifyContent: 'center'}}>
              <PrivacyIcon style={{ width: '1.25rem', height: '1.25rem', color: 'var(--accent-primary)', opacity: 0.7 }} />
              <p style={{ fontSize: '0.875rem', margin: 0, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem' }}>
                <span>{t('privacyFirst', language)}</span>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/privacy" onClick={(event) => onNavigate('/privacy', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('footerPrivacy', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/terms" onClick={(event) => onNavigate('/terms', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('footerTerms', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/cookies" onClick={(event) => onNavigate('/cookies', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('footerCookies', language)}</a>
                <span style={{ opacity: 0.8 }}>•</span>
                <a href="/trust-center" onClick={(event) => onNavigate('/trust-center', event)} style={{ color: 'inherit', textDecoration: 'underline' }}>{t('footerTrustCenter', language)}</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {isAboutVisible && <AboutModal onClose={() => setIsAboutVisible(false)} language={language} />}
    </>
  );
};

export default WelcomeScreen;
