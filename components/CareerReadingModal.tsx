
import React, { useState } from 'react';
import { generateCareerResonance } from '../services/geminiService';
import type { CareerReadingReport, Language, FaceSnapshot, CareerResonanceMatch } from '../types';
import { t } from '../lib/translations';
import { registerPdfFont } from '../lib/pdfFont';
import { CareerIcon, DownloadIcon, ShareIcon, ConsiderIcon, ChevronRightIcon } from './icons';
import { useDialogA11y } from '../hooks/useDialogA11y';

declare const jspdf: any;

interface CareerReadingModalProps {
  report: CareerReadingReport;
  snapshot?: FaceSnapshot | null;
  onClose: () => void;
  language: Language;
}

const CareerReadingModal: React.FC<CareerReadingModalProps> = ({ report, snapshot, onClose, language }) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
  const [isExporting, setIsExporting] = useState(false);

  // State for new Career Resonance feature
  const [resonance, setResonance] = useState<CareerResonanceMatch[] | null>(null);
  const [isResonanceLoading, setIsResonanceLoading] = useState(false);
  const [resonanceError, setResonanceError] = useState('');
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);

  const handleGenerateResonance = async () => {
    if (!snapshot) return;
    setIsResonanceLoading(true);
    setResonanceError('');
    setSelectedMatch(null);
    try {
        const result = await generateCareerResonance(snapshot.traitsJson, language);
        setResonance(result.career_resonance);
    } catch (err) {
        console.error("Failed to generate career resonance:", err);
        setResonanceError(t('errorApiModule', language));
    } finally {
        setIsResonanceLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      let shareText = `${t('reportCareerPaths', language)}\n\n`;
      report.career_paths.forEach(path => {
        shareText += `- ${path.name} (${path.match}% ${t('reportMatch', language)})\n`;
      });
      shareText += `\n${t('welcomeSubtitle', language)}`;

      try {
        await navigator.share({
          title: `Al-Ferasa AI: ${t('reportCareerPaths', language)}`,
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

    // The bundled jsPDF font (Helvetica) can't render Devanagari, so Hindi
    // PDFs fall back to English. Latin scripts (ro/de) export as selected.
    const pdfLang: Language = language === 'hi' ? 'en' : language;

    try {
        const { jsPDF } = jspdf;
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
        // Liberation Sans (metric-compatible with Helvetica) so ro/de
        // diacritics render correctly without shifting the layout.
        const FONT = registerPdfFont(pdf);

        const pageWidth = pdf.internal.pageSize.getWidth();
        const MARGIN = 40;
        const MAX_WIDTH = pageWidth - MARGIN * 2;
        let y = MARGIN;

        const addTitle = (text: string) => {
            pdf.setFont(FONT, "bold");
            pdf.setFontSize(22);
            pdf.text(text, pageWidth / 2, y, { align: 'center' });
            y += 40;
        };

        const addHeading1 = (text: string) => {
            y += 10;
            pdf.setFont(FONT, "bold");
            pdf.setFontSize(16);
            pdf.text(text, MARGIN, y);
            y += 25;
        };
        
        const addBodyText = (text: string) => {
            pdf.setFont(FONT, "normal");
            pdf.setFontSize(10);
            const lines = pdf.splitTextToSize(text, MAX_WIDTH);
            pdf.text(lines, MARGIN, y);
            y += lines.length * 12 + 8;
        };

        addTitle(t('pdfCareerTitle', pdfLang));
        y += 20;

        addHeading1(t('reportCareerPaths', pdfLang));

        report.career_paths.forEach(path => {
            if (y > pdf.internal.pageSize.getHeight() - 100) {
                pdf.addPage();
                y = MARGIN;
            }
            pdf.setFont(FONT, "bold");
            pdf.setFontSize(12);
            pdf.text(`${path.name} - ${path.match}% ${t('reportMatch', pdfLang)}`, MARGIN, y);
            y += 20;

            pdf.setFont(FONT, "normal");
            addBodyText(path.description);

            pdf.setFont(FONT, "italic");
            addBodyText(`${t('pdfExampleRoles', pdfLang)} ${path.example_roles.join(', ')}`);
            y+=15;
        });

        pdf.save(`al-ferasa-career-reading-${new Date().toISOString().split('T')[0]}.pdf`);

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
          position: fixed; inset: 0; background-color: rgba(10, 5, 20, 0.8); backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px); z-index: 50; display: flex; align-items: center; justify-content: center;
          padding: 1rem; animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-career {
          background: rgba(25, 18, 51, 0.6); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 1.25rem;
          padding: 2rem; width: 100%; max-width: 48rem; max-height: 90vh; overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37); animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-career :focus-visible {
          outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px;
        }
        .modal-content-career:focus { outline: none; }
        .modal-header {
            display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--color-border);
            padding-bottom: 1rem; margin-bottom: 1.5rem;
        }

        .resonance-section {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid var(--color-border);
        }
        .resonance-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }
        .resonance-header h3 {
          font-size: 1.5rem;
          margin: 0 0 0.25rem 0;
          color: var(--color-text);
        }
        .resonance-header p {
          color: var(--color-text-dim);
          margin: 0;
        }

        .loading-shimmer {
          height: 80px;
          background: rgba(255,255,255,0.05);
          border-radius: 1rem;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-dim);
        }
        .loading-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
          100% { left: 100%; }
        }

        .resonance-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .resonance-item {
          background: rgba(255,255,255,0.05);
          border-radius: 0.75rem;
          padding: 1rem 1.25rem;
          cursor: pointer;
          transition: background 0.2s ease;
          opacity: 0;
          transform: translateY(10px);
          animation: fade-in-item 0.5s forwards cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in-item {
          to { opacity: 1; transform: translateY(0); }
        }
        .resonance-item:hover {
          background: rgba(255,255,255,0.1);
        }
        .resonance-item-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .resonance-item-header h4 {
          margin: 0;
          font-weight: 600;
          font-size: 1rem;
        }
        .resonance-item-header .chevron-icon {
          width: 1.25rem;
          height: 1.25rem;
          color: var(--color-text-dim);
          transition: transform 0.3s ease;
        }
        .resonance-item.open .chevron-icon {
          transform: rotate(90deg);
        }
        
        .resonance-details {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.4s ease, padding-top 0.4s ease;
        }
        .resonance-item.open .resonance-details {
          max-height: 300px; /* Adjust as needed */
          padding-top: 1rem;
        }
        .resonance-details h5 {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--accent-primary);
          margin: 0 0 0.5rem 0;
        }
        .resonance-details p {
          font-size: 0.9rem;
          color: var(--color-text-dimmer);
          line-height: 1.6;
          margin: 0 0 1rem 0;
        }
        
        .resonance-disclaimer {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          margin-top: 2rem;
          font-size: 0.8rem;
          color: var(--color-text-dimmer);
          line-height: 1.5;
        }
        .resonance-disclaimer .icon {
          width: 1rem;
          height: 1rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .modal-content-career, .resonance-item { animation: none; }
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content-career"
          onClick={(e) => e.stopPropagation()}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-reading-title"
        >
          <div className="modal-header">
            <h2 id="career-reading-title" style={{margin: 0, display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                <CareerIcon style={{width: '1.75rem', height: '1.75rem'}}/>
                {t('reportCareerPaths', language)}
            </h2>
            <div>
              <button type="button" onClick={handleShare} aria-label={t('ariaShare', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                  <ShareIcon style={{width: '1.25rem', height: '1.25rem'}} aria-hidden="true" />
              </button>
              <button type="button" onClick={handleExport} disabled={isExporting} aria-label={t('ariaDownloadPdf', language)} className="btn-secondary" style={{ marginRight: '0.5rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)' }}>
                  <DownloadIcon style={{width: '1.25rem', height: '1.25rem'}} aria-hidden="true" />
              </button>
              <button type="button" onClick={onClose} aria-label={t('ariaClose', language)} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="modal-body">
            <div className="career-paths-list" style={{gap: '1.5rem'}}>
                {report.career_paths.map(path => (
                    <div key={path.name} className="career-path-item" style={{background: 'rgba(0,0,0,0.2)'}}>
                        <div className="career-path-header">
                            <h4>{path.name}</h4>
                            <span className="tag tag-match">{path.match}% {t('reportMatch', language)}</span>
                        </div>
                        <p className="career-path-description">{path.description}</p>
                        <div className="tags-container">
                            {path.example_roles.map(job => (
                                <span key={job} className="tag tag-job">{job}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* --- New Career Resonance Section --- */}
            <div className="resonance-section">
                {!resonance && !isResonanceLoading && (
                  <div style={{textAlign: 'center'}}>
                    <button onClick={handleGenerateResonance} className="btn btn-primary">
                      {t('careerShowMatches', language)}
                    </button>
                  </div>
                )}

                {isResonanceLoading && (
                    <div className="loading-shimmer">
                        {t('careerMappingResonance', language)}
                    </div>
                )}

                {resonanceError && <p style={{color: '#F87171', textAlign: 'center'}}>{resonanceError}</p>}

                {resonance && (
                  <>
                    <div className="resonance-header">
                        <h3>{t('careerResonanceTitle', language)}</h3>
                        <p>{t('careerResonanceSubtitle', language)}</p>
                    </div>
                    <div className="resonance-list">
                      {resonance.map((match, index) => (
                        <div
                          key={match.title}
                          className={`resonance-item ${selectedMatch === match.title ? 'open' : ''}`}
                          style={{ animationDelay: `${index * 100}ms`}}
                          onClick={() => setSelectedMatch(selectedMatch === match.title ? null : match.title)}
                        >
                          <div className="resonance-item-header">
                            <h4>{match.title}</h4>
                            <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                                <span className="tag tag-match" style={{color: 'var(--color-bg)'}}>{match.fit_score}%</span>
                                <ChevronRightIcon className="chevron-icon" />
                            </div>
                          </div>
                          <div className="resonance-details">
                            <h5>{t('careerResonanceReason', language)}</h5>
                            <p>{match.reason}</p>
                            <h5>{t('careerResonanceGrowthTip', language)}</h5>
                            <p>{match.growth_tip}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="resonance-disclaimer">
                      <ConsiderIcon className="icon" />
                      <span>{t('careerResonanceDisclaimer', language)}</span>
                    </div>
                  </>
                )}
            </div>
            {/* --- End of New Section --- */}
          </div>
        </div>
      </div>
    </>
  );
};

export default CareerReadingModal;
