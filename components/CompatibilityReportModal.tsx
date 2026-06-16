import React, { useState } from 'react';
import type { Language, CompatibilityReport } from '../types';
import { t } from '../lib/translations';
import { IntuitiveIcon, KeyStrengthsIcon, ConsiderIcon, ShareIcon, DownloadIcon } from './icons';
import { useDialogA11y } from '../hooks/useDialogA11y';

declare const jspdf: any;

interface CompatibilityReportModalProps {
  report: CompatibilityReport;
  onClose: () => void;
  language: Language;
  onGenerateFullReport: () => void;
  isGeneratingFullReport: boolean;
  fullReportError: string;
}

const CompatibilityReportModal: React.FC<CompatibilityReportModalProps> = ({ 
  report, 
  onClose, 
  language,
  onGenerateFullReport,
  isGeneratingFullReport,
  fullReportError
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);

  const handleShare = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: `Al-Ferasa AI: ${t('compatibilityReportTitle', language)}`,
                text: `${t('harmonyScore', language)}: ${report.harmonyScore}%\n\n${report.summary}`,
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
        pdf.text(t('compatibilityReportTitle', language), pageWidth / 2, y, { align: 'center' });
        y += 40;

        pdf.setFontSize(16);
        pdf.text(`${t('harmonyScore', language)}: ${report.harmonyScore}%`, pageWidth / 2, y, { align: 'center' });
        y += 40;
        
        pdf.setFont("Helvetica", "bold");
        pdf.setFontSize(12);
        pdf.text(t('compatibilitySummary', language), MARGIN, y);
        y += 20;

        pdf.setFont("Helvetica", "normal");
        pdf.setFontSize(10);
        const summaryLines = pdf.splitTextToSize(report.summary, MAX_WIDTH);
        pdf.text(summaryLines, MARGIN, y);
        y += summaryLines.length * 12 + 20;
        
        // ... add strengths and challenges
        pdf.setFont("Helvetica", "bold");
        pdf.setFontSize(12);
        pdf.text(t('compatibilityStrengths', language), MARGIN, y);
        y += 20;
        report.strengths.forEach(s => {
          const strengthLines = pdf.splitTextToSize(`• ${s}`, MAX_WIDTH -10);
          pdf.text(strengthLines, MARGIN + 10, y);
          y += strengthLines.length * 12 + 5;
        });

        pdf.save(`al-ferasa-harmony-summary-${new Date().toISOString().split('T')[0]}.pdf`);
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
          background-color: rgba(5, 7, 16, 0.82);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-compat {
          background: var(--card-glass-strong);
          border: 1px solid rgba(217, 178, 95, 0.35);
          border-radius: 1.25rem;
          padding: 2rem;
          width: 100%;
          max-width: 48rem;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 18px 50px 0 rgba(0, 0, 0, 0.55), 0 12px 28px rgba(217, 178, 95, 0.12);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-compat :focus-visible {
          outline: 2px solid var(--gold-soft, #ecd7a4);
          outline-offset: 2px;
        }
        .modal-content-compat:focus { outline: none; }
        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .modal-content-compat { animation: none; }
        }

        .modal-header-compat {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid rgba(217, 178, 95, 0.25);
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-header-compat h2 {
            color: var(--accent-primary);
            text-shadow: 0 0 10px rgba(217, 178, 95, 0.45);
            margin: 0;
        }
        .modal-section { margin-bottom: 2rem; }
        .modal-section h3 {
            color: var(--accent-primary);
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
        }
        .modal-section p, .modal-section li {
            color: var(--color-text-dim);
            line-height: 1.7;
        }
        .modal-section ul {
          list-style: none;
          padding: 0;
        }
        .modal-section li {
          padding-left: 1.5rem;
          position: relative;
          margin-bottom: 0.5rem;
        }
        .modal-section li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--accent-primary);
        }

        .harmony-score-container {
            text-align: center;
            margin-bottom: 2rem;
        }
        .harmony-score {
            font-size: 4rem;
            font-weight: bold;
            color: var(--accent-primary);
            font-family: var(--font-display);
        }
        .harmony-score-label {
            font-size: 1rem;
            color: var(--color-text-dim);
        }
        .full-report-section {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(217, 178, 95, 0.25);
          text-align: center;
        }
        .full-report-section .report-error-message {
          color: #F87171;
          font-size: 0.875rem;
          margin-top: 0.75rem;
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content-compat"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="compatibility-report-title"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header-compat">
            <h2 id="compatibility-report-title">{t('compatibilityReportTitle', language)}</h2>
            <div>
              <button onClick={handleShare} type="button" aria-label={t('ariaShare', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none' }}>
                  <ShareIcon aria-hidden="true" style={{width: '1.25rem', height: '1.25rem'}} />
              </button>
              <button onClick={handleExport} disabled={isExporting} type="button" aria-label={t('ariaDownloadPdf', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none' }}>
                  <DownloadIcon aria-hidden="true" style={{width: '1.25rem', height: '1.25rem'}} />
              </button>
              <button onClick={onClose} type="button" aria-label={t('ariaClose', language)} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none'}}>
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          </div>
          <div className="modal-body">
            <div className="harmony-score-container">
                <div className="harmony-score">{report.harmonyScore}%</div>
                <div className="harmony-score-label">{t('harmonyScore', language)}</div>
            </div>

            <div className="modal-section">
                <h3><IntuitiveIcon/> {t('compatibilitySummary', language)}</h3>
                <p>{report.summary}</p>
            </div>

            <div className="modal-section">
                <h3><KeyStrengthsIcon/> {t('compatibilityStrengths', language)}</h3>
                <ul>
                    {report.strengths.map(s => <li key={s}>{s}</li>)}
                </ul>
            </div>
            
            <div className="modal-section">
                <h3><ConsiderIcon/> {t('compatibilityChallenges', language)}</h3>
                <ul>
                    {report.challenges.map(c => <li key={c}>{c}</li>)}
                </ul>
            </div>

            <div className="full-report-section">
                <button 
                  onClick={onGenerateFullReport} 
                  disabled={isGeneratingFullReport}
                  className="btn btn-primary generate-btn"
                >
                    {isGeneratingFullReport ? t('generatingFullHarmonyReport', language) : t('generateFullHarmonyReportButton', language)}
                </button>
                {fullReportError && <p className="report-error-message">{fullReportError}</p>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CompatibilityReportModal;
