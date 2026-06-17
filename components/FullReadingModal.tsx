import React, { useState } from 'react';
import type { FullReadingJson, Language } from '../types';
import { KeyStrengthsIcon, ConsiderIcon, PrivacyIcon, PracticalIcon, ShareIcon, DownloadIcon } from './icons';
import { t } from '../lib/translations';
import { registerPdfFont } from '../lib/pdfFont';
import { useDialogA11y } from '../hooks/useDialogA11y';

declare const jspdf: any;

interface FullReadingModalProps {
  report: FullReadingJson;
  onClose: () => void;
  language: Language;
}

// Maps the FullReadingJson feature keys to their localized display names.
const FEATURE_NAME_KEYS: Record<string, Parameters<typeof t>[0]> = {
    forehead_temporal: 'featForeheadTemporal',
    brows_glabella: 'featBrowsGlabella',
    eyes_lids: 'featEyesLids',
    nose_midface: 'featNoseMidface',
    cheeks_zygomatic: 'featCheeksZygomatic',
    mouth_lips: 'featMouthLips',
    jaw_chin: 'featJawChin',
    symmetry_balance: 'featSymmetryBalance',
    habit_lines: 'featHabitLines',
};

const FeatureDetailCard: React.FC<{ title: string; data: FullReadingJson['features']['forehead_temporal']; language: Language }> = ({ title, data, language }) => (
    <div className="feature-card">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem'}}>
            <h4 style={{margin: 0}}>{title}</h4>
            <span className="confidence-badge">{data.confidence}% {t('frConfidence', language)}</span>
        </div>
        <div className="feature-details-grid">
            <div className="detail-item">
                <h5>{t('frObservation', language)}</h5>
                <p>{data.obs}</p>
            </div>
            <div className="detail-item detail-item-alferasa">
                <h5>{t('frInterpretation', language)}</h5>
                <p>{data.al_ferasa}</p>
            </div>
             <div className="detail-item detail-item-modern">
                <h5>{t('frModernRationale', language)}</h5>
                <p>{data.modern_rationale}</p>
            </div>
            <div className="detail-item">
                <h5>{t('frTendencies', language)}</h5>
                <ul>{data.tendencies.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
             <div className="detail-item">
                <h5>{t('frCounterSignals', language)}</h5>
                <ul>{data.counter_signals.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
        </div>
    </div>
);


const FullReadingModal: React.FC<FullReadingModalProps> = ({ report, onClose, language }) => {
    const [isExporting, setIsExporting] = useState(false);
    const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
    const { features, synthesis } = report;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Al-Ferasa AI: ${t('frTitle', language)}`,
                    text: `${t('shareSummaryIntro', language)}\n\n${t('frCoreStrengths', language)}:\n- ${report.synthesis.strengths.join('\n- ')}\n\n${t('frBlindSpots', language)}:\n- ${report.synthesis.blind_spots.join('\n- ')}`,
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
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'pt',
                format: 'a4'
            });
            // Liberation Sans (metric-compatible with Helvetica) so ro/de
            // diacritics render correctly without shifting the layout.
            const FONT = registerPdfFont(pdf);
    
            const pageWidth = pdf.internal.pageSize.getWidth();
            const MARGIN = 40;
            const MAX_WIDTH = pageWidth - MARGIN * 2;
            let y = MARGIN;
    
            const checkPageBreak = (neededHeight: number) => {
                if (y + neededHeight > pdf.internal.pageSize.getHeight() - MARGIN) {
                    pdf.addPage();
                    y = MARGIN;
                }
            };
    
            const addTitle = (text: string) => {
                checkPageBreak(40);
                pdf.setFont(FONT, "bold");
                pdf.setFontSize(22);
                pdf.text(text, pageWidth / 2, y, { align: 'center' });
                y += 40;
            };
    
            const addHeading1 = (text: string) => {
                y += 10;
                checkPageBreak(30);
                pdf.setFont(FONT, "bold");
                pdf.setFontSize(16);
                pdf.text(text, MARGIN, y);
                y += 25;
            };
    
            const addHeading2 = (text: string, rightText: string = '') => {
                checkPageBreak(22);
                pdf.setFont(FONT, "bold");
                pdf.setFontSize(12);
                pdf.text(text, MARGIN, y);
                if (rightText) {
                     pdf.setFont(FONT, "normal");
                     pdf.setFontSize(9);
                     pdf.text(rightText, pageWidth - MARGIN, y, { align: 'right' });
                }
                y += 20;
            };
            
            const addHeading3 = (text: string) => {
                checkPageBreak(18);
                pdf.setFont(FONT, "bold");
                pdf.setFontSize(10);
                pdf.text(text, MARGIN, y);
                y += 16;
            };
    
            const addBodyText = (text: string) => {
                pdf.setFont(FONT, "normal");
                pdf.setFontSize(10);
                const lines = pdf.splitTextToSize(text, MAX_WIDTH);
                checkPageBreak(lines.length * 12 + 8);
                pdf.text(lines, MARGIN, y);
                y += lines.length * 12 + 8;
            };
    
            const addBulletList = (items: string[]) => {
                pdf.setFont(FONT, "normal");
                pdf.setFontSize(10);
                items.forEach(item => {
                    const lines = pdf.splitTextToSize(`•  ${item}`, MAX_WIDTH - 15);
                    checkPageBreak(lines.length * 12 + 6);
                    pdf.text(lines, MARGIN + 15, y);
                    y += lines.length * 12 + 6;
                });
                y += 8;
            };
    
            // --- PDF Content Generation ---
    
            // Title Page
            addTitle(t('pdfFullReadingTitle', pdfLang));
            y += 20;
            pdf.setFont(FONT, "normal");
            pdf.setFontSize(12);
            pdf.text(`${t('pdfReportGenerated', pdfLang)} ${new Date().toLocaleDateString('en-GB')}`, pageWidth / 2, y, { align: 'center' });
            y += 200;
            const disclaimer = t('pdfFullDisclaimer', pdfLang);
            pdf.setFont(FONT, "italic");
            pdf.setFontSize(9);
            const disclaimerLines = pdf.splitTextToSize(disclaimer, MAX_WIDTH - 100);
            pdf.text(disclaimerLines, pageWidth / 2, y, { align: 'center'});
    
            pdf.addPage();
            y = MARGIN;
            
            // Synthesis
            addHeading1(t('frSynthesis', pdfLang));
            addHeading2(t('frCoreStrengths', pdfLang));
            addBulletList(report.synthesis.strengths);
            addHeading2(t('frBlindSpots', pdfLang));
            addBulletList(report.synthesis.blind_spots);
            addHeading2(t('frActionableTips', pdfLang));
            addBulletList(report.synthesis.tips);

            // Feature-by-Feature
            y += 20;
            addHeading1(t('frFeatureByFeature', pdfLang));

            Object.entries(report.features).forEach(([key, value]) => {
                if (typeof value === 'object' && value !== null && 'obs' in value && 'al_ferasa' in value) {
                    const data = value as FullReadingJson['features']['forehead_temporal'];
                    const titleKey = FEATURE_NAME_KEYS[key];
                    const title = titleKey
                        ? t(titleKey, pdfLang)
                        : key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

                    y += 15;
                    checkPageBreak(1); // Ensure space for the new section
                    pdf.setDrawColor(50, 50, 70); // separator line color
                    pdf.line(MARGIN, y, pageWidth - MARGIN, y); // separator line
                    y += 20;

                    addHeading2(title, `${data.confidence}% ${t('frConfidence', pdfLang)}`);

                    addHeading3(t('frObservation', pdfLang));
                    addBodyText(data.obs);

                    addHeading3(t('frInterpretation', pdfLang));
                    addBodyText(data.al_ferasa);

                    addHeading3(t('frModernRationale', pdfLang));
                    addBodyText(data.modern_rationale);

                    addHeading3(t('frTendencies', pdfLang));
                    addBulletList(data.tendencies);

                    addHeading3(t('frCounterSignals', pdfLang));
                    addBulletList(data.counter_signals);
                }
            });

            // Ethics
            const finalSectionHeight = pdf.getTextDimensions(disclaimer, {fontSize: 10}).h + 50;
            if (y + finalSectionHeight > pdf.internal.pageSize.getHeight() - MARGIN) {
                pdf.addPage();
                y = MARGIN;
            }
            addHeading1(t('frEthicsTitle', pdfLang));
            addBodyText(disclaimer);
    
            // Save
            pdf.save(`al-ferasa-reading-${new Date().toISOString().split('T')[0]}.pdf`);
    
        } catch (err) {
            console.error("PDF export failed:", err);
        } finally {
            setIsExporting(false);
        }
    };

    const featureEntries = Object.entries(features).map(([key, value]) => {
        const titleKey = FEATURE_NAME_KEYS[key];
        const title = titleKey
            ? t(titleKey, language)
            : key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        if (typeof value === 'object' && value !== null && 'obs' in value && 'al_ferasa' in value) { // It's a FeatureDetail
             return <FeatureDetailCard key={key} title={title} data={value as FullReadingJson['features']['forehead_temporal']} language={language} />;
        }
        return null;
    }).filter(Boolean);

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
          background: var(--modal-bg);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1.25rem;
          padding: 2rem;
          width: 100%;
          max-width: 56rem;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }

        .modal-content :focus-visible { outline: 2px solid var(--gold-soft, #ecd7a4); outline-offset: 2px; }
        .modal-content:focus { outline: none; } /* the container is only a programmatic focus target */
        @media (prefers-reduced-motion: reduce) { .modal-overlay, .modal-content { animation: none; } }

        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid var(--color-border);
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }

        .modal-section { margin-bottom: 2.5rem; }
        .modal-section h3 { color: var(--accent-primary); margin-bottom: 1rem; }
        
        .feature-card {
            background: rgba(0,0,0,0.2);
            padding: 1.25rem;
            border-radius: 0.75rem;
            margin-bottom: 1rem;
        }
        .feature-details-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
        .detail-item h5 { margin: 0 0 0.5rem 0; color: var(--color-text-dim); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px; }
        .detail-item p, .detail-item ul { margin: 0; font-size: 0.9rem; color: var(--color-text); }
        .detail-item ul { padding-left: 1.25rem; }
        
        .detail-item.detail-item-alferasa {
            background-color: var(--chip-bg);
            border: 1px solid var(--border-subtle);
            padding: 0.75rem;
            border-radius: 0.5rem;
        }
        .detail-item.detail-item-modern {
            background-color: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 0.75rem;
            border-radius: 0.5rem;
        }

        .synthesis-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        @media (max-width: 640px) { .synthesis-grid { grid-template-columns: 1fr; } }
        .synthesis-card ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; }
        .synthesis-card li { display: flex; align-items: flex-start; }
        .synthesis-card .icon { width: 1rem; height: 1rem; margin-right: 0.75rem; flex-shrink: 0; margin-top: 0.25rem; }

        .confidence-badge { background: rgba(255,255,255,0.1); color: var(--color-text-dim); padding: 0.25rem 0.5rem; border-radius: 0.5rem; font-size: 0.75rem; font-weight: 500; }
        .ethics-block { font-size: 0.875rem; color: var(--color-text-dimmer); line-height: 1.6; border-top: 1px solid var(--color-border); paddingTop: 1.5rem; }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="full-reading-title" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 id="full-reading-title" style={{margin: 0}}>{t('frTitle', language)}</h2>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button type="button" onClick={handleShare} aria-label={t('ariaShare', language)} className="btn btn-secondary" style={{ marginRight: '1rem' }}>
                  <ShareIcon aria-hidden="true" style={{width: '1.25rem', height: '1.25rem'}} />
              </button>
              <button onClick={handleExport} disabled={isExporting} className="btn btn-secondary">
                  <DownloadIcon style={{width: '1.25rem', height: '1.25rem'}} />
                  {isExporting ? t('frExporting', language) : t('exportFullReading', language)}
              </button>
              <button type="button" onClick={onClose} aria-label={t('ariaClose', language)} className="btn-secondary" style={{marginLeft: '1rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="modal-body">
            <div className="modal-section">
                <h3>{t('frFeatureByFeature', language)}</h3>
                <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                    {featureEntries}
                </div>
            </div>

            <div className="modal-section">
                <h3>{t('frSynthesis', language)}</h3>
                <div className="synthesis-grid">
                    <div className="synthesis-card">
                         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                            <KeyStrengthsIcon className="icon" style={{color: 'var(--accent-positive)'}} />
                            <h4 style={{margin: 0}}>{t('frCoreStrengths', language)}</h4>
                        </div>
                         <ul>{synthesis.strengths.map(s => <li key={s}><span style={{color: 'var(--accent-positive)', marginRight: '0.5rem'}}>✓</span><span>{s}</span></li>)}</ul>
                    </div>
                     <div className="synthesis-card">
                         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                            <ConsiderIcon className="icon" style={{color: 'var(--gold-deep)'}} />
                            <h4 style={{margin: 0}}>{t('frBlindSpots', language)}</h4>
                        </div>
                         <ul>{synthesis.blind_spots.map(s => <li key={s}><span style={{color: 'var(--gold-deep)', marginRight: '0.5rem'}}>!</span><span>{s}</span></li>)}</ul>
                    </div>
                    <div className="synthesis-card" style={{gridColumn: '1 / -1'}}>
                         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                            <PracticalIcon className="icon" />
                            <h4 style={{margin: 0}}>{t('frActionableTips', language)}</h4>
                        </div>
                         <ul>{synthesis.tips.map(s => <li key={s}><span style={{color: 'var(--accent-primary)', marginRight: '0.5rem'}}>›</span><span>{s}</span></li>)}</ul>
                    </div>
                </div>
            </div>

            <div className="modal-section ethics-block">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <PrivacyIcon className="icon" style={{color: 'var(--accent-primary)'}} />
                    <h4 style={{margin: 0}}>{t('frEthicsTitle', language)}</h4>
                </div>
                <p>{t('frEthicsBody', language)}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FullReadingModal;
