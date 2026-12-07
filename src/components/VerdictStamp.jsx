import React from 'react';

const STAMP_MAP = {
  VERIFIED: {
    color: 'var(--sem-verified-text)',
    bg: 'var(--sem-verified-bg)',
    border: 'var(--sem-verified)',
    symbol: '✓',
  },
  BENIGN: {
    color: 'var(--sem-verified-text)',
    bg: 'var(--sem-verified-bg)',
    border: 'var(--sem-verified)',
    symbol: '○',
  },
  UNCERTAIN: {
    color: 'var(--sem-uncertain-text)',
    bg: 'var(--sem-uncertain-bg)',
    border: 'var(--sem-uncertain)',
    symbol: '?',
  },
  MALICIOUS: {
    color: 'var(--sem-malicious-text)',
    bg: 'var(--sem-malicious-bg)',
    border: 'var(--sem-malicious)',
    symbol: '!',
  },
};

export function VerdictStamp({ verdict = 'VERIFIED' }) {
  const cfg = STAMP_MAP[verdict] || STAMP_MAP.VERIFIED;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: '2px 8px',
        borderRadius: 'var(--radius-xs)',
        border: `1px solid ${cfg.border}`,
        background: cfg.bg,
        color: cfg.color,
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.07em',
        whiteSpace: 'nowrap',
      }}
    >
      <span aria-hidden="true">[{cfg.symbol}]</span>
      <span>{verdict}</span>
    </span>
  );
}
