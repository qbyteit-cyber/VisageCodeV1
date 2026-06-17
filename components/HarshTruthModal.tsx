

import React, { useState, useEffect } from 'react';
import type { Language, HarshTruthReport, MonthGuideReport, MonthGuideProgress } from '../types';
import { t } from '../lib/translations';
import { ConsiderIcon, ShareIcon, DownloadIcon } from './icons';
import SpeechPlayButton from './SpeechPlayButton';
import { useDialogA11y } from '../hooks/useDialogA11y';

declare const jspdf: any;

interface HarshTruthModalProps {
  reading: HarshTruthReport;
  monthGuide: MonthGuideReport | null;
  onRevealMonthGuide: () => void;
  isMonthGuideLoading: boolean;
  monthGuideError: string;
  monthGuideProgress: MonthGuideProgress | null;
  onCompleteMonthGuideDay: (day: number) => void;
  onSaveMonthGuideReflection: (day: number, mood: number, note?: string) => void;
  onClose: () => void;
  language: Language;
}

type DayState = 'completed' | 'active' | 'waiting' | 'locked';

// Short, varied praise lines shown on completing a day. Variety = variable
// reward, the strongest driver of the dopamine hit we want here.
const PRAISE: Record<Language, string[]> = {
  en: ["Nailed it!", "One step stronger.", "Look at you go!", "That's real momentum.", "Future you says thanks.", "Another star lit up."],
  ro: ["Excelent!", "Un pas mai puternic.", "Bravo ție!", "Ăsta e elanul!", "Viitorul tu îți mulțumește.", "Încă o stea aprinsă."],
  de: ["Stark gemacht!", "Einen Schritt stärker.", "Weiter so!", "Das ist echter Schwung.", "Dein zukünftiges Ich dankt dir.", "Noch ein Stern leuchtet."],
  hi: ["बहुत बढ़िया!", "एक कदम और मजबूत।", "वाह, शानदार!", "यही असली गति है।", "भविष्य का आप धन्यवाद देता है।", "एक और तारा जगमगाया।"],
};

const msToMidnight = (): number => {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime() - now.getTime();
};

const formatCountdown = (ms: number): string => {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${m}m`;
};

const HarshTruthModal: React.FC<HarshTruthModalProps> = ({ reading, monthGuide, onRevealMonthGuide, isMonthGuideLoading, monthGuideError, monthGuideProgress, onCompleteMonthGuideDay, onSaveMonthGuideReflection, onClose, language }) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
  const [isExporting, setIsExporting] = useState(false);
  const [celebration, setCelebration] = useState<string | null>(null);
  const [countdown, setCountdown] = useState('');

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

  const activeTask = monthGuide
    ? monthGuide.weeks.flatMap((w) => w.tasks).find((tk) => getDayState(tk.day) === 'active')
    : undefined;
  const isWaiting = !!monthGuide && !allComplete && !activeTask && lastCompletedDay > 0;
  const progressPct = totalDays ? Math.round((lastCompletedDay / totalDays) * 100) : 0;

  // Keep the "unlocks in" countdown ticking while the user waits for the next day.
  useEffect(() => {
    if (!isWaiting) {
      setCountdown('');
      return;
    }
    const update = () => setCountdown(formatCountdown(msToMidnight()));
    update();
    const id = window.setInterval(update, 60000);
    return () => window.clearInterval(id);
  }, [isWaiting]);

  const [reflectingDay, setReflectingDay] = useState<number | null>(null);
  const [reflectionMood, setReflectionMood] = useState<number | null>(null);
  const [reflectionNote, setReflectionNote] = useState('');

  const handleMarkDone = (day: number) => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([40, 30, 70]);
    }
    const pool = PRAISE[language] ?? PRAISE.en;
    setCelebration(pool[Math.floor(Math.random() * pool.length)]);
    onCompleteMonthGuideDay(day);
    // Open the reflection prompt unless this day already has one (e.g. somehow
    // re-marked). State clears it after save/skip.
    if (!monthGuideProgress?.reflections?.[day]) {
      setReflectingDay(day);
      setReflectionMood(null);
      setReflectionNote('');
    }
    window.setTimeout(() => setCelebration(null), 2200);
  };

  const handleSaveReflection = () => {
    if (reflectingDay === null || reflectionMood === null) return;
    onSaveMonthGuideReflection(reflectingDay, reflectionMood, reflectionNote);
    setReflectingDay(null);
    setReflectionMood(null);
    setReflectionNote('');
  };

  const handleSkipReflection = () => {
    setReflectingDay(null);
    setReflectionMood(null);
    setReflectionNote('');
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
          alert(t('shareError', language));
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
        .modal-content-harsh :focus-visible { outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px; }
        .modal-content-harsh:focus { outline: none; } /* the container is only a programmatic focus target */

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
            background: var(--chip-bg);
            border: 1px solid var(--border-subtle);
            padding: 1rem;
            border-radius: 0.5rem;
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
            color: var(--accent-positive);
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
            background: var(--accent-positive-bg);
            color: var(--accent-positive);
            border: 1px solid var(--accent-positive-border);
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
            color: var(--accent-positive) !important;
            font-size: 1.1rem !important;
            font-weight: 700;
            text-align: center;
            margin: 0 !important;
        }

        /* Stats: streak + progress */
        .mg-stats {
            display: flex;
            align-items: center;
            gap: 0.9rem;
            margin: 0 0 1.25rem 0;
            flex-wrap: wrap;
        }
        .mg-streak {
            display: flex;
            align-items: center;
            gap: 0.35rem;
            background: rgba(217, 178, 95, 0.1);
            border: 1px solid rgba(217, 178, 95, 0.35);
            border-radius: 999px;
            padding: 0.4rem 0.85rem;
            white-space: nowrap;
        }
        .mg-streak-flame { color: var(--gold); font-size: 1rem; }
        .mg-streak-num { color: var(--color-text); font-weight: 800; font-size: 1.05rem; }
        .mg-streak-label { color: var(--color-text-dim); font-size: 0.8rem; }
        .mg-progress { flex: 1; min-width: 160px; }
        .mg-progress-top {
            display: flex;
            justify-content: space-between;
            color: var(--color-text-dim);
            font-size: 0.8rem;
            font-weight: 600;
            margin-bottom: 0.35rem;
        }
        .mg-progress-track {
            height: 8px;
            border-radius: 999px;
            background: rgba(217, 178, 95, 0.12);
            overflow: hidden;
        }
        .mg-progress-fill {
            height: 100%;
            border-radius: inherit;
            background: linear-gradient(90deg, var(--gold), #f2e3bd);
            box-shadow: 0 0 10px rgba(217, 178, 95, 0.5);
            transition: width 600ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Today's task hero */
        .mg-hero {
            border-radius: 1rem;
            padding: 1.1rem 1.2rem;
            margin-bottom: 1.5rem;
        }
        .mg-hero-active {
            background: radial-gradient(circle at 20% 0%, rgba(217, 178, 95, 0.16), rgba(8, 12, 24, 0.8) 70%);
            border: 1px solid rgba(217, 178, 95, 0.5);
            box-shadow: 0 0 0 1px rgba(217, 178, 95, 0.12), 0 12px 32px rgba(0, 0, 0, 0.4);
        }
        .mg-hero-waiting, .mg-hero-complete {
            background: var(--accent-positive-bg);
            border: 1px solid var(--accent-positive-border);
            text-align: center;
        }
        .mg-hero-reflect {
            background: radial-gradient(circle at 20% 0%, var(--accent-positive-bg), rgba(8, 12, 24, 0.8) 70%);
            border: 1px solid var(--accent-positive-border);
            box-shadow: 0 0 0 1px var(--accent-positive-bg), 0 12px 28px rgba(0, 0, 0, 0.35);
        }
        .mg-mood-anchors {
            display: flex;
            justify-content: space-between;
            color: var(--color-text-dimmer);
            font-size: 0.78rem;
            margin: 0.5rem 0 0.3rem;
        }
        .mg-mood-row {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 0.4rem;
            margin-bottom: 0.85rem;
        }
        .mg-mood-btn {
            height: 2.4rem;
            border-radius: 999px;
            border: 1px solid rgba(217, 178, 95, 0.3);
            background: rgba(8, 12, 24, 0.5);
            color: var(--color-text-dim);
            font-weight: 700;
            cursor: pointer;
            transition: transform 100ms ease, background 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
        }
        .mg-mood-btn:hover {
            border-color: rgba(217, 178, 95, 0.55);
            color: var(--color-text);
        }
        .mg-mood-btn.is-selected {
            background: linear-gradient(135deg, var(--gold), #f2e3bd);
            border-color: var(--gold);
            color: #0b0f1d;
            box-shadow: 0 6px 16px rgba(217, 178, 95, 0.4);
            transform: translateY(-1px);
        }
        .mg-reflect-note {
            display: block;
            width: 100%;
            box-sizing: border-box;
            background: rgba(8, 12, 24, 0.6);
            border: 1px solid rgba(217, 178, 95, 0.25);
            border-radius: 0.6rem;
            color: var(--color-text);
            font-family: var(--font-body);
            font-size: 0.95rem;
            padding: 0.55rem 0.7rem;
            resize: vertical;
            margin-bottom: 0.85rem;
        }
        .mg-reflect-note:focus {
            outline: none;
            border-color: rgba(217, 178, 95, 0.6);
            box-shadow: 0 0 0 3px rgba(217, 178, 95, 0.12);
        }
        .mg-reflect-actions {
            display: flex;
            gap: 0.6rem;
            align-items: center;
            justify-content: flex-end;
        }
        .mg-reflect-skip {
            background: transparent;
            border: none;
            color: var(--color-text-dimmer);
            font-weight: 600;
            font-size: 0.88rem;
            cursor: pointer;
            padding: 0.55rem 0.9rem;
            border-radius: 999px;
        }
        .mg-reflect-skip:hover { color: var(--color-text-dim); }
        .mg-hero-reflect .mg-done-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            transform: none;
        }
        .mg-hero-eyebrow {
            display: block;
            color: var(--accent-primary);
            font-size: 0.75rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 0.4rem;
        }
        .mg-hero-title {
            display: block;
            color: var(--color-text);
            font-size: 1.2rem;
            margin-bottom: 0.6rem;
        }
        .mg-hero p {
            color: var(--color-text-dim) !important;
            font-size: 0.98rem !important;
            line-height: 1.6 !important;
            margin: 0 0 0.4rem 0 !important;
        }
        .mg-hero .mg-why {
            color: var(--color-text-dimmer) !important;
            font-style: italic;
        }
        .mg-countdown {
            color: var(--color-text-dim) !important;
            margin: 0.4rem 0 0 0 !important;
        }
        .mg-countdown strong { color: var(--accent-primary); }

        /* Constellation journey */
        .mg-constellation {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        .mg-constellation-row {
            display: flex;
            justify-content: space-between;
            gap: 0.4rem;
            position: relative;
        }
        .mg-constellation-row::before {
            content: "";
            position: absolute;
            left: 6%;
            right: 6%;
            top: 50%;
            height: 1px;
            background: rgba(217, 178, 95, 0.18);
            z-index: 0;
        }
        .mg-node {
            position: relative;
            z-index: 1;
            width: 2rem;
            height: 2rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.78rem;
            font-weight: 700;
            flex-shrink: 0;
        }
        .mg-node-locked {
            background: rgba(8, 12, 24, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: var(--color-text-dimmer);
        }
        .mg-node-waiting {
            background: rgba(8, 12, 24, 0.8);
            border: 1px dashed rgba(217, 178, 95, 0.5);
            color: var(--accent-primary);
        }
        .mg-node-completed {
            background: radial-gradient(circle at 30% 30%, #f2e3bd, var(--gold));
            border: 1px solid var(--gold);
            color: #0b0f1d;
            box-shadow: 0 0 10px rgba(217, 178, 95, 0.55);
        }
        .mg-node-active {
            background: rgba(217, 178, 95, 0.15);
            border: 2px solid var(--gold);
            color: var(--color-text);
            box-shadow: 0 0 0 0 rgba(217, 178, 95, 0.6);
            animation: mg-node-pulse 1.6s ease-out infinite;
        }
        @keyframes mg-node-pulse {
            0% { box-shadow: 0 0 0 0 rgba(217, 178, 95, 0.55); }
            70% { box-shadow: 0 0 0 8px rgba(217, 178, 95, 0); }
            100% { box-shadow: 0 0 0 0 rgba(217, 178, 95, 0); }
        }
        .mg-node-mood {
            position: absolute;
            bottom: -3px;
            right: -3px;
            width: 0.55rem;
            height: 0.55rem;
            border-radius: 50%;
            border: 1.5px solid rgba(5, 7, 16, 0.95);
            pointer-events: none;
        }
        .mg-node-mood-high { background: var(--mood-high); }
        .mg-node-mood-mid  { background: var(--mood-mid); }
        .mg-node-mood-low  { background: var(--mood-low); }
        .mg-constellation-focus {
            display: block;
            margin-top: 0.45rem;
            color: var(--color-text-dimmer);
            font-size: 0.8rem;
            text-align: center;
        }

        /* Completion celebration */
        .mg-celebrate {
            position: fixed;
            inset: 0;
            z-index: 60;
            pointer-events: none;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }
        .mg-celebrate-msg {
            color: var(--color-text);
            font-family: var(--font-display);
            font-size: 1.8rem;
            font-weight: 700;
            text-align: center;
            padding: 0.6rem 1.4rem;
            text-shadow: 0 0 18px rgba(217, 178, 95, 0.7);
            animation: mg-celebrate-pop 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes mg-celebrate-pop {
            0% { opacity: 0; transform: scale(0.7); }
            15% { opacity: 1; transform: scale(1.05); }
            30% { transform: scale(1); }
            80% { opacity: 1; }
            100% { opacity: 0; transform: scale(1); }
        }
        .mg-confetti { position: absolute; inset: 0; }
        .mg-confetti-piece {
            position: absolute;
            top: -12px;
            width: 9px;
            height: 14px;
            border-radius: 2px;
            opacity: 0;
            animation: mg-confetti-fall 1.7s cubic-bezier(0.3, 0.7, 0.4, 1) forwards;
        }
        @keyframes mg-confetti-fall {
            0% { opacity: 0; transform: translateY(0) rotate(0deg); }
            10% { opacity: 1; }
            100% { opacity: 0; transform: translateY(85vh) rotate(540deg); }
        }
        @media (prefers-reduced-motion: reduce) {
            .modal-overlay, .modal-content-harsh { animation: none; }
            .mg-node-active { animation: none; }
            .mg-confetti-piece { display: none; }
            .mg-celebrate-msg { animation-duration: 2.2s; }
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content-harsh"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="harsh-truth-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header-harsh">
            <h2 id="harsh-truth-title">{t('harshTruthModalTitle', language)}</h2>
             <div>
                <button type="button" onClick={handleShare} aria-label={t('ariaShare', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                    <ShareIcon aria-hidden="true" style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button type="button" onClick={handleExport} disabled={isExporting} aria-label={t('ariaDownloadPdf', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                    <DownloadIcon aria-hidden="true" style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button type="button" onClick={onClose} aria-label={t('ariaClose', language)} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
            </div>
          </div>

          <div className="modal-body">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <SpeechPlayButton
                text={`${reading.core_truth}. ${reading.observation}. ${reading.manifestation}. ${reading.actionable_advice}`}
                language={language}
              />
            </div>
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

                <div className="mg-stats">
                  <div className="mg-streak" title={`${t('monthGuideBest', language)}: ${monthGuideProgress?.bestStreak ?? 0}`}>
                    <span className="mg-streak-flame">✦</span>
                    <span className="mg-streak-num">{monthGuideProgress?.currentStreak ?? 0}</span>
                    <span className="mg-streak-label">{t('monthGuideStreak', language)}</span>
                  </div>
                  <div className="mg-progress">
                    <div className="mg-progress-top">
                      <span>{t('monthGuideDayLabel', language)} {lastCompletedDay} / {totalDays}</span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="mg-progress-track">
                      <div className="mg-progress-fill" style={{ width: `${progressPct}%` }} />
                    </div>
                  </div>
                </div>

                {reflectingDay !== null ? (
                  <div className="mg-hero mg-hero-reflect">
                    <span className="mg-hero-eyebrow">{t('monthGuideDayLabel', language)} {reflectingDay} · {t('monthGuideReflectionLabel', language)}</span>
                    <strong className="mg-hero-title">{t('monthGuideReflectionTitle', language)}</strong>
                    <div className="mg-mood-anchors">
                      <span>{t('monthGuideReflectionAnchorLow', language)}</span>
                      <span>{t('monthGuideReflectionAnchorHigh', language)}</span>
                    </div>
                    <div className="mg-mood-row" role="radiogroup" aria-label={t('ariaMood', language)}>
                      {[1, 2, 3, 4, 5].map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={reflectionMood === m}
                          className={`mg-mood-btn${reflectionMood === m ? ' is-selected' : ''}`}
                          onClick={() => setReflectionMood(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <textarea
                      className="mg-reflect-note"
                      name="reflection-note"
                      placeholder={t('monthGuideReflectionNotePlaceholder', language)}
                      value={reflectionNote}
                      onChange={(e) => setReflectionNote(e.target.value)}
                      rows={2}
                      maxLength={240}
                    />
                    <div className="mg-reflect-actions">
                      <button type="button" className="mg-reflect-skip" onClick={handleSkipReflection}>
                        {t('monthGuideReflectionSkip', language)}
                      </button>
                      <button
                        type="button"
                        className="mg-done-btn"
                        disabled={reflectionMood === null}
                        onClick={handleSaveReflection}
                      >
                        {t('monthGuideReflectionSave', language)}
                      </button>
                    </div>
                  </div>
                ) : activeTask && (
                  <div className="mg-hero mg-hero-active">
                    <span className="mg-hero-eyebrow">{t('monthGuideTodayTask', language)} · {t('monthGuideDayLabel', language)} {activeTask.day}</span>
                    <strong className="mg-hero-title">{activeTask.title}</strong>
                    <p><span className="mg-label">{t('monthGuideActionLabel', language)}:</span> {activeTask.action}</p>
                    <p><span className="mg-label mg-reward">{t('monthGuideRewardLabel', language)}:</span> {activeTask.reward}</p>
                    <p className="mg-why"><span className="mg-label">{t('monthGuideWhyLabel', language)}:</span> {activeTask.why}</p>
                    <button className="mg-done-btn" onClick={() => handleMarkDone(activeTask.day)}>
                      {t('monthGuideMarkDone', language)}
                    </button>
                  </div>
                )}
                {reflectingDay === null && isWaiting && (
                  <div className="mg-hero mg-hero-waiting">
                    <strong className="mg-hero-title">{t('monthGuideDoneForToday', language)}</strong>
                    <p className="mg-countdown">{t('monthGuideNextUnlocksIn', language)} <strong>{countdown}</strong></p>
                  </div>
                )}
                {reflectingDay === null && allComplete && (
                  <div className="mg-hero mg-hero-complete">
                    <p className="month-guide-allcomplete">{t('monthGuideAllComplete', language)}</p>
                  </div>
                )}

                <div className="mg-constellation">
                  {monthGuide.weeks.map((wk) => (
                    <div key={wk.week} className="mg-constellation-week">
                      <div className="mg-constellation-row">
                        {wk.tasks.map((task) => {
                          const st = getDayState(task.day);
                          let label = (st === 'completed' || st === 'active')
                            ? `${t('monthGuideDayLabel', language)} ${task.day}: ${task.title}`
                            : `${t('monthGuideDayLabel', language)} ${task.day}`;
                          const refl = monthGuideProgress?.reflections?.[task.day];
                          if (refl) {
                            label += ` · ${refl.mood}/5`;
                            if (refl.note) label += ` — "${refl.note}"`;
                          }
                          const moodTier = refl ? (refl.mood >= 4 ? 'high' : refl.mood === 3 ? 'mid' : 'low') : null;
                          return (
                            <span key={task.day} className={`mg-node mg-node-${st}`} title={label}>
                              {task.day}
                              {moodTier && <span className={`mg-node-mood mg-node-mood-${moodTier}`} aria-hidden="true" />}
                            </span>
                          );
                        })}
                      </div>
                      <span className="mg-constellation-focus">{t('monthGuideWeekLabel', language)} {wk.week} · {wk.focus}</span>
                    </div>
                  ))}
                </div>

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
      {celebration && (
        <div className="mg-celebrate" aria-hidden="true">
          <div className="mg-celebrate-msg">{celebration}</div>
          <div className="mg-confetti">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="mg-confetti-piece"
                style={{
                  left: `${(i / 18) * 100}%`,
                  animationDelay: `${(i % 6) * 0.05}s`,
                  background: i % 3 === 0 ? 'var(--gold)' : i % 3 === 1 ? '#f2e3bd' : 'var(--gold-soft)',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default HarshTruthModal;