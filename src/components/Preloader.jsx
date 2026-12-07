import React, { useEffect, useState } from 'react';
import { siteConfig } from '../content/site.config';
import { ShugoLogo } from './ShugoLogo';

const SESSION_KEY = 'shugo-preloader-seen';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (!siteConfig.featureFlags.enablePreloader) return false;
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      dismiss();
      return;
    }

    const total = siteConfig.pipelineStages.length;
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= total) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 65);

    const timer = setTimeout(() => {
      dismiss();
    }, 980);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [visible]);

  function dismiss() {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  const pct = Math.min(100, Math.round((step / siteConfig.pipelineStages.length) * 100));

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={dismiss}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-preloader)',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          background: 'var(--surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: 'var(--radius-md)',
          padding: '24px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <ShugoLogo size={32} />
          <button
            type="button"
            onClick={dismiss}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              cursor: 'pointer',
            }}
          >
            [ SKIP ]
          </button>
        </div>

        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--primary)', marginBottom: '10px' }}>
          $ shugo boot --pipeline=10-stage --trust=none
        </div>

        <div
          style={{
            height: '6px',
            background: 'var(--surface-code)',
            borderRadius: '99px',
            overflow: 'hidden',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'var(--primary)',
              transition: 'width 80ms linear',
            }}
          />
        </div>

        <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', minHeight: '20px' }}>
          {step < siteConfig.pipelineStages.length
            ? `> initializing stage ${siteConfig.pipelineStages[step]?.step}: ${siteConfig.pipelineStages[step]?.label}`
            : 'ALL AGENTS ONLINE · TRUST NOTHING · VERIFY EVERYTHING'}
        </div>
      </div>
    </div>
  );
}
