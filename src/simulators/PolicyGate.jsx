import React from 'react';
import { actionOptions } from '../content/scenarios';
import { VerdictStamp } from '../components/VerdictStamp';

function evaluatePolicy(p) {
  if (!p.wellFormedOutput || !p.subsystemHealthy) {
    return {
      decision: 'ESCALATE',
      stamp: 'UNCERTAIN',
      rule: 'RULE-FAILSAFE-01: Malformed model output or degraded AI subsystem forces deterministic human escalation.',
    };
  }
  if (!p.inAllowlist || p.action === 'wipe_host_disk') {
    return {
      decision: 'REJECT',
      stamp: 'MALICIOUS',
      rule: 'RULE-ALLOWLIST-02: Proposed action is outside the restricted containment allowlist.',
    };
  }
  if (p.independentSources < 2 || p.hasContradiction) {
    return {
      decision: 'REJECT / GATHER EVIDENCE',
      stamp: 'UNCERTAIN',
      rule: 'RULE-CORROBORATION-03: Single-source claims or unresolved benign contradictions cannot auto-execute.',
    };
  }
  if (p.criticalAsset || !p.reversible || p.serviceImpact === 'high') {
    return {
      decision: 'ESCALATE (HUMAN APPROVAL)',
      stamp: 'UNCERTAIN',
      rule: 'RULE-BLAST-RADIUS-04: Critical asset, irreversible operation, or high service impact requires operator sign-off.',
    };
  }
  return {
    decision: 'APPROVE (SCOPED EXECUTION)',
    stamp: 'VERIFIED',
    rule: 'RULE-ALLOW-05: Allowlisted, reversible, low-impact proposal backed by ≥2 independent sources.',
  };
}

export function PolicyGate({ state, onChange }) {
  const result = evaluatePolicy(state);

  const toggle = (key) => onChange({ ...state, [key]: !state[key] });

  return (
    <section
      data-cursor="card"
      data-cursor-label="POLICY GATE"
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
            LAB-03 · DETERMINISTIC POLICY GATE
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-lg)' }}>
            Rule-Bound Authorization Boundary (Not AI)
          </h3>
        </div>
        <VerdictStamp verdict={result.stamp} />
      </div>

      <p style={{ fontSize: 'var(--text-sm)', marginBottom: '14px' }}>
        Configure an AI agent&apos;s containment proposal below. Deterministic policy code—never the LLM—evaluates whether it runs, escalates, or gets rejected.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '16px' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem' }}>
          <span className="mono">Proposed Action</span>
          <select
            value={state.action}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                ...state,
                action: val,
                inAllowlist: val !== 'wipe_host_disk',
              });
            }}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
            }}
          >
            {actionOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem' }}>
          <span className="mono">Independent Sources: {state.independentSources}</span>
          <input
            type="range"
            min="0"
            max="4"
            value={state.independentSources}
            onChange={(e) => onChange({ ...state, independentSources: Number(e.target.value) })}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem' }}>
          <span className="mono">Estimated Service Impact</span>
          <select
            value={state.serviceImpact}
            onChange={(e) => onChange({ ...state, serviceImpact: e.target.value })}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
        {[
          ['inAllowlist', 'In Allowlist'],
          ['hasContradiction', 'Unresolved Contradiction'],
          ['criticalAsset', 'Critical Asset'],
          ['reversible', 'Action Reversible'],
          ['wellFormedOutput', 'Schema Valid'],
          ['subsystemHealthy', 'Local LLM Online'],
        ].map(([key, label]) => (
          <label
            key={key}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '6px 10px',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border)',
              background: 'var(--bg)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            <input type="checkbox" checked={Boolean(state[key])} onChange={() => toggle(key)} />
            <span>{label}</span>
          </label>
        ))}
      </div>

      <div
        style={{
          padding: '14px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--surface-code)',
          border: '1px solid var(--border-strong)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
        }}
      >
        <div style={{ marginBottom: '6px' }}>
          POLICY VERDICT: <strong style={{ color: 'var(--primary)' }}>{result.decision}</strong>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{result.rule}</div>
      </div>
    </section>
  );
}
