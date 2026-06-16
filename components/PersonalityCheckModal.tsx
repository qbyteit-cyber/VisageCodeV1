import React, { useState } from 'react';
import type { Language } from '../types';
import { t } from '../lib/translations';
import { ALL_ITEM_KEYS, SECTIONS } from '../lib/personalityCheck';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface PersonalityCheckModalProps {
  initialAnswers?: number[];
  onClose: () => void;
  onSubmit: (answers: number[]) => void;
  language: Language;
}

const SCALE = [1, 2, 3, 4, 5, 6, 7];

const PersonalityCheckModal: React.FC<PersonalityCheckModalProps> = ({
  initialAnswers,
  onClose,
  onSubmit,
  language,
}) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
  const [answers, setAnswers] = useState<(number | undefined)[]>(
    () => {
      // Pre-fill from previous answers when present, extending to the current
      // item count (older 10-answer checks get the new 12 left blank).
      const base: (number | undefined)[] = Array(ALL_ITEM_KEYS.length).fill(undefined);
      if (initialAnswers) {
        initialAnswers.slice(0, ALL_ITEM_KEYS.length).forEach((a, i) => { base[i] = a; });
      }
      return base;
    }
  );
  const [showIncomplete, setShowIncomplete] = useState(false);

  const setAnswer = (index: number, value: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    if (showIncomplete) setShowIncomplete(false);
  };

  const handleSubmit = () => {
    if (answers.some((a) => typeof a !== 'number')) {
      setShowIncomplete(true);
      return;
    }
    onSubmit(answers as number[]);
  };

  const answeredCount = answers.filter((a) => typeof a === 'number').length;
  const progressPct = Math.round((answeredCount / ALL_ITEM_KEYS.length) * 100);

  return (
    <>
      <style>{`
        .pc-overlay {
          position: fixed; inset: 0;
          background-color: rgba(10, 5, 20, 0.8);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
          z-index: 50;
          display: flex; align-items: center; justify-content: center;
          padding: 1rem;
          animation: pc-fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes pc-fade-in { from { opacity: 0; } to { opacity: 1; } }
        .pc-content {
          background: radial-gradient(ellipse at top, #1a1730 0%, var(--color-bg) 70%);
          border: 1px solid rgba(217, 178, 95, 0.35);
          border-radius: 1.25rem;
          width: 100%; max-width: 38rem;
          max-height: 90vh;
          display: flex; flex-direction: column;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.45);
          animation: pc-slide-in 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes pc-slide-in { from { opacity: 0; transform: translateY(-16px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .pc-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1.25rem 1.5rem 1rem;
          border-bottom: 1px solid rgba(217, 178, 95, 0.2);
        }
        .pc-header h2 { margin: 0; color: var(--accent-primary); }
        .pc-close {
          background: rgba(255, 255, 255, 0.08);
          border: none; border-radius: 999px; cursor: pointer;
          padding: 0.5rem; display: flex; align-items: center; justify-content: center;
        }
        .pc-progress-track {
          height: 3px;
          background: rgba(217, 178, 95, 0.12);
          overflow: hidden;
        }
        .pc-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--gold), #f2e3bd);
          transition: width 240ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pc-body {
          padding: 1.25rem 1.5rem;
          overflow-y: auto;
          flex: 1;
        }
        .pc-intro {
          color: var(--color-text-dim);
          margin: 0 0 0.6rem 0;
        }
        .pc-prompt {
          color: var(--color-text);
          font-weight: 600;
          margin: 0 0 1.1rem 0;
        }
        .pc-section-title {
          color: var(--accent-primary);
          font-family: var(--font-display, 'Cinzel', serif);
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin: 1.6rem 0 0.6rem 0;
          padding-bottom: 0.35rem;
          border-bottom: 1px solid rgba(217, 178, 95, 0.25);
        }
        .pc-section-title:first-of-type { margin-top: 0.4rem; }
        .pc-anchors {
          display: flex; justify-content: space-between;
          color: var(--color-text-dimmer);
          font-size: 0.78rem;
          margin: 0.5rem 0 0.25rem;
          gap: 0.5rem;
        }
        .pc-item {
          margin-bottom: 1.4rem;
        }
        .pc-item-text {
          color: var(--color-text);
          font-size: 1rem;
          line-height: 1.45;
          margin: 0 0 0.55rem 0;
        }
        .pc-likert {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.4rem;
        }
        .pc-likert-btn {
          height: 2.3rem;
          border-radius: 999px;
          border: 1px solid rgba(217, 178, 95, 0.3);
          background: rgba(8, 12, 24, 0.5);
          color: var(--color-text-dim);
          font-weight: 600;
          cursor: pointer;
          transition: transform 100ms ease, background 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
        }
        .pc-likert-btn:hover:not(:disabled) {
          border-color: rgba(217, 178, 95, 0.55);
          color: var(--color-text);
        }
        .pc-likert-btn.is-selected {
          background: linear-gradient(135deg, var(--gold), #f2e3bd);
          border-color: var(--gold);
          color: #0b0f1d;
          box-shadow: 0 6px 16px rgba(217, 178, 95, 0.4);
          transform: translateY(-1px);
        }
        .pc-footer {
          padding: 1rem 1.5rem 1.25rem;
          border-top: 1px solid rgba(217, 178, 95, 0.2);
          background: rgba(6, 10, 20, 0.55);
        }
        .pc-incomplete {
          color: #f87171;
          font-size: 0.88rem;
          margin: 0 0 0.6rem 0;
          text-align: center;
        }
        .pc-submit {
          width: 100%;
          padding: 0.85rem 1.25rem;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          font-size: 0.98rem;
          color: #0b0f1d;
          background: linear-gradient(135deg, var(--gold), #f2e3bd);
          box-shadow: 0 12px 30px rgba(217, 178, 95, 0.35);
          transition: transform 140ms ease, box-shadow 180ms ease, filter 140ms ease;
        }
        .pc-submit:hover { transform: translateY(-1px); box-shadow: 0 18px 42px rgba(217, 178, 95, 0.4); filter: brightness(1.02); }
        .pc-content :focus-visible { outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px; }
        .pc-content:focus { outline: none; }
        @media (prefers-reduced-motion: reduce) {
          .pc-overlay, .pc-content { animation: none; }
        }
      `}</style>
      <div className="pc-overlay" onClick={onClose}>
        <div
          className="pc-content"
          onClick={(e) => e.stopPropagation()}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="personality-check-title"
        >
          <div className="pc-header">
            <h2 id="personality-check-title">{t('personalityCheckModalTitle', language)}</h2>
            <button type="button" onClick={onClose} className="pc-close" aria-label={t('ariaClose', language)}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '1.25rem', height: '1.25rem' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="pc-progress-track" aria-hidden="true">
            <div className="pc-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="pc-body">
            <p className="pc-intro">{t('personalityCheckIntro', language)}</p>
            <p className="pc-prompt">{t('personalityCheckPrompt', language)}</p>
            <div className="pc-anchors">
              <span>1 · {t('personalityCheckDisagreeStrongly', language)}</span>
              <span>{t('personalityCheckAgreeStrongly', language)} · 7</span>
            </div>
            {ALL_ITEM_KEYS.map((key, idx) => {
              const section = SECTIONS.find((s) => s.startIndex === idx);
              return (
                <React.Fragment key={key}>
                  {section && (
                    <h3 className="pc-section-title">{t(section.titleKey, language)}</h3>
                  )}
                  <div className="pc-item">
                    <p className="pc-item-text">{idx + 1}. {t(key, language)}</p>
                    <div className="pc-likert" role="radiogroup" aria-label={`Item ${idx + 1}`}>
                      {SCALE.map((value) => {
                        const selected = answers[idx] === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            className={`pc-likert-btn${selected ? ' is-selected' : ''}`}
                            onClick={() => setAnswer(idx, value)}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
          <div className="pc-footer">
            {showIncomplete && <p className="pc-incomplete">{t('personalityCheckIncomplete', language)}</p>}
            <button className="pc-submit" onClick={handleSubmit}>
              {t('personalityCheckSubmit', language)}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PersonalityCheckModal;
