

import React, { useState } from 'react';
import type { Language, HarshTruthReport, MonthGuideReport, MonthGuideProgress } from '../types';
import { t } from '../lib/translations';
import { ConsiderIcon, ShareIcon, DownloadIcon } from './icons';

declare const jspdf: any;

interface HarshTruthModalProps {
  reading: HarshTruthReport;
  monthGuide: MonthGuideReport | null;
  onRevealMonthGuide: () => void;
  isMonthGuideLoading: boolean;
  monthGuideError: string;
  monthGuideProgress: MonthGuideProgress | null;
  onCompleteMonthGuideDay: (day: number) => void;
  onClose: () => void;
  language: Language;
}

type DayState = 'completed' | 'active' | 'waiting' | 'locked';

const HarshTruthModal: React.FC<HarshTruthModalProps> = ({ reading, monthGuide, onRevealMonthGuide, isMonthGuideLoading, monthGuideError, monthGuideProgress, onCompleteMonthGuideDay, onClose, language }) => {
  const [isExporting, setIsExporting] = useState(false);

  const completedDays = monthGuideProgress?.completedDays ?? [];
  const lastCompletedDay = completedDays.length ? Math.max(...completedDays) : 0;
  const totalDays = monthGuide ? monthGuide.weeks.reduce((n, w) => n + w.tasks.length, 0) : 0;
  const todayStr = new Date().toLocaleDateString('en-CA');
  const lastDateStr = monthGuideProgress?.lastCompletedAt
    ? new Date(monthGuideProgress.lastCompletedAt).toLocaleDateString('en-CA')
    : null;
  const nextDay = lastCompletedDay + 1;
  // The next day's task is available only once a new calendar day has begun.
  const nextDayUnlocked = lastCompletedDay === 0 || lastDateStr === null || todayStr > lastDateStr;
  const allComplete = totalDays > 0 && lastCompletedDay >= totalDays;

  const getDayState = (day: number): DayState => {
    if (day <= lastCompletedDay) return 'completed';
    if (day === nextDay) return nextDayUnlocked ? 'active' : 'waiting';
    return 'locked';
  };

  const handleShare = async () => {
      const shareText = `
${t('harshTruthModalTitle', language)}: ${reading.core_truth}

${t('harshTruthManifestation', language)}:
${reading.manifestation}

${t('harshTruthAdvice', language)}:
${reading.actionable_advice}
      `.trim();

      if (navigator.share) {
          try {
              await navigator.share({
                  title: `Al-Ferasa AI: ${t('harshTruthModalTitle', language)}`,
                  text: shareText,
              });
          } catch (error) {
              console.error('Error sharing', error);
          }
      } else {
          alert('Share feature is not supported in this browser.');
      }
  };

  const handleExport = () => {
      if (isExporting) return;
      setIsExporting(true);
      try {
          const { jsPDF } = jspdf;
          const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
          
          const pageWidth = pdf.internal.pageSize.getWidth();
          const MARGIN = 40;
          const MAX_WIDTH = pageWidth - MARGIN * 2;
          let y = MARGIN;

          pdf.setFont("Helvetica", "bold");
          pdf.setFontSize(22);
          pdf.text(t('harshTruthModalTitle', language), pageWidth / 2, y, { align: 'center' });
          y += 50;
          
          // FIX: Correctly infer the type of translation keys from the `t` function signature.
          const addSection = (titleKey: Parameters<typeof t>[0], text: string) => {
            if (y > pdf.internal.pageSize.getHeight() - 80) {
              pdf.addPage();
              y = MARGIN;
            }
            pdf.setFont("Helvetica", "bold");
            pdf.setFontSize(12);
            pdf.text(t(titleKey, language), MARGIN, y);
            y += 20;

            pdf.setFont("Helvetica", "normal");
            pdf.setFontSize(10);
            const lines = pdf.splitTextToSize(text, MAX_WIDTH);
            pdf.text(lines, MARGIN, y);
            y += lines.length * 12 + 25;
          };

          addSection('harshTruthCore', reading.core_truth);
          addSection('harshTruthObservation', reading.observation);
          addSection('harshTruthManifestation', reading.manifestation);
          addSection('harshTruthAdvice', reading.actionable_advice);

          pdf.setFont("Helvetica", "italic");
          pdf.setFontSize(9);
          const disclaimerLines = pdf.splitTextToSize(t('harshTruthModalDisclaimer', language), MAX_WIDTH);
          pdf.text(disclaimerLines, MARGIN, y);

          pdf.save(`al-ferasa-harsh-truth-${new Date().toISOString().split('T')[0]}.pdf`);
      } catch (err) {
          console.error("PDF export failed:", err);
      } finally {
          setIsExporting(false);
      }
  };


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
        .modal-content-harsh {
          background: radial-gradient(ellipse at top, #3a1d2f 0%, var(--color-bg) 70%);
          border: 1px solid rgba(248, 113, 113, 0.2);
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
        
        .modal-header-harsh {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(248, 113, 113, 0.2);
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-header-harsh h2 {
            color: #f87171; /* A reddish color for "harsh" theme */
            text-shadow: 0 0 10px rgba(248, 113, 113, 0.5);
            margin: 0;
        }
        
        .reading-section {
            margin-bottom: 2rem;
        }
        .reading-section h3 {
            color: #f87171;
            margin: 0 0 0.75rem 0;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border-bottom: 1px solid rgba(248, 113, 113, 0.2);
            padding-bottom: 0.5rem;
        }
        .reading-section p {
            color: var(--color-text-dim);
            font-size: 1.05rem;
            line-height: 1.8;
            margin: 0;
        }
        .core-truth-text {
            font-size: 1.2rem !important;
            font-weight: 500;
            color: var(--color-text) !important;
        }
        .advice-text {
            background: rgba(248, 113, 113, 0.1);
            border-left: 3px solid #f87171;
            padding: 1rem;
            border-radius: 0 0.5rem 0.5rem 0;
        }

        .disclaimer-block {
            font-size: 0.875rem; 
            color: var(--color-text-dimmer); 
            line-height: 1.6; 
            border-top: 1px solid rgba(248, 113, 113, 0.2); 
            padding-top: 1.5rem; 
            margin-top: 1.5rem;
            display: flex;
            align-items: flex-start;
        }
        .disclaimer-block .icon {
            width: 1.5rem;
            height: 1.5rem;
            flex-shrink: 0;
            margin-right: 0.75rem;
            color: var(--color-text-dimmer);
        }

        /* 1-Month Guide */
        .month-guide-trigger {
            margin-top: 1.25rem;
            width: 100%;
            padding: 0.85rem 1.25rem;
            border-radius: 999px;
            border: none;
            cursor: pointer;
            font-weight: 700;
            font-size: 0.95rem;
            letter-spacing: 0.02em;
            color: #0b0f1d;
            background: linear-gradient(135deg, var(--gold), #f2e3bd);
            box-shadow: 0 12px 30px rgba(217, 178, 95, 0.35);
            transition: transform 140ms ease, box-shadow 180ms ease, filter 140ms ease;
        }
        .month-guide-trigger:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: 0 18px 42px rgba(217, 178, 95, 0.4);
            filter: brightness(1.02);
        }
        .month-guide-trigger:disabled {
            cursor: progress;
            opacity: 0.75;
        }
        .month-guide-error {
            color: #f87171;
            font-size: 0.9rem;
            text-align: center;
            margin: 0.75rem 0 0 0;
        }
        .month-guide .month-guide-title {
            color: var(--accent-primary);
            border-bottom: 1px solid rgba(217, 178, 95, 0.3);
        }
        .month-guide-goal {
            color: var(--color-text) !important;
            font-size: 1.1rem !important;
            font-weight: 600;
            margin: 0 0 0.5rem 0 !important;
        }
        .month-guide-approach {
            color: var(--color-text-dim) !important;
            font-style: italic;
            font-size: 0.95rem !important;
            margin: 0 0 1.25rem 0 !important;
        }
        .month-guide-week {
            background: rgba(217, 178, 95, 0.06);
            border: 1px solid rgba(217, 178, 95, 0.25);
            border-radius: 0.85rem;
            padding: 1rem 1.1rem;
            margin-bottom: 1rem;
        }
        .month-guide-week-header {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            margin-bottom: 0.75rem;
            flex-wrap: wrap;
        }
        .month-guide-week-badge {
            background: linear-gradient(135deg, var(--gold), #f2e3bd);
            color: #0b0f1d;
            font-weight: 700;
            font-size: 0.78rem;
            letter-spacing: 0.03em;
            text-transform: uppercase;
            padding: 0.25rem 0.7rem;
            border-radius: 999px;
            white-space: nowrap;
        }
        .month-guide-week-focus {
            color: var(--accent-primary);
            font-weight: 600;
            font-size: 0.98rem;
        }
        .month-guide-tasks {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
        }
        .month-guide-task {
            background: rgba(8, 12, 24, 0.55);
            border-radius: 0.6rem;
            padding: 0.8rem 0.9rem;
        }
        .month-guide-task-title {
            display: block;
            color: var(--color-text);
            font-size: 1rem;
            margin-bottom: 0.4rem;
        }
        .month-guide-task p {
            color: var(--color-text-dim) !important;
            font-size: 0.95rem !important;
            line-height: 1.6 !important;
            margin: 0 0 0.35rem 0 !important;
        }
        .month-guide-task p:last-child {
            margin-bottom: 0 !important;
        }
        .mg-label {
            font-weight: 700;
            color: var(--accent-primary);
        }
        .mg-label.mg-reward {
            color: #7fd18c;
        }
        .month-guide-task .mg-why {
            color: var(--color-text-dimmer) !important;
            font-style: italic;
        }
        .month-guide-encouragement {
            color: var(--color-text) !important;
            font-size: 1.05rem !important;
            font-weight: 500;
            text-align: center;
            margin: 1.5rem 0 0.75rem 0 !important;
        }
        .month-guide-safety {
            color: var(--color-text-dimmer) !important;
            font-size: 0.85rem !important;
            line-height: 1.6 !important;
            margin: 0 !important;
        }
        .mg-day-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
        }
        .mg-day-label {
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--accent-primary);
        }
        .mg-badge {
            font-size: 0.7rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            padding: 0.15rem 0.55rem;
            border-radius: 999px;
        }
        .mg-badge-done {
            background: rgba(127, 209, 140, 0.15);
            color: #7fd18c;
            border: 1px solid rgba(127, 209, 140, 0.4);
        }
        .mg-badge-locked {
            background: rgba(255, 255, 255, 0.04);
            color: var(--color-text-dimmer);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .month-guide-task.mg-state-completed {
            opacity: 0.65;
        }
        .month-guide-task.mg-state-completed .month-guide-task-title {
            margin-top: 0.35rem;
        }
        .month-guide-task.mg-state-locked,
        .month-guide-task.mg-state-waiting {
            opacity: 0.85;
        }
        .month-guide-task.mg-state-active {
            border: 1px solid rgba(217, 178, 95, 0.45);
            box-shadow: 0 0 0 1px rgba(217, 178, 95, 0.15), 0 8px 24px rgba(0, 0, 0, 0.35);
        }
        .month-guide-task.mg-state-active .month-guide-task-title {
            margin-top: 0.5rem;
        }
        .mg-waiting {
            color: var(--accent-primary) !important;
            font-style: italic;
            font-size: 0.92rem !important;
            margin: 0.5rem 0 0 0 !important;
        }
        .mg-done-btn {
            margin-top: 0.85rem;
            padding: 0.55rem 1.1rem;
            border-radius: 999px;
            border: none;
            cursor: pointer;
            font-weight: 700;
            font-size: 0.88rem;
            color: #0b0f1d;
            background: linear-gradient(135deg, var(--gold), #f2e3bd);
            box-shadow: 0 8px 20px rgba(217, 178, 95, 0.3);
            transition: transform 140ms ease, box-shadow 180ms ease, filter 140ms ease;
        }
        .mg-done-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 12px 28px rgba(217, 178, 95, 0.4);
            filter: brightness(1.02);
        }
        .month-guide-allcomplete {
            color: #7fd18c !important;
            font-size: 1.1rem !important;
            font-weight: 700;
            text-align: center;
            margin: 1.5rem 0 0.5rem 0 !important;
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-harsh" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-harsh">
            <h2>{t('harshTruthModalTitle', language)}</h2>
             <div>
                <button onClick={handleShare} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                    <ShareIcon style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button onClick={handleExport} disabled={isExporting} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                    <DownloadIcon style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button onClick={onClose} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
            </div>
          </div>

          <div className="modal-body">
            <div className="reading-section">
                <h3>{t('harshTruthCore', language)}</h3>
                <p className="core-truth-text">{reading.core_truth}</p>
            </div>
            <div className="reading-section">
                <h3>{t('harshTruthObservation', language)}</h3>
                <p>{reading.observation}</p>
            </div>
            <div className="reading-section">
                <h3>{t('harshTruthManifestation', language)}</h3>
                <p>{reading.manifestation}</p>
            </div>
            <div className="reading-section">
                <h3>{t('harshTruthAdvice', language)}</h3>
                <p className="advice-text">{reading.actionable_advice}</p>
                {!monthGuide && (
                  <button
                    onClick={onRevealMonthGuide}
                    disabled={isMonthGuideLoading}
                    className="month-guide-trigger"
                  >
                    {isMonthGuideLoading ? t('harshTruthMonthGuideLoading', language) : t('harshTruthMonthGuideButton', language)}
                  </button>
                )}
                {monthGuideError && <p className="month-guide-error">{monthGuideError}</p>}
            </div>

            {monthGuide && (
              <div className="reading-section month-guide animate-fade-in-scale">
                <h3 className="month-guide-title">{t('harshTruthMonthGuideTitle', language)}</h3>
                <p className="month-guide-goal">{monthGuide.goal}</p>
                <p className="month-guide-approach">{monthGuide.approach}</p>
                {monthGuide.weeks.map((wk) => (
                  <div key={wk.week} className="month-guide-week">
                    <div className="month-guide-week-header">
                      <span className="month-guide-week-badge">{t('monthGuideWeekLabel', language)} {wk.week}</span>
                      <span className="month-guide-week-focus">{wk.focus}</span>
                    </div>
                    <ul className="month-guide-tasks">
                      {wk.tasks.map((task) => {
                        const state = getDayState(task.day);
                        return (
                          <li key={task.day} className={`month-guide-task mg-state-${state}`}>
                            <div className="mg-day-row">
                              <span className="mg-day-label">
                                {state === 'completed' ? '✓ ' : state === 'locked' ? '🔒 ' : state === 'waiting' ? '⏳ ' : ''}
                                {t('monthGuideDayLabel', language)} {task.day}
                              </span>
                              {state === 'completed' && <span className="mg-badge mg-badge-done">{t('monthGuideCompleted', language)}</span>}
                              {state === 'locked' && <span className="mg-badge mg-badge-locked">{t('monthGuideLocked', language)}</span>}
                            </div>
                            {(state === 'active' || state === 'completed') && (
                              <strong className="month-guide-task-title">{task.title}</strong>
                            )}
                            {state === 'active' && (
                              <>
                                <p><span className="mg-label">{t('monthGuideActionLabel', language)}:</span> {task.action}</p>
                                <p><span className="mg-label mg-reward">{t('monthGuideRewardLabel', language)}:</span> {task.reward}</p>
                                <p className="mg-why"><span className="mg-label">{t('monthGuideWhyLabel', language)}:</span> {task.why}</p>
                                <button className="mg-done-btn" onClick={() => onCompleteMonthGuideDay(task.day)}>
                                  {t('monthGuideMarkDone', language)}
                                </button>
                              </>
                            )}
                            {state === 'waiting' && (
                              <p className="mg-waiting">{t('monthGuideUnlocksTomorrow', language)}</p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
                {allComplete && <p className="month-guide-allcomplete">{t('monthGuideAllComplete', language)}</p>}
                <p className="month-guide-encouragement">{monthGuide.encouragement}</p>
                <p className="month-guide-safety">{monthGuide.safety_note}</p>
              </div>
            )}
            <div className="disclaimer-block">
                <ConsiderIcon className="icon" />
                <p style={{ margin: 0 }}>
                    {t('harshTruthModalDisclaimer', language)}
                </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HarshTruthModal;