
import React, { useState, useEffect } from 'react';
import { CodeBracketIcon } from './icons';
import { useDialogA11y } from '../hooks/useDialogA11y';

interface DeveloperDocsModalProps {
  onClose: () => void;
}

/**
 * A simple, dependency-free markdown parser to convert markdown text to React nodes.
 * Supports h2, h3, unordered lists, bold, inline code, and code blocks.
 * @param markdown The raw markdown string.
 * @returns An array of React nodes.
 */
const parseMarkdown = (markdown: string): React.ReactNode[] => {
  const lines = markdown.split('\n');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBlockContent: string[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(<ul key={`ul-${elements.length}`}>{listItems}</ul>);
      listItems = [];
    }
    inList = false;
  };
  
  const parseInline = (line: string): React.ReactNode => {
      // Bold, inline code
      const parts = line.split(/(\*\*.*?\*\*|`.*?`)/g);
      return parts.map((part, index) => {
          if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={index}>{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('`') && part.endsWith('`')) {
              return <code key={index} className="inline-code">{part.slice(1, -1)}</code>;
          }
          return part;
      });
  };

  lines.forEach((line, index) => {
    // Code blocks
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        flushList();
        elements.push(<pre key={`pre-${index}`}><code className="code-block">{codeBlockContent.join('\n')}</code></pre>);
        codeBlockContent = [];
      }
      inCodeBlock = !inCodeBlock;
      return;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      return;
    }
    
    // Headings
    if (line.startsWith('## ')) {
      flushList();
      elements.push(<h3 key={index}>{line.substring(3)}</h3>);
      return;
    }
    if (line.startsWith('# ')) {
      flushList();
      elements.push(<h2 key={index}>{line.substring(2)}</h2>);
      return;
    }
    
    // Lists
    if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) {
            inList = true;
        }
        listItems.push(<li key={index}>{parseInline(line.substring(2))}</li>);
        return;
    }

    // Paragraphs
    flushList();
    if (line.trim() !== '') {
      elements.push(<p key={index}>{parseInline(line)}</p>);
    }
  });
  
  flushList(); // Make sure any trailing list is added

  return elements;
};

const DeveloperDocsModal: React.FC<DeveloperDocsModalProps> = ({ onClose }) => {
  const dialogRef = useDialogA11y<HTMLDivElement>(onClose);
  const [content, setContent] = useState<React.ReactNode[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const response = await fetch('/Developer_Docs.md');
        if (!response.ok) {
          throw new Error(`Failed to load docs: ${response.statusText}`);
        }
        const markdown = await response.text();
        setContent(parseMarkdown(markdown));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDocs();
  }, []);

  return (
    <>
      <style>{`
        .modal-overlay {
          position: fixed; inset: 0; background-color: rgba(10, 5, 20, 0.8);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 50;
          display: flex; align-items: center; justify-content: center;
          padding: 1rem; animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .modal-content-docs {
          background: rgba(18, 16, 32, 0.8); border: 1px solid var(--color-border);
          border-radius: 1.25rem; padding: 2rem; width: 100%; max-width: 56rem;
          max-height: 90vh; overflow-y: auto;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          animation: slide-in-down-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          color: var(--color-text-dim);
        }
        .modal-header-docs {
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 1px solid var(--color-border); padding-bottom: 1rem; margin-bottom: 1.5rem;
        }
        .modal-header-docs h2 {
          color: var(--color-text); margin: 0; display: flex; align-items: center; gap: 0.75rem;
        }
        .docs-body h2 { 
            font-size: 1.75rem; color: var(--color-text); border-bottom: 1px solid var(--color-border);
            padding-bottom: 0.5rem; margin: 2rem 0 1rem;
        }
        .docs-body h3 { 
            font-size: 1.25rem; color: var(--accent-primary); margin: 1.75rem 0 1rem;
        }
        .docs-body p { line-height: 1.7; margin-bottom: 1rem; }
        .docs-body ul { padding-left: 1.5rem; margin-bottom: 1rem; }
        .docs-body li { margin-bottom: 0.5rem; }
        .docs-body strong { color: var(--color-text); font-weight: 600; }
        .docs-body .inline-code {
          background-color: rgba(173, 137, 255, 0.15);
          color: var(--accent-primary);
          padding: 0.15em 0.3em;
          border-radius: 4px;
          font-family: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;
          font-size: 0.9em;
        }
        .docs-body pre {
          background-color: #1a1a2e;
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          border: 1px solid rgba(173, 137, 255, 0.2);
        }
        .docs-body .code-block {
          font-family: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;
          font-size: 0.875rem;
          color: var(--color-text);
        }
        .modal-content-docs :focus-visible {
          outline: 2px solid var(--gold-soft, #ecd7a4);
          outline-offset: 2px;
        }
        .modal-content-docs:focus { outline: none; }
        @media (prefers-reduced-motion: reduce) {
          .modal-overlay, .modal-content-docs { animation: none; }
        }
      `}</style>
      <div className="modal-overlay" onClick={onClose}>
        <div
          className="modal-content-docs"
          onClick={(e) => e.stopPropagation()}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="developer-docs-title"
        >
          <div className="modal-header-docs">
            <h2 id="developer-docs-title"><CodeBracketIcon style={{ width: '1.75rem', height: '1.75rem' }} /> Developer Docs</h2>
            <button type="button" onClick={onClose} className="btn-secondary" aria-label="Close" style={{padding: '0.5rem', borderRadius: '99px', border: 'none', background: 'rgba(255,255,255,0.1)'}}>
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '1.25rem', height: '1.25rem'}}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="docs-body">
            {isLoading && <p>Loading documentation...</p>}
            {error && <p style={{ color: '#F87171' }}>Error: {error}</p>}
            {content}
          </div>
        </div>
      </div>
    </>
  );
};

export default DeveloperDocsModal;
