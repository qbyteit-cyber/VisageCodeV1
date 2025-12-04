

import React, { useState } from 'react';
import type { Language, HarshTruthReport } from '../types';
import { t } from '../lib/translations';
import { ConsiderIcon, ShareIcon, DownloadIcon } from './icons';

declare const jspdf: any;

interface HarshTruthModalProps {
  reading: HarshTruthReport;
  onClose: () => void;
  language: Language;
}

const HarshTruthModal: React.FC<HarshTruthModalProps> = ({ reading, onClose, language }) => {
  const [isExporting, setIsExporting] = useState(false);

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
            </div>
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