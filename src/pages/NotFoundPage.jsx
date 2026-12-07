import React from 'react';
import { BracketButton } from '../components/BracketButton';
import { PageMeta } from '../components/PageMeta';

export default function NotFoundPage({ onOpenTerminal }) {
  return (
    <div className="section">
      <PageMeta title="404 · Command Not Found" description="Route not found on SHUGO." />
      <div className="container" style={{ maxWidth: '680px' }}>
        <div
          style={{
            background: 'var(--surface-code)',
            border: '1px solid var(--sem-malicious)',
            borderRadius: 'var(--radius-md)',
            padding: '28px',
          }}
        >
          <div className="mono" style={{ color: 'var(--sem-malicious-text)', fontSize: '0.85rem', marginBottom: '8px' }}>
            EXIT CODE 127
          </div>
          <h1 style={{ fontSize: 'var(--text-2xl)' }}>bash: shugo: command not found</h1>
          <p>
            The requested route does not exist in this SOC console. Jump back to a verified path or type{' '}
            <code>verify</code> on your keyboard to launch the hidden console.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px' }}>
            <BracketButton to="/" variant="primary" cursorLabel="HOME">
              Return Home
            </BracketButton>
            <BracketButton to="/lab" variant="secondary" cursorLabel="LAB">
              Open Interactive Lab
            </BracketButton>
            <BracketButton onClick={onOpenTerminal} variant="secondary" cursorLabel="CONSOLE">
              Open Verify Console
            </BracketButton>
          </div>
        </div>
      </div>
    </div>
  );
}
