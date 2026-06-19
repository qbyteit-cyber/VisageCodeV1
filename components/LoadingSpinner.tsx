
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div style={{
      width: '6rem',
      height: '6rem',
      position: 'relative'
    }}>
      <svg className="ls-ring" viewBox="0 0 100 100" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        transform: 'rotate(0deg)',
        animation: 'spin 1.5s linear infinite'
      }}>
        <defs>
          <linearGradient id="celestialGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-secondary)" />
            <stop offset="100%" stopColor="var(--accent-primary)" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="45" stroke="url(#celestialGold)" strokeWidth="4" fill="none" strokeDasharray="200 80" />
      </svg>
      <svg className="ls-ring2" viewBox="0 0 100 100" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        transform: 'rotate(0deg)',
        animation: 'spin-reverse 2s linear infinite',
        opacity: 0.5
      }}>
        <circle cx="50" cy="50" r="35" stroke="rgba(217, 178, 95, 0.45)" strokeWidth="2" fill="none" strokeDasharray="10 20" />
      </svg>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        /* Reduced-motion: don't spin. Show one calm, complete gold ring (the
           '...' loading copy beside it carries the "in progress" meaning). */
        @media (prefers-reduced-motion: reduce) {
          .ls-ring, .ls-ring2 { animation: none !important; }
          .ls-ring circle { stroke-dasharray: none; }
          .ls-ring2 { display: none; }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
