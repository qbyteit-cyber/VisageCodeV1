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
          background: radial-gradient(ellipse at top, #1e1b4b 0%, var(--color-bg) 70%);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: 1.25rem; padding: 2rem; width: 100%; max-width: 42rem;
          max-height: 90vh; overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        
        .modal-header-command {
            display: flex; justify-content: space-between; align-items: center;
            border-bottom: 1px solid rgba(99, 102, 241, 0.3);
            padding-bottom: 1rem; margin-bottom: 1.5rem;
        }
        .modal-header-command h2 {
            color: #a5b4fc;
            text-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
            margin: 0;
        }
        .modal-body-command {
          padding: 0 40px;
          color: #E0E0E0;
          font-size: 1.1rem;
          line-height: 1.7;
        }
        .reading-section-command { margin-bottom: 1.5rem; }
        .reading-section-command h3 {
            color: var(--accent-primary);
            margin: 0 0 0.6rem 0;
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            font-family: var(--font-display, 'Cinzel', serif);
        }
        .reading-section-command p {
            color: #E0E0E0;
            font-size: 1.1rem;
            line-height: 1.7;
            margin: 0;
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
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-command" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header-command">
            <h2>{t('innerCommandModalTitle', language)}</h2>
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
          <div className="modal-body modal-body-command">
            {analysis && (
              <div className="reading-section-command">
                <h3>The Analysis</h3>
                <p>{analysis}</p>
              </div>
            )}
            {friction && (
              <div className="reading-section-command">
                <h3>The Core Friction</h3>
                <div>
                  {friction.split('You mistake endurance for action.').map((chunk, idx, arr) => (
                    <React.Fragment key={idx}>
                      {chunk && <p style={{ marginBottom: idx < arr.length - 1 ? '1rem' : 0 }}>{chunk.trim()}</p>}
                      {idx < arr.length - 1 && (
                        <div className="pull-quote">You mistake endurance for action.</div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}
            {mandate && (
              <div className="reading-section-command">
                <h3>The Mandate</h3>
                <p className="mandate-block">{mandate}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default InnerCommandModal;
