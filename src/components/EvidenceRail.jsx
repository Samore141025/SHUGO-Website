import React from 'react';
import { siteConfig } from '../content/site.config';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = [
  'stage-ingest',
  'stage-normalize',
  'stage-detect',
  'stage-investigate',
  'stage-validate',
  'stage-assess',
  'stage-plan',
  'stage-gate',
  'stage-verify',
  'stage-audit',
];

export function EvidenceRail() {
  const activeId = useScrollSpy(SECTION_IDS);
  const activeIndex = Math.max(0, SECTION_IDS.indexOf(activeId));

  const jumpTo = (idx) => {
    const el = document.getElementById(SECTION_IDS[idx]);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Evidence trail pipeline progress"
      style={{
        position: 'fixed',
        right: '14px',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 'var(--z-rail)',
        display: 'none',
      }}
      className="shugo-evidence-rail"
    >
      <style>{`
        @media (min-width: 1280px) {
          .shugo-evidence-rail { display: flex !important; flex-direction: column; gap: 6px; padding: 10px 8px; border-radius: 10px; background: color-mix(in srgb, var(--surface) 95%, transparent); border: 1px solid var(--border); box-shadow: var(--shadow-sm); }
        }
      `}</style>
      {siteConfig.pipelineStages.map((stage, idx) => {
        const lit = idx <= activeIndex;
        const current = idx === activeIndex;
        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => jumpTo(idx)}
            title={`${stage.step} · ${stage.label}: ${stage.short}`}
            data-cursor-label={stage.label.toUpperCase()}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'transparent',
              border: 'none',
              padding: '2px 4px',
              cursor: 'pointer',
              textAlign: 'left',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              color: current ? 'var(--primary)' : lit ? 'var(--text)' : 'var(--text-soft)',
              opacity: lit ? 1 : 0.55,
            }}
          >
            <span
              style={{
                width: current ? 9 : 6,
                height: current ? 9 : 6,
                borderRadius: '50%',
                background: current ? 'var(--primary)' : lit ? 'var(--sem-verified)' : 'var(--border-strong)',
                boxShadow: current ? '0 0 8px var(--primary)' : 'none',
                flexShrink: 0,
              }}
            />
            <span>{stage.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
