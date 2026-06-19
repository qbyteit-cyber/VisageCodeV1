import React from 'react';
import { t } from '../lib/translations';
import type { Language } from '../types';

type LegalSection = {
  heading: string;
  body: React.ReactNode;
};

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  onNavigateHome: (event?: React.MouseEvent<HTMLAnchorElement>) => void;
  language: Language;
}

const LegalPage: React.FC<LegalPageProps> = ({ title, sections, onNavigateHome, language }) => {
  return (
    <div className="screen-center" style={{ padding: '3rem 1.5rem', alignItems: 'stretch' }}>
      <main style={{ width: '100%', maxWidth: '840px', margin: '0 auto', color: 'var(--color-text)', lineHeight: 1.6, textAlign: 'left' }}>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome(event);
          }}
          style={{
            color: 'var(--accent-primary)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            marginBottom: '1rem'
          }}
        >
          <span style={{ fontSize: '1rem', lineHeight: 1 }}>←</span>
          {t('reportBackToHome', language)}
        </a>

        <h1 style={{ marginBottom: '1.5rem', fontSize: '2rem', letterSpacing: '0.02em', textAlign: 'center' }}>{title}</h1>

        {sections.map((section) => (
          <section key={section.heading} style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '0.75rem', fontSize: '1.3rem', letterSpacing: '0.01em', textAlign: 'center' }}>{section.heading}</h2>
            <div style={{ color: 'var(--color-text-dim)', textAlign: 'left', margin: '0 auto', maxWidth: '800px' }}>
              {section.body}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default LegalPage;
