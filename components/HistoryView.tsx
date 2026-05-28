import React, { useState, useEffect } from 'react';
import type { HistoricalReport, Language } from '../types';
import { BookmarkIcon } from './icons';
import { t } from '../lib/translations';

interface HistoryViewProps {
  onSelectReport: (report: HistoricalReport) => void;
  onBack: () => void;
  language: Language;
}

const HistoryView: React.FC<HistoryViewProps> = ({ onSelectReport, onBack, language }) => {
  const [savedReadings, setSavedReadings] = useState<HistoricalReport[]>([]);

  useEffect(() => {
    try {
      const savedReadingsRaw = localStorage.getItem('alferasaHistory');
      if (savedReadingsRaw) {
        setSavedReadings(JSON.parse(savedReadingsRaw));
      }
    } catch (e) {
      console.error("Failed to load saved readings:", e);
    }
  }, []);

  const handleClearHistory = () => {
    if (window.confirm(t('clearHistoryConfirmation', language))) {
      try {
        localStorage.removeItem('alferasaHistory');
        setSavedReadings([]);
      } catch (e) {
        console.error("Failed to clear history:", e);
        alert(t('clearHistoryError', language));
      }
    }
  };

  return (
    <div className="animate-fade-in-scale" style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <BookmarkIcon style={{ width: '2.5rem', height: '2.5rem' }} />
          {t('historyTitle', language)}
        </h1>
        <p style={{ color: 'var(--color-text-dim)', maxWidth: '500px', margin: '0.5rem auto 0' }}>
          {t('historySubtitle', language)}
        </p>
      </div>

      {savedReadings.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1.5rem',
        }}>
          {savedReadings.map((report) => (
            <div
              key={report.date}
              onClick={() => onSelectReport(report)}
              className="glass-panel"
              style={{
                padding: '1rem',
                cursor: 'pointer',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 12px 32px 0 rgba(0, 0, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.37)';
              }}
            >
              <img
                src={report.image}
                alt={`Reading from ${new Date(report.date).toLocaleDateString()}`}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', borderRadius: '0.75rem', marginBottom: '1rem', aspectRatio: '1 / 1', objectFit: 'cover' }}
              />
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-dim)', textAlign: 'center', margin: 0, fontWeight: 500 }}>
                {new Date(report.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: 'var(--color-text-dim)' }}>
          <p>{t('historyEmpty', language)}</p>
          <p>{t('historyEmptyNote', language)}</p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem' }}>
        <button onClick={onBack} className="btn btn-secondary">
          {t('historyBackToHome', language)}
        </button>
        {savedReadings.length > 0 && (
          <button onClick={handleClearHistory} className="btn btn-secondary btn-danger-outline">
            {t('clearHistoryButton', language)}
          </button>
        )}
      </div>
    </div>
  );
};

export default HistoryView;
