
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
        element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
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
      >
        <h4>{currentStep.title}</h4>
        <p>{currentStep.content}</p>
        <div className="tour-navigation">
          <button onClick={onClose} className="tour-skip-btn">{t('tourSkip', language)}</button>
          <div className="tour-step-buttons">
            {currentStepIndex > 0 && (
              <button onClick={onPrev} className="btn btn-secondary">{t('tourPrev', language)}</button>
            )}
            <button onClick={onNext} className="btn btn-primary">
              {currentStepIndex === steps.length - 1 ? t('tourFinish', language) : t('tourNext', language)}
            </button>
          </div>
        </div>
        <div className="tour-step-counter">
          {currentStepIndex + 1} / {steps.length}
        </div>
      </div>
    </div>
  );
};

export default OnboardingTour;
