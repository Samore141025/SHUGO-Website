import React from 'react';
import { VerdictStamp } from '../components/VerdictStamp';

export function ProvenanceDemo({ sharedMode, onToggle }) {
  const agents = sharedMode
    ? [
        { name: 'Signal Triage', source: 'auth-gw-01:log#8841' },
        { name: 'Context Investigator', source: 'auth-gw-01:log#8841' },
        { name: 'Network Scout', source: 'auth-gw-01:log#8841' },
      ]
    : [
        { name: 'Signal Triage', source: 'auth-gw-01:log#8841' },
        { name: 'Context Investigator', source: 'idp-audit-02:evt#1930' },
        { name: 'Network Scout', source: 'edr-sensor-07:flow#5504' },
      ];

  const uniqueSources = new Set(agents.map((a) => a.source)).size;
  const effectiveTrust = Math.round((Math.min(1, uniqueSources / 3) * 0.9) * 100);

  return (
    <section
      data-cursor="card"
      data-cursor-label="PROVENANCE"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-md)',
        padding: '22px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
        <div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
            LAB-02 · ECHO-CHAMBER GUARD
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-lg)' }}>
            {sharedMode
              ? '3 agents agreeing = 1 source'
              : '3 agents · 3 independent sources'}
          </h3>
        </div>
        <VerdictStamp verdict={sharedMode ? 'UNCERTAIN' : 'VERIFIED'} />
      </div>

      <p style={{ fontSize: 'var(--text-sm)', marginBottom: '14px' }}>
        Toggle whether three specialist agents are citing the exact same upstream event or corroborating from genuinely independent telemetry streams.
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => onToggle(true)}
          data-cursor-label="ECHO"
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: `1px solid ${sharedMode ? 'var(--sem-uncertain)' : 'var(--border-strong)'}`,
            background: sharedMode ? 'var(--sem-uncertain-bg)' : 'var(--bg)',
            color: sharedMode ? 'var(--sem-uncertain-text)' : 'var(--text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          [ Shared Upstream Source ]
        </button>

        <button
          type="button"
          onClick={() => onToggle(false)}
          data-cursor-label="INDEPENDENT"
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: `1px solid ${!sharedMode ? 'var(--sem-verified)' : 'var(--border-strong)'}`,
            background: !sharedMode ? 'var(--sem-verified-bg)' : 'var(--bg)',
            color: !sharedMode ? 'var(--sem-verified-text)' : 'var(--text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          [ Independent Sources ]
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '10px', marginBottom: '14px' }}>
        {agents.map((a) => (
          <div
            key={a.name}
            style={{
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--surface-code)',
              border: '1px solid var(--border)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
            }}
          >
            <div style={{ color: 'var(--primary)', marginBottom: '4px' }}>{a.name}</div>
            <div style={{ color: 'var(--text)' }}>cite: {a.source}</div>
          </div>
        ))}
      </div>

      <div
        className="mono"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 14px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--surface-code)',
          border: '1px solid var(--border)',
          fontSize: '0.8rem',
        }}
      >
        <span>Raw Agent Votes: <strong>3</strong></span>
        <span>Independent Sources: <strong>{uniqueSources}</strong></span>
        <span>Effective Evidence Weight: <strong>{effectiveTrust}%</strong></span>
      </div>
    </section>
  );
}
