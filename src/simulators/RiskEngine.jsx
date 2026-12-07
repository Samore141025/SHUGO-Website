import React from 'react';
import { VerdictStamp } from '../components/VerdictStamp';

const SEVERITY_MAP = {
  low: { label: 'Low', factor: 0.25 },
  medium: { label: 'Medium', factor: 0.5 },
  high: { label: 'High', factor: 0.75 },
  critical: { label: 'Critical', factor: 1.0 },
};

const ASSET_MAP = {
  standard: { label: 'Standard', factor: 0.3 },
  important: { label: 'Important', factor: 0.6 },
  critical: { label: 'Critical', factor: 1.0 },
};

export function RiskEngine({ state, onChange }) {
  const sev = SEVERITY_MAP[state.severity] || SEVERITY_MAP.medium;
  const asset = ASSET_MAP[state.assetTier] || ASSET_MAP.important;
  const sourcesFactor = Math.min(1, state.independentSources / 3);
  const evidenceQuality = sourcesFactor * (state.corroborationStrength / 100);
  const uncertaintyPenalty = 1 - 0.3 * (state.uncertainty / 100);

  // Conceptual posture index (illustrative simulation — proprietary production calibration omitted)
  const rawScore = 0.34 * sev.factor + 0.32 * asset.factor + 0.34 * evidenceQuality;
  const posture = Math.min(1, rawScore * uncertaintyPenalty);
  const pct = Math.round(posture * 100);

  let band = 'MONITOR';
  let stamp = 'BENIGN';
  if (posture >= 0.7) {
    band = 'REMEDIATE / BLOCK';
    stamp = 'MALICIOUS';
  } else if (posture >= 0.4) {
    band = 'ESCALATE TO ANALYST';
    stamp = 'UNCERTAIN';
  }

  return (
    <section
      data-cursor="card"
      data-cursor-label="SIMULATOR"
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
            LAB-01 · CONCEPTUAL RISK POSTURE
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-lg)' }}>
            Uncertainty-Aware Triage Simulator
          </h3>
        </div>
        <VerdictStamp verdict={stamp} />
      </div>

      <p style={{ fontSize: 'var(--text-sm)', marginBottom: '16px' }}>
        Adjust signal severity, asset criticality, independent corroboration, and ambiguity. High uncertainty suppresses blind automation even when raw severity looks high.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '18px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
          <span className="mono">Signal Severity</span>
          <select
            value={state.severity}
            onChange={(e) => onChange({ ...state, severity: e.target.value })}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
            }}
          >
            {Object.entries(SEVERITY_MAP).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
          <span className="mono">Asset Criticality</span>
          <select
            value={state.assetTier}
            onChange={(e) => onChange({ ...state, assetTier: e.target.value })}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
            }}
          >
            {Object.entries(ASSET_MAP).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
          <span className="mono">Independent Sources: {state.independentSources}</span>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            value={state.independentSources}
            onChange={(e) => onChange({ ...state, independentSources: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
          <span className="mono">Signal Corroboration: {state.corroborationStrength}%</span>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={state.corroborationStrength}
            onChange={(e) => onChange({ ...state, corroborationStrength: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
          <span className="mono">Unresolved Uncertainty: {state.uncertainty}%</span>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={state.uncertainty}
            onChange={(e) => onChange({ ...state, uncertainty: Number(e.target.value) })}
          />
        </label>
      </div>

      <div
        style={{
          background: 'var(--surface-code)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          padding: '14px',
        }}
      >
        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '8px' }}>
          <span>Simulated Risk Posture: <strong>{pct}/100</strong></span>
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{band}</span>
        </div>
        <div style={{ height: '8px', background: 'var(--surface)', borderRadius: '99px', overflow: 'hidden', marginBottom: '12px' }}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background:
                posture >= 0.7
                  ? 'var(--sem-malicious)'
                  : posture >= 0.4
                    ? 'var(--sem-uncertain)'
                    : 'var(--sem-verified)',
              transition: 'width 180ms ease',
            }}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-soft)' }}>
          <div>&lt; 40 · MONITOR</div>
          <div style={{ textAlign: 'center' }}>40–69 · ESCALATE</div>
          <div style={{ textAlign: 'right' }}>≥ 70 · REMEDIATE</div>
        </div>
      </div>
    </section>
  );
}
