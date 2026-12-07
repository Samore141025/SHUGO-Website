import React from 'react';
import { siteConfig } from '../content/site.config';

export function StatusBadge({ compact = false }) {
  const { badgeText, shortLabel, isReleaseReady } = siteConfig.projectStatus;

  return (
    <span
      data-cursor="action"
      data-cursor-label="STATUS"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: compact ? '4px 10px' : '6px 12px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border-strong)',
        background: isReleaseReady ? 'var(--sem-verified-bg)' : 'var(--sem-uncertain-bg)',
        color: isReleaseReady ? 'var(--sem-verified-text)' : 'var(--sem-uncertain-text)',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        fontWeight: 600,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: isReleaseReady ? 'var(--sem-verified)' : 'var(--sem-uncertain)',
          boxShadow: isReleaseReady
            ? '0 0 8px var(--sem-verified)'
            : '0 0 8px var(--sem-uncertain)',
        }}
      />
      <span>{compact ? shortLabel : badgeText}</span>
    </span>
  );
}
