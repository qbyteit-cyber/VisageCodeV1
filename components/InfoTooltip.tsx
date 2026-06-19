
import React, { useState, useLayoutEffect, useRef } from 'react';
import { t } from '../lib/translations';
import type { Language } from '../types';
import './InfoTooltip.css';

interface InfoTooltipProps {
  title: string;
  description: string;
  /** Optional model-cited face traits that drove this score. */
  evidence?: string;
  /** True when the score has been refined by the user's TIPI self-check. */
  refinedByCheck?: boolean;
  /** Used to localize the "Why this score" / "Refined by your check" labels. */
  language: Language;
  targetElement: HTMLElement | null;
  onClose: () => void;
}

const InfoTooltip: React.FC<InfoTooltipProps> = ({ title, description, evidence, refinedByCheck, language, targetElement, onClose }) => {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!targetElement || !tooltipRef.current) return;

    const targetRect = targetElement.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const spaceAbove = targetRect.top;
    const spaceBelow = window.innerHeight - targetRect.bottom;

    let top = 0;
    if (spaceBelow > tooltipRect.height + 20) {
      // Position below
      top = targetRect.bottom + 8;
    } else if (spaceAbove > tooltipRect.height + 20) {
      // Position above
      top = targetRect.top - tooltipRect.height - 8;
    } else {
      // Default to below if no space
      top = targetRect.bottom + 8;
    }

    let left = targetRect.left + (targetRect.width / 2) - (tooltipRect.width / 2);

    // Adjust for screen edges
    if (left < 16) {
      left = 16;
    } else if (left + tooltipRect.width > window.innerWidth - 16) {
      left = window.innerWidth - 16 - tooltipRect.width;
    }

    setPosition({ top, left });
  }, [targetElement]);

  // Effect to handle clicks outside the tooltip
  useLayoutEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node) && targetElement && !targetElement.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose, targetElement]);

  if (!targetElement) return null;

  return (
    <div className="tooltip-overlay" onClick={onClose}>
      <div
        ref={tooltipRef}
        className="tooltip-content glass-panel"
        style={{ top: position.top, left: position.left }}
        onClick={(e) => e.stopPropagation()}
      >
        <h4>{title}</h4>
        <p>{description}</p>
        {evidence?.trim() && (
          <p className="tooltip-evidence">
            <span className="tooltip-evidence-label">{t('tooltipWhyThisScore', language)}</span> {evidence}
          </p>
        )}
        {refinedByCheck && (
          <p className="tooltip-refined">{t('tooltipRefinedByCheck', language)}</p>
        )}
      </div>
    </div>
  );
};

export default InfoTooltip;