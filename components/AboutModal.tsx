import React from 'react';
import { BookOpenIcon, PrivacyIcon } from './icons';

interface AboutModalProps {
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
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
          background: rgba(25, 18, 51, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 1.25rem;
          padding: 2rem;
          width: 100%;
          max-width: 42rem;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-down-modal { from { opacity: 0; transform: translateY(-20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid var(--color-border);
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }
        .modal-section { 
            margin-bottom: 2rem; 
            color: var(--color-text-dim);
            line-height: 1.7;
        }
        .modal-section h3 { 
            color: var(--accent-primary); 
            margin-bottom: 1rem; 
            font-size: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        .modal-section p { margin-bottom: 1rem; }
        .modal-section ul { padding-left: 1.5rem; margin-top: 1rem; }
        .modal-section li { margin-bottom: 0.5rem; }

        .ethics-block { 
            font-size: 0.875rem; 
            color: var(--color-text-dimmer); 
            line-height: 1.6; 
            border-top: 1px solid var(--color-border); 
            padding-top: 1.5rem; 
            margin-bottom: 0;
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 style={{margin: 0}}>About Al-Ferasa</h2>
            <button onClick={onClose} className="btn-secondary" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="modal-body">
            <div className="modal-section">
                <h3>What is Al-Ferasa?</h3>
                <p>Al-Ferasa is the ancient Arabic art of physiognomy, or "face reading." It's based on the belief that a person's outer appearance, particularly their facial features, can offer insights into their inner character, personality, and potential.</p>
                <p>Originating in the Arabian Peninsula centuries ago, it was used not to judge, but to understand others better—to foster empathy, improve communication, and navigate social dynamics.</p>
            </div>
            
            <div className="modal-section">
                <h3>How Our AI Works</h3>
                <p>Our AI doesn't practice magic; it uses advanced technology to analyze facial landmarks with precision, blending ancient principles with modern observations.</p>
                 <ul>
                    <li><strong>Landmark Detection:</strong> The app identifies key points on your face—the corners of your eyes, the shape of your jaw, the arch of your brows.</li>
                    <li><strong>Proportional Analysis:</strong> It measures the relationships and ratios between these landmarks.</li>
                    <li><strong>AI Interpretation:</strong> It cross-references these patterns with a vast database of Al-Ferasa principles and modern behavioral science cues to generate a personalized, non-deterministic report.</li>
                </ul>
            </div>
            
            <div className="modal-section ethics-block">
                <h3 style={{ color: 'var(--color-text-dim)'}}>
                    <PrivacyIcon className="icon" />
                    Important Disclaimer
                </h3>
                <p>The readings provided by this app are for entertainment, self-reflection, and personal growth only. They are not scientific facts, medical diagnoses, or definitive statements about your personality. Treat these insights as a mirror for reflection, not a crystal ball for prediction. Keep what resonates, and discard what doesn't.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutModal;
