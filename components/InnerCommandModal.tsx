import React, { useState } from 'react';
import type { Language, InnerCommandReport } from '../types';
import { t } from '../lib/translations';
import { ShareIcon, DownloadIcon } from './icons';

declare const jspdf: any;

interface InnerCommandModalProps {
  reading: InnerCommandReport;
  onClose: () => void;
  language: Language;
}

const InnerCommandModal: React.FC<InnerCommandModalProps> = ({ reading, onClose, language }) => {
  const [isExporting, setIsExporting] = useState(false);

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
  
  const buildSections = (raw: string) => {
    const cleaned = raw.replace(/^The Inner Command\s*/i, '').trim();
    const analysisKey = 'Look at your face';
    const frictionKey = 'Your core friction is this';
    const mandateKey = 'This ends now';

    const analysisIdx = cleaned.indexOf(analysisKey);
    const frictionIdx = cleaned.indexOf(frictionKey);
    const mandateIdx = cleaned.indexOf(mandateKey);

    if (analysisIdx === -1 || frictionIdx === -1 || mandateIdx === -1) {
      return { analysis: cleaned, friction: '', mandate: '' };
    }

    const analysis = cleaned.substring(analysisIdx, frictionIdx).trim();
    const friction = cleaned.substring(frictionIdx, mandateIdx).trim();
    const mandate = cleaned.substring(mandateIdx).trim();

    return { analysis, friction, mandate };
  };

  const { analysis, friction, mandate } = buildSections(reading.reading);

  const splitIntoChunks = (text: string, maxSentences = 4) => {
    const sentences = text
      .replace(/\s+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .filter(Boolean);
    const chunks: string[] = [];
    for (let i = 0; i < sentences.length; i += maxSentences) {
      chunks.push(sentences.slice(i, i + maxSentences).join(' '));
    }
    return chunks;
  };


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
          background: radial-gradient(140% 140% at 50% 0%, rgba(217,178,95,0.08), rgba(12,15,26,0.96));
          border: 1px solid rgba(217, 178, 95, 0.28);
          border-radius: 1.5rem; padding: 2rem; width: 100%; max-width: 46rem;
          max-height: 90vh; overflow-y: auto;
          box-shadow:
            0 24px 70px rgba(0,0,0,0.55),
            inset 0 1px 0 rgba(255,255,255,0.06);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        
        .modal-header-command {
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid rgba(217, 178, 95, 0.25);
            padding-bottom: 1rem; margin-bottom: 1.5rem;
        }
        .modal-header-command h2 {
            color: var(--accent-primary);
            text-shadow: 0 0 12px rgba(217, 178, 95, 0.35);
            margin: 0;
            letter-spacing: 0.1em;
            font-size: 1.4rem;
        }
        .modal-body-command {
          padding: 0 8px;
          color: var(--color-text);
          font-size: 1rem;
          line-height: 1.7;
        }
        .reading-section-command {
          margin-bottom: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(217, 178, 95, 0.18);
        }
        .reading-section-command:first-of-type {
          border-top: none;
          padding-top: 0;
        }
        .reading-section-command h3 {
            color: var(--accent-primary);
            margin: 0 0 0.6rem 0;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            font-family: var(--font-display, 'Cinzel', serif);
            opacity: 0.9;
        }
        .reading-section-command p {
            color: var(--color-text-dim);
            font-size: 1rem;
            line-height: 1.7;
            margin: 0 0 0.9rem 0;
        }
        .pull-quote {
          text-align: center;
          font-style: italic;
          color: var(--accent-primary);
          font-size: 1.2rem;
          margin: 1.2rem 0;
          letter-spacing: 0.01em;
        }
        .mandate-block {
          border-left: 3px solid var(--accent-primary);
          padding-left: 1rem;
          background: linear-gradient(90deg, rgba(217,178,95,0.04), transparent);
          color: #f2efe6;
        }
        .modal-actions-command button {
          color: var(--color-text);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(217, 178, 95, 0.18);
          border-radius: 999px;
          transition: all 180ms ease;
        }
        .modal-actions-command button:hover {
          background: rgba(217, 178, 95, 0.12);
          color: var(--accent-primary);
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-command" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-command">
            <h2>{t('innerCommandModalTitle', language)}</h2>
             <div className="modal-actions-command">
                <button onClick={handleShare} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.05)' }}>
                    <ShareIcon style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button onClick={handleExport} disabled={isExporting} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.05)' }}>
                    <DownloadIcon style={{width: '1.25rem', height: '1.25rem'}} />
                </button>
                <button onClick={onClose} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.05)'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
            </div>
          </div>
          <div className="modal-body modal-body-command">
            {analysis && (
              <div className="reading-section-command">
                <h3>The Analysis</h3>
                {splitIntoChunks(analysis).map((chunk, idx) => (
                  <p key={`analysis-${idx}`}>{chunk}</p>
                ))}
              </div>
            )}
            {friction && (
              <div className="reading-section-command">
                <h3>The Core Friction</h3>
                <div>
                  {splitIntoChunks(friction).map((chunk, idx) => (
                    <p key={`friction-${idx}`}>{chunk}</p>
                  ))}
                </div>
              </div>
            )}
            {mandate && (
              <div className="reading-section-command">
                <h3>The Mandate</h3>
                {splitIntoChunks(mandate, 3).map((chunk, idx) => (
                  <p key={`mandate-${idx}`} className="mandate-block">{chunk}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default InnerCommandModal;
