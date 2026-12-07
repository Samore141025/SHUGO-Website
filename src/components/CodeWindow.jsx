import React, { useState } from 'react';
import { IconCheck, IconCopy } from './Icons';

export function CodeWindow({ title = 'shugo-terminal', code = '', copyable = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      data-cursor="code"
      style={{
        background: 'var(--surface-code)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-soft)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-flex', gap: '5px' }} aria-hidden="true">
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#D64545' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#E0A100' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#1FA67A' }} />
          </span>
          <span>{title}</span>
        </div>

        {copyable && (
          <button
            type="button"
            onClick={handleCopy}
            data-cursor-label="COPY"
            aria-label={`Copy ${title}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              padding: '3px 8px',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: copied ? 'var(--sem-verified-text)' : 'var(--text-muted)',
            }}
          >
            {copied ? <IconCheck /> : <IconCopy />}
            <span>{copied ? 'COPIED' : 'COPY'}</span>
          </button>
        )}
      </div>
      <pre
        style={{
          margin: 0,
          padding: '16px',
          overflowX: 'auto',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.84rem',
          lineHeight: 1.6,
          color: 'var(--text)',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
