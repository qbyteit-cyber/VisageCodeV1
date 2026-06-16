import React from 'react';
import { BookOpenIcon, PrivacyIcon } from './icons';
import { t } from '../lib/translations';
import { useDialogA11y } from '../hooks/useDialogA11y';
import type { Language } from '../types';

interface AboutModalProps {
  onClose: () => void;
  language: Language;
}

const AboutModal: React.FC<AboutModalProps> = ({ onClose, language }) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
  return (
    <>
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(10, 5, 20, 0.8);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content {
          background: rgba(25, 18, 51, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1.25rem;
          padding: 2rem;
          width: 100%;
          max-width: 42rem;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .modal-content :focus-visible { outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px; }
        .modal-content:focus { outline: none; } /* the container is only a programmatic focus target */

        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .modal-content { animation: none; }
        }

        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid var(--color-border);
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-section { 
            margin-bottom: 2rem; 
            color: var(--color-text-dim);
            line-height: 1.7;
        }
        .modal-section h3 { 
            color: var(--accent-primary); 
            margin-bottom: 1rem; 
            font-size: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        .modal-section p { margin-bottom: 1rem; }
        .modal-section ul { padding-left: 1.5rem; margin-top: 1rem; }
        .modal-section li { margin-bottom: 0.5rem; }

        .ethics-block { 
            font-size: 0.875rem; 
            color: var(--color-text-dimmer); 
            line-height: 1.6; 
            border-top: 1px solid var(--color-border); 
            padding-top: 1.5rem; 
            margin-bottom: 0;
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2 id="about-title" style={{margin: 0}}>{t('aboutTitle', language)}</h2>
            <button type="button" onClick={onClose} aria-label={t('ariaClose', language)} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <div className="modal-section">
                <h3>{t('aboutWhatTitle', language)}</h3>
                <p>{t('aboutWhatP1', language)}</p>
                <p>{t('aboutWhatP2', language)}</p>
            </div>

            <div className="modal-section">
                <h3>{t('aboutHowTitle', language)}</h3>
                <p>{t('aboutHowP1', language)}</p>
                 <ul>
                    <li><strong>{t('aboutHowLandmarkLabel', language)}</strong> {t('aboutHowLandmarkBody', language)}</li>
                    <li><strong>{t('aboutHowProportionalLabel', language)}</strong> {t('aboutHowProportionalBody', language)}</li>
                    <li><strong>{t('aboutHowInterpretationLabel', language)}</strong> {t('aboutHowInterpretationBody', language)}</li>
                </ul>
            </div>

            <div className="modal-section ethics-block">
                <h3 style={{ color: 'var(--color-text-dim)'}}>
                    <PrivacyIcon className="icon" />
                    {t('aboutDisclaimerTitle', language)}
                </h3>
                <p>{t('aboutDisclaimerBody', language)}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutModal;
