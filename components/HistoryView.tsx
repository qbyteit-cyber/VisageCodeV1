import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import type { HistoricalReport, Language } from '../types';
import { BookmarkIcon } from './icons';
import { t } from '../lib/translations';
import './HistoryView.css';

interface HistoryViewProps {
  onSelectReport: (report: HistoricalReport) => void;
  onBack: () => void;
  language: Language;
}

const MOBILE_VIRTUALIZATION_BREAKPOINT = 720;
const DEFAULT_ITEM_HEIGHT = 380; // Fallback height for a card when we cannot measure it.
const MOBILE_VIRTUALIZATION_OVERSCAN = 4;

interface SavedReadingCardProps {
  report: HistoricalReport;
  onSelectReport: (report: HistoricalReport) => void;
}

const SavedReadingCard: React.FC<SavedReadingCardProps> = React.memo(({ report, onSelectReport }) => {
  const dateLabel = useMemo(
    () =>
      new Date(report.date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    [report.date]
  );

  return (
    <button
      type="button"
      onClick={() => onSelectReport(report)}
      className="glass-panel history-card"
    >
      <img
        src={report.image}
        alt={`Reading from ${dateLabel}`}
        loading="lazy"
        decoding="async"
        className="history-card__image"
      />
      <p className="history-card__date">{dateLabel}</p>
    </button>
  );
});

SavedReadingCard.displayName = 'SavedReadingCard';

const HistoryView: React.FC<HistoryViewProps> = ({ onSelectReport, onBack, language }) => {
  const [savedReadings, setSavedReadings] = useState<HistoricalReport[]>([]);
  const [isVirtualized, setIsVirtualized] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);
  const [estimatedItemHeight, setEstimatedItemHeight] = useState(DEFAULT_ITEM_HEIGHT);
  const scrollParentRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);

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

  useEffect(() => {
    const node = scrollParentRef.current;
    if (!node) return;

    const measure = () => {
      const width = node.clientWidth || window.innerWidth;
      const height = node.clientHeight || window.innerHeight;
      setViewportHeight(height);
      setIsVirtualized(width < MOBILE_VIRTUALIZATION_BREAKPOINT);

      // On mobile, card height ≈ container width (square image) + text + padding.
      const nextEstimatedHeight = Math.max(DEFAULT_ITEM_HEIGHT, width + 80);
      setEstimatedItemHeight(nextEstimatedHeight);
    };

    measure();

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    resizeObserver?.observe(node);
    window.addEventListener('resize', measure);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [savedReadings.length]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleScroll = useCallback(() => {
    if (!isVirtualized) return;
    const node = scrollParentRef.current;
    if (!node) return;
    const nextTop = node.scrollTop;
    if (scrollRafRef.current) {
      cancelAnimationFrame(scrollRafRef.current);
    }
    scrollRafRef.current = requestAnimationFrame(() => setScrollTop(nextTop));
  }, [isVirtualized]);

  const totalItems = savedReadings.length;
  const startIndex = isVirtualized
    ? Math.max(0, Math.floor(scrollTop / estimatedItemHeight) - MOBILE_VIRTUALIZATION_OVERSCAN)
    : 0;
  const endIndex = isVirtualized
    ? Math.min(
        totalItems,
        Math.ceil((scrollTop + viewportHeight) / estimatedItemHeight) + MOBILE_VIRTUALIZATION_OVERSCAN
      )
    : totalItems;
  const topPadding = isVirtualized ? startIndex * estimatedItemHeight : 0;
  const bottomPadding = isVirtualized ? Math.max(0, (totalItems - endIndex) * estimatedItemHeight) : 0;

  const visibleReadings = useMemo(
    () => (isVirtualized ? savedReadings.slice(startIndex, endIndex) : savedReadings),
    [savedReadings, isVirtualized, startIndex, endIndex]
  );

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
        <div
          ref={scrollParentRef}
          className={`history-scroll-container ${isVirtualized ? '' : 'history-scroll-container--static'}`}
          onScroll={isVirtualized ? handleScroll : undefined}
        >
          <div
            className={`history-grid ${isVirtualized ? 'history-grid--virtualized' : ''}`}
            style={isVirtualized ? { paddingTop: topPadding, paddingBottom: bottomPadding } : undefined}
          >
            {visibleReadings.map((report) => (
              <SavedReadingCard key={report.date} report={report} onSelectReport={onSelectReport} />
            ))}
          </div>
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
