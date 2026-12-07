import React, { useEffect, useRef } from 'react';
import { useScrollThreshold } from '../hooks/useParallax';

export function BackToTop() {
  const visible = useScrollThreshold(320);
  const circleRef = useRef(null);

  const radius = 17;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (!visible) return;
    let rafPending = false;

    const updateProgress = () => {
      rafPending = false;
      if (!circleRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / docHeight)) : 0;
      circleRef.current.style.strokeDashoffset = String(circumference * (1 - progress));
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [visible, circumference]);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      data-cursor-label="TOP"
      style={{
        position: 'fixed',
        left: '20px',
        bottom: '20px',
        zIndex: 'var(--z-sticky)',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: 'none',
        background: 'var(--surface-elevated)',
        color: 'var(--text)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-sm)',
        padding: 0,
      }}
    >
      <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx="22" cy="22" r={radius} fill="none" stroke="var(--border)" strokeWidth="2.5" />
        <circle
          ref={circleRef}
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
        />
      </svg>
      <span className="mono" style={{ fontSize: '0.85rem', position: 'relative' }} aria-hidden="true">
        ↑
      </span>
    </button>
  );
}
