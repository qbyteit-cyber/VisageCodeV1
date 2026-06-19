import React, { useState } from 'react';
import type { Language, FullCompatibilityReport } from '../types';
import { t } from '../lib/translations';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { ShareIcon, DownloadIcon } from './icons';
import './FullCompatibilityReportModal.css';

declare const jspdf: any;

interface FullCompatibilityReportModalProps {
  report: FullCompatibilityReport;
  onClose: () => void;
  language: Language;
}

const FullCompatibilityReportModal: React.FC<FullCompatibilityReportModalProps> = ({ report, onClose, language }) => {
  const [isExporting, setIsExporting] = useState(false);
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);

  const handleShare = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: `Al-Ferasa AI: ${t('fullHarmonyReportTitle', language)}`,
                text: `${t('harmonyScore', language)}: ${report.harmonyScore}%\n\n${report.synthesis}`,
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

      const checkPageBreak = (neededHeight: number) => {
        if (y + neededHeight > pdf.internal.pageSize.getHeight() - MARGIN) {
          pdf.addPage();
          y = MARGIN;
        }
      };

      const addTitle = (text: string) => {
        checkPageBreak(40);
        pdf.setFont("Helvetica", "bold");
        pdf.setFontSize(22);
        pdf.text(text, pageWidth / 2, y, { align: 'center' });
        y += 40;
      };

      const addHeading1 = (text: string) => {
        y += 10;
        checkPageBreak(30);
        pdf.setFont("Helvetica", "bold");
        pdf.setFontSize(16);
        pdf.text(text, MARGIN, y);
        y += 25;
      };

      const addHeading2 = (text: string) => {
        checkPageBreak(22);
        pdf.setFont("Helvetica", "bold");
        pdf.setFontSize(12);
        pdf.text(text, MARGIN, y);
        y += 20;
      };

      const addBodyText = (text: string) => {
        pdf.setFont("Helvetica", "normal");
        pdf.setFontSize(10);
        const lines = pdf.splitTextToSize(text, MAX_WIDTH);
        checkPageBreak(lines.length * 12 + 10);
        pdf.text(lines, MARGIN, y);
        y += lines.length * 12 + 10;
      };

      // --- PDF Content Generation ---
      addTitle(t('fullHarmonyReportTitle', language));
      pdf.setFontSize(12);
      pdf.text(`${t('harmonyScore', language)}: ${report.harmonyScore}%`, pageWidth / 2, y, { align: 'center' });
      y += 40;

      addHeading1(t('sectionSynthesis', language));
      addBodyText(report.synthesis);

      addHeading1(t('sectionPersonOneAnalysis', language));
      addBodyText(report.personOneAnalysis.analysis);

      addHeading1(t('sectionPersonTwoAnalysis', language));
      addBodyText(report.personTwoAnalysis.analysis);

      addHeading1(t('sectionRelationalDynamics', language));
      addHeading2(t('subSectionCommunication', language));
      addBodyText(report.relationalDynamics.communicationStyle);
      addHeading2(t('subSectionEmotionalResonance', language));
      addBodyText(report.relationalDynamics.emotionalResonance);
      addHeading2(t('subSectionConflictResolution', language));
      addBodyText(report.relationalDynamics.conflictResolution);

      addHeading1(t('sectionLongTermPotential', language));
      addBodyText(report.longTermPotential);
      
      addHeading1(t('sectionClosingThoughts', language));
      addBodyText(report.closingThoughts);

      pdf.save(`al-ferasa-harmony-report-${new Date().toISOString().split('T')[0]}.pdf`);

    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setIsExporting(false);
    }
  };


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content-full-compat"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="full-compatibility-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-compat">
          <h2 id="full-compatibility-title">{t('fullHarmonyReportTitle', language)}</h2>
          <div>
            <button type="button" onClick={handleShare} className="btn btn-secondary" style={{ marginRight: '1rem' }} aria-label={t('ariaShare', language)}>
              <ShareIcon style={{width: '1.25rem', height: '1.25rem'}} aria-hidden="true" />
            </button>
            <button type="button" onClick={handleExport} disabled={isExporting} className="btn btn-secondary">
              <DownloadIcon style={{width: '1.25rem', height: '1.25rem'}} aria-hidden="true" />
              {isExporting ? t('downloadingPDF', language) : t('downloadAsPDF', language)}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{marginLeft: '1rem', padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}} aria-label={t('ariaClose', language)}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        <div className="modal-body-full-compat">
            <div className="harmony-score-container-full">
                <div className="harmony-score-full">{report.harmonyScore}%</div>
                <div className="harmony-score-label-full">{t('harmonyScore', language)}</div>
            </div>

            <div className="report-section">
                <h3>{t('sectionSynthesis', language)}</h3>
                <p>{report.synthesis}</p>
            </div>
            
            <div className="report-section">
                <h3>{t('sectionPersonOneAnalysis', language)}</h3>
                <p>{report.personOneAnalysis.analysis}</p>
            </div>

            <div className="report-section">
                <h3>{t('sectionPersonTwoAnalysis', language)}</h3>
                <p>{report.personTwoAnalysis.analysis}</p>
            </div>

            <div className="report-section">
                <h3>{t('sectionRelationalDynamics', language)}</h3>
                <h4>{t('subSectionCommunication', language)}</h4>
                <p>{report.relationalDynamics.communicationStyle}</p>
                <h4>{t('subSectionEmotionalResonance', language)}</h4>
                <p>{report.relationalDynamics.emotionalResonance}</p>
                <h4>{t('subSectionConflictResolution', language)}</h4>
                <p>{report.relationalDynamics.conflictResolution}</p>
            </div>

             <div className="report-section">
                <h3>{t('sectionLongTermPotential', language)}</h3>
                <p>{report.longTermPotential}</p>
            </div>

            <div className="report-section">
                <h3>{t('sectionClosingThoughts', language)}</h3>
                <p>{report.closingThoughts}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FullCompatibilityReportModal;
