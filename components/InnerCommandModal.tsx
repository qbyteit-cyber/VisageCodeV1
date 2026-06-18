import React, { useState } from 'react';
import type { Language, InnerCommandReport } from '../types';
import { t } from '../lib/translations';
import { ShareIcon, DownloadIcon } from './icons';
import SpeechPlayButton from './SpeechPlayButton';
import { useDialogA11y } from '../hooks/useDialogA11y';

declare const jspdf: any;

interface InnerCommandModalProps {
  reading: InnerCommandReport;
  onClose: () => void;
  language: Language;
}

const InnerCommandModal: React.FC<InnerCommandModalProps> = ({ reading, onClose, language }) => {
  const [isExporting, setIsExporting] = useState(false);
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);

  const handleShare = async () => {
      const shareText = `${t('innerCommandModalTitle', language)}\n\n${reading.reading}`;
      if (navigator.share) {
          try {
              await navigator.share({
                  title: `Al-Ferasa AI: ${t('innerCommandModalTitle', language)}`,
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
          pdf.text(t('innerCommandModalTitle', language), pageWidth / 2, y, { align: 'center' });
          y += 50;
          
          pdf.setFont("Helvetica", "normal");
          pdf.setFontSize(10);
          const lines = pdf.splitTextToSize(reading.reading.replace(/\*\*(.*?)\*\*/g, '$1'), MAX_WIDTH);
          pdf.text(lines, MARGIN, y);
          
          pdf.save(`al-ferasa-inner-command-${new Date().toISOString().split('T')[0]}.pdf`);
      } catch (err) {
          console.error("PDF export failed:", err);
      } finally {
          setIsExporting(false);
      }
  };
  
  // Common authoritative section labels the model emits. Splitting on these
  // turns the AI's wall-of-text into proper paragraphs even when it inlines
  // them mid-sentence.
  const SECTION_LABELS = [
    'The Foundation',
    'The Core Friction',
    'The Mandate',
    'The Verdict',
    'The Command',
    'The Conclusion',
    'The Resolution',
    'The Analysis',
    'The Direction',
  ];

  // Sections that deserve the "command block" visual weight at the end.
  const MANDATE_LABELS = new Set([
    'the mandate',
    'the command',
    'the verdict',
    'the conclusion',
    'the resolution',
  ]);

  const paragraphizeReading = (raw: string) => {
    let text = raw
      .replace(/^[\s.·•—-]+/, '') // strip stray leading punctuation
      .replace(/^The Inner Command[:\s—-]*/i, '')
      .trim();

    for (const label of SECTION_LABELS) {
      const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      text = text.replace(new RegExp(`\\s*${escaped}:`, 'g'), `\n\n${label}:`);
    }

    const chunks = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

    return chunks.map((chunk) => {
      const match = chunk.match(/^([A-Z][A-Za-z' -]{2,40}):\s*([\s\S]*)$/);
      if (match) {
        return {
          label: match[1],
          body: match[2].trim(),
          isMandate: MANDATE_LABELS.has(match[1].toLowerCase()),
        };
      }
      return { label: null as string | null, body: chunk, isMandate: false };
    });
  };

  const paragraphs = paragraphizeReading(reading.reading);


  return (
    <>
      <style>{`
        .modal-overlay {
          position: fixed; inset: 0; background-color: rgba(10, 5, 20, 0.8);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 50;
          display: flex; align-items: center; justify-content: center;
          padding: 1rem; animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-command {
          background: var(--modal-bg-command);
          border: 1px solid var(--modal-border-command);
          border-radius: 1.25rem; padding: 2rem; width: 100%; max-width: 42rem;
          max-height: 90vh; overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .modal-content-command :focus-visible { outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px; }
        .modal-content-command:focus { outline: none; } /* the container is only a programmatic focus target */
        @media (prefers-reduced-motion: reduce) { .modal-overlay, .modal-content-command { animation: none; } }

        .modal-header-command {
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid var(--modal-border-command);
            padding-bottom: 1rem; margin-bottom: 1.5rem;
        }
        .modal-header-command h2 {
            color: var(--gold);
            background: none;
            -webkit-text-fill-color: currentColor;
            letter-spacing: 0.22em;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.7);
            margin: 0;
        }
        .modal-body-command {
          padding: 0 1.2rem;
          color: #e7e3d8;
        }
        .ic-ornament {
          text-align: center;
          color: var(--accent-primary);
          font-size: 1.05rem;
          letter-spacing: 0.65em;
          padding-right: 0.2em; /* offset the trailing letter-spacing */
          margin: -0.25rem 0 1.5rem 0;
          opacity: 0.7;
          text-shadow: 0 0 14px rgba(217, 178, 95, 0.45);
        }
        .ic-section {
          margin-bottom: 1.5rem;
        }
        .ic-section:last-child {
          margin-bottom: 0;
        }
        .ic-label {
          display: block;
          font-family: var(--font-display, 'Cinzel', serif);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent-primary);
          margin-bottom: 0.5rem;
          padding-left: 1.2rem;
          position: relative;
        }
        .ic-label::before {
          content: "✦";
          position: absolute;
          left: 0;
          top: 0.05em;
          color: var(--accent-primary);
          font-size: 0.82em;
          opacity: 0.85;
        }
        .ic-body {
          color: #e7e3d8;
          font-size: 1.06rem;
          line-height: 1.8;
          margin: 0;
        }
        /* Elegant drop cap on the very first paragraph for "command" gravitas. */
        .ic-section:first-of-type .ic-body::first-letter {
          font-family: var(--font-display, 'Cinzel', serif);
          color: var(--accent-primary);
          font-size: 3.2rem;
          line-height: 0.9;
          float: left;
          padding: 0.22rem 0.6rem 0 0;
          text-shadow: 0 0 18px rgba(217, 178, 95, 0.45);
        }
        .ic-mandate {
          border: 1px solid var(--border-strong);
          padding: 0.9rem 1.1rem;
          background: linear-gradient(135deg, rgba(217, 178, 95, 0.10), transparent 70%);
          border-radius: var(--radius-lg);
          margin-top: 1.8rem;
        }
        .ic-mandate .ic-body {
          font-size: 1.12rem;
          color: #f5efde;
        }
        .ic-mandate .ic-label {
          color: var(--accent-primary);
          opacity: 0.95;
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content-command"
          onClick={(e) => e.stopPropagation()}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inner-command-title"
        >
          <div className="modal-header-command">
            <h2 id="inner-command-title">{t('innerCommandModalTitle', language)}</h2>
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
          <div className="modal-body modal-body-command">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.6rem' }}>
              <SpeechPlayButton text={reading.reading} language={language} />
            </div>
            <div className="ic-ornament" aria-hidden="true">✦ ✦ ✦</div>
            {paragraphs.map((p, i) => (
              <div key={i} className={`ic-section${p.isMandate ? ' ic-mandate' : ''}`}>
                {p.label && <span className="ic-label">{p.label}</span>}
                <p className="ic-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default InnerCommandModal;
