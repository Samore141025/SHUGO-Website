import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { useScrollThreshold } from '../hooks/useParallax';

export function StickyCta() {
  const visible = useScrollThreshold(420);
  const location = useLocation();

  if (!visible || location.pathname === '/lab') return null;

  return (
    <Link
      to="/lab"
      data-cursor="action"
      data-cursor-label="LAB"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 'var(--z-sticky)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 14px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--primary)',
        background: 'var(--surface-elevated)',
        color: 'var(--text)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.76rem',
        fontWeight: 600,
        boxShadow: 'var(--shadow-glow)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: 'var(--sem-verified)',
        }}
      />
      <span>[ {siteConfig.projectStatus.stickyCtaText} ]</span>
    </Link>
  );
}
