
import React, { useEffect, useState, useLayoutEffect, useRef } from 'react';
import type { Language } from '../types';
import { t } from '../lib/translations';
import './OnboardingTour.css';

export interface TourStep {
  selector: string;
  title: string;
  content: string;
  requiresAppState?: any; 
}

interface OnboardingTourProps {
  isOpen: boolean;
  steps: TourStep[];
  currentStepIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
  language: Language;
}

interface ElementRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const OnboardingTour: React.FC<OnboardingTourProps> = ({
  isOpen,
  steps,
  currentStepIndex,
  onNext,
  onPrev,
  onClose,
  language,
}) => {
  const [targetRect, setTargetRect] = useState<ElementRect | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  // Track which step we've already moved focus to, so a resize/reposition of the
  // SAME step doesn't steal focus back to the tooltip mid-interaction.
  const focusedStepRef = useRef<number | null>(null);

  const currentStep = steps[currentStepIndex];

  useLayoutEffect(() => {
    if (!isOpen || !currentStep) {
      setTargetRect(null);
      return;
    }

    const updatePosition = () => {
      const element = document.querySelector(currentStep.selector) as HTMLElement;
      if (element) {
        const rect = element.getBoundingClientRect();
        setTargetRect({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center', inline: 'center' });
      } else {
        // If element is not found, maybe it's on another screen. Wait and retry.
        // This is a simple retry mechanism.
        setTimeout(updatePosition, 100);
      }
    };

    // Delay to allow screen transitions
    const timer = setTimeout(updatePosition, 150);
    
    window.addEventListener('resize', updatePosition);

    return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, currentStep, currentStepIndex]);

  // Keyboard: trap Tab inside the tooltip and close on Escape. Bound to document
  // (not the tooltip node) so a stray Tab still recovers focus even if it lands
  // outside the tooltip, and Escape works from anywhere. We yield to any higher
  // dialog layered on top (the consent gate the tour opens at the camera step) so
  // we never steal its focus.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const tooltip = tooltipRef.current;
      if (!tooltip) return;
      const active = document.activeElement as HTMLElement | null;
      const activeDialog = active?.closest('[role="dialog"]');
      if (activeDialog && activeDialog !== tooltip) return; // another modal owns focus

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = (Array.from(
        tooltip.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      ) as HTMLElement[]).filter((el) => el.getClientRects().length > 0);
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey) {
        if (active === first || active === tooltip || !tooltip.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !tooltip.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Move focus into the tooltip when it first appears and on every step change, so
  // keyboard focus follows the tour and screen readers announce each step (the
  // tooltip is a labelled role="dialog"). Guarded so a resize won't re-steal focus.
  useEffect(() => {
    if (!isOpen) {
      focusedStepRef.current = null;
      return;
    }
    if (!targetRect || focusedStepRef.current === currentStepIndex) return;
    focusedStepRef.current = currentStepIndex;
    tooltipRef.current?.focus({ preventScroll: true });
  }, [isOpen, targetRect, currentStepIndex]);

  if (!isOpen || !targetRect) {
    return null;
  }

  const tooltipStyle: React.CSSProperties = {};
  const tooltipOnTop = targetRect.top > window.innerHeight / 2;

  if (tooltipOnTop) {
    tooltipStyle.bottom = `${window.innerHeight - targetRect.top + 16}px`;
  } else {
    tooltipStyle.top = `${targetRect.top + targetRect.height + 16}px`;
  }
  
  tooltipStyle.left = `max(16px, min(calc(100vw - 16px - var(--tooltip-width)), ${targetRect.left + targetRect.width / 2 - 150}px))`;


  return (
    <div className="tour-overlay">
      <div
        className="tour-highlight"
        style={{
          width: targetRect.width + 16,
          height: targetRect.height + 16,
          top: targetRect.top - 8,
          left: targetRect.left - 8,
        }}
      />
      <div
        ref={tooltipRef}
        className={`tour-tooltip ${tooltipOnTop ? 'on-top' : 'on-bottom'}`}
        style={tooltipStyle}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-content"
        tabIndex={-1}
      >
        <h4 id="tour-title">{currentStep.title}</h4>
        {/* aria-live so each step's instructions are announced on Next/Prev, even
            when focus is already inside the (already-open) dialog. */}
        <p id="tour-content" aria-live="polite">{currentStep.content}</p>
        <div className="tour-navigation">
          <button type="button" onClick={onClose} className="tour-skip-btn">{t('tourSkip', language)}</button>
          <div className="tour-step-buttons">
            {currentStepIndex > 0 && (
              <button type="button" onClick={onPrev} className="btn btn-secondary">{t('tourPrev', language)}</button>
            )}
            <button type="button" onClick={onNext} className="btn btn-primary">
              {currentStepIndex === steps.length - 1 ? t('tourFinish', language) : t('tourNext', language)}
            </button>
          </div>
        </div>
        <div
          className="tour-step-counter"
          aria-label={t('tourStepProgress', language)
            .replace('{current}', String(currentStepIndex + 1))
            .replace('{total}', String(steps.length))}
        >
          {currentStepIndex + 1} / {steps.length}
        </div>
      </div>
    </div>
  );
};

export default OnboardingTour;
