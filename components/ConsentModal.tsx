import React, { useState } from 'react';
import { PrivacyIcon } from './icons';
import { t } from '../lib/translations';
import type { Language, LegalRoute } from '../types';

interface ConsentModalProps {
  language: Language;
  /** Called once the user has ticked both boxes and confirmed. */
  onConsent: () => void;
  /** Called when the user cancels without consenting. */
  onCancel: () => void;
  onNavigate: (path: LegalRoute, event?: React.MouseEvent) => void;
}

/**
 * Mandatory pre-capture consent gate.
 *
 * Satisfies the two controls the app was missing before any biometric capture:
 *  - GDPR Art. 9 explicit, granular, opt-in consent (both checkboxes start UN-ticked).
 *  - AI Act Art. 50(3) transparency — tells the user, before processing, that this
 *    is an AI biometric face-analysis system and that the image goes to Google Gemini.
 */
const ConsentModal: React.FC<ConsentModalProps> = ({ language, onConsent, onCancel, onNavigate }) => {
  const [biometricChecked, setBiometricChecked] = useState(false);
  const [ageChecked, setAgeChecked] = useState(false);
  const canContinue = biometricChecked && ageChecked;

  return (
    <>
      <style>{`
        .consent-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(10, 5, 20, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 60;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .consent-card {
          background: rgba(25, 18, 51, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 1.25rem;
          padding: 2rem;
          width: 100%;
          max-width: 38rem;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.45);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          color: var(--color-text-dim);
          line-height: 1.65;
        }
        .consent-card h2 {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--accent-primary);
          margin: 0 0 1rem;
          font-size: 1.4rem;
        }
        .consent-intro { font-size: 0.95rem; margin-bottom: 1.5rem; }
        .consent-check {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          margin-bottom: 0.85rem;
          background: rgba(8, 12, 24, 0.6);
          border: 1px solid var(--color-border);
          border-radius: 0.75rem;
          cursor: pointer;
          font-size: 0.92rem;
          color: var(--color-text);
        }
        .consent-check input { margin-top: 0.2rem; width: 1.1rem; height: 1.1rem; flex-shrink: 0; accent-color: var(--accent-primary); cursor: pointer; }
        .consent-actions { display: flex; gap: 0.75rem; margin-top: 1.5rem; }
        .consent-actions .btn { flex: 1; }
        .btn[disabled] { opacity: 0.45; cursor: not-allowed; }
        .consent-footer { font-size: 0.8rem; color: var(--color-text-dimmer); margin: 1.25rem 0 0; }
        .consent-footer a { color: inherit; text-decoration: underline; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
      `}</style>
      {/* Backdrop click cancels — the user has NOT consented, so this is a safe default. */}
      <div className="consent-overlay" onClick={onCancel} role="dialog" aria-modal="true" aria-label={t('consentTitle', language)}>
        <div className="consent-card" onClick={(e) => e.stopPropagation()}>
          <h2>
            <PrivacyIcon style={{ width: '1.5rem', height: '1.5rem' }} />
            {t('consentTitle', language)}
          </h2>
          <p className="consent-intro">{t('consentIntro', language)}</p>

          <label className="consent-check">
            <input
              type="checkbox"
              checked={biometricChecked}
              onChange={(e) => setBiometricChecked(e.target.checked)}
            />
            <span>{t('consentBiometricLabel', language)}</span>
          </label>
          <label className="consent-check">
            <input
              type="checkbox"
              checked={ageChecked}
              onChange={(e) => setAgeChecked(e.target.checked)}
            />
            <span>{t('consentAgeLabel', language)}</span>
          </label>

          <div className="consent-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              {t('consentCancel', language)}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onConsent}
              disabled={!canContinue}
            >
              {t('consentContinue', language)}
            </button>
          </div>

          <p className="consent-footer">
            {t('consentFooterNote', language)}{' '}
            <a href="/privacy" onClick={(event) => onNavigate('/privacy', event)}>{t('footerPrivacy', language)}</a>
            {' · '}
            <a href="/terms" onClick={(event) => onNavigate('/terms', event)}>{t('footerTerms', language)}</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default ConsentModal;
