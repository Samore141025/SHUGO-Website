import React, { useState } from 'react';
import { siteConfig } from '../content/site.config';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { VerdictStamp } from '../components/VerdictStamp';
import { BracketButton } from '../components/BracketButton';
import { FaqAccordion } from '../components/FaqAccordion';

const LAYERS = [
  {
    id: 'L1',
    name: '01 · Telemetry Ingestion & Normalization',
    stamp: 'VERIFIED',
    desc: 'Collects authentication, network, and host signals and normalizes them into clean canonical envelopes with upstream source provenance.',
  },
  {
    id: 'L2',
    name: '02 · Multi-Squad Investigation Engine',
    stamp: 'VERIFIED',
    desc: 'Specialist investigation roles correlate identities, assets, and behavioral context—never acting directly on raw infrastructure.',
  },
  {
    id: 'L3',
    name: '03 · Provenance & Risk Validation',
    stamp: 'VERIFIED',
    desc: 'Deduplicates shared citations so echo chambers collapse, tests benign counter-evidence, and frames uncertainty honestly.',
  },
  {
    id: 'L4',
    name: '04 · Deterministic Policy Gate',
    stamp: 'VERIFIED',
    desc: 'Rule-bound deterministic code enforces allowlists, minimum independent corroboration, asset criticality locks, and failsafe human escalation.',
  },
  {
    id: 'L5',
    name: '05 · Restricted Execution & Closed-Loop Verification',
    stamp: 'VERIFIED',
    desc: 'Scoped adapters execute approved actions and an independent verifier checks fresh post-action telemetry before marking containment complete.',
  },
  {
    id: 'L6',
    name: '06 · Operator Console & Append-Only Audit Ledger',
    stamp: 'VERIFIED',
    desc: 'Surfaces transparent evidence chains, uncertainty scores, and immutable decision logs for analyst sign-off and compliance review.',
  },
];

const FLOW_STEPS = [
  { step: 'Incidents', note: 'Hypothesis intake' },
  { step: 'Evidence', note: 'Source provenance' },
  { step: 'Decisions', note: 'Deterministic gate' },
  { step: 'Actions', note: 'Scoped adapter' },
  { step: 'Verification', note: 'Fresh-log proof' },
];

const TECH_STACK = [
  { area: 'Agent Orchestration', tech: 'Stateful Graph Workflow Engine', note: 'Bounded state transitions & cycle limits' },
  { area: 'Policy & API Core', tech: 'Python / FastAPI', note: 'Deterministic policy gate & strict schema contracts' },
  { area: 'Operator Console', tech: 'React 18 + Vite', note: 'Zero-trust SOC UI with audit traceability' },
  { area: 'Local Inference', tech: 'Local LLM Runtime (Ollama-compatible)', note: 'Private, interpretation-only model execution' },
  { area: 'Anomaly & ML Layer', tech: 'Scikit-learn / NumPy / Pandas', note: 'Baseline scoring & feature correlation' },
  { area: 'Audit Storage', tech: 'PostgreSQL Append-Only Ledger', note: 'Tamper-evident decision & provenance records' },
  { area: 'Deployment', tech: 'Docker Compose', note: 'Portable isolated environment packaging' },
  { area: 'Telemetry Adapters', tech: 'Optional SIEM / Wazuh Connectors', note: 'Pluggable ingestion without vendor lock-in' },
];

export default function PlatformPage() {
  const [selectedLayer, setSelectedLayer] = useState(LAYERS[3]);

  return (
    <div className="section">
      <PageMeta
        title="Platform Architecture"
        description="SHUGO 6-layer verification-first multi-agent SOC architecture, trust guarantees, and FAQ."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// PLATFORM ARCHITECTURE</span>
            <h1 className="section-title">Verification-first defense by design</h1>
            <p className="section-lead">
              SHUGO separates probabilistic investigation from deterministic authorization and post-action verification. Select any layer below to inspect its architectural responsibility.
            </p>
          </div>
        </Reveal>

        {/* Interactive SVG Pipeline Diagram (clean non-overlapping feedback loop) */}
        <Reveal delay={60}>
          <div
            data-cursor="card"
            data-cursor-label="PIPELINE"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '22px',
              marginBottom: '28px',
            }}
          >
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--primary)', marginBottom: '12px' }}>
              INCIDENTS → EVIDENCE → DECISIONS → ACTIONS → VERIFICATION
            </div>

            <svg viewBox="0 0 920 185" width="920" height="185" role="img" aria-label="SHUGO closed-loop defense flow" style={{ width: '100%', height: 'auto' }}>
              <defs>
                <marker id="shugoArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,1 L7,4 L0,7 Z" fill="var(--primary)" />
                </marker>
                <marker id="shugoLoopArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M0,1 L7,4 L0,7 Z" fill="var(--sem-verified)" />
                </marker>
              </defs>

              {FLOW_STEPS.map((f, idx) => {
                const x = 16 + idx * 182;
                return (
                  <g key={f.step}>
                    <rect x={x} y="18" width="152" height="72" rx="10" fill="var(--surface-code)" stroke="var(--primary)" strokeWidth="1.7" />
                    <text x={x + 76} y="49" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700" fontFamily="monospace">
                      {f.step}
                    </text>
                    <text x={x + 76} y="71" textAnchor="middle" fill="var(--text-soft)" fontSize="10" fontFamily="sans-serif">
                      {f.note}
                    </text>
                    {idx < FLOW_STEPS.length - 1 && (
                      <line
                        x1={x + 154}
                        y1="54"
                        x2={x + 178}
                        y2="54"
                        stroke="var(--primary)"
                        strokeWidth="2"
                        markerEnd="url(#shugoArrow)"
                      />
                    )}
                  </g>
                );
              })}

              {/* Clean closed-loop path below boxes, label sits neatly under the curve */}
              <path
                d="M820 92 C820 138, 94 138, 94 94"
                fill="none"
                stroke="var(--sem-verified)"
                strokeWidth="2"
                strokeDasharray="6 4"
                markerEnd="url(#shugoLoopArrow)"
              />
              <rect x="210" y="142" width="500" height="26" rx="6" fill="var(--surface-code)" stroke="var(--sem-verified)" strokeOpacity="0.45" />
              <text x="460" y="159" textAnchor="middle" fill="var(--sem-verified-text)" fontSize="10.5" fontWeight="700" fontFamily="monospace">
                CLOSED-LOOP FEEDBACK · UNVERIFIED CONTAINMENT ESCALATES AUTOMATICALLY
              </text>
            </svg>
          </div>
        </Reveal>

        {/* Interactive 6-Layer Architecture */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '48px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {LAYERS.map((layer) => {
              const active = layer.id === selectedLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayer(layer)}
                  data-cursor-label={layer.id}
                  style={{
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                    background: active ? 'var(--surface-elevated)' : 'var(--surface)',
                    boxShadow: active ? 'var(--shadow-glow)' : 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                    {layer.name}
                  </span>
                  <span style={{ color: 'var(--primary)' }}>{active ? '●' : '→'}</span>
                </button>
              );
            })}
          </div>

          <div
            data-cursor="card"
            data-cursor-label="LAYER SPEC"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span className="mono" style={{ color: 'var(--primary)', fontSize: '0.78rem' }}>
                  ARCHITECTURAL LAYER // {selectedLayer.id}
                </span>
                <VerdictStamp verdict={selectedLayer.stamp} />
              </div>
              <h2 style={{ fontSize: 'var(--text-xl)' }}>{selectedLayer.name}</h2>
              <p style={{ fontSize: 'var(--text-base)' }}>{selectedLayer.desc}</p>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
              <BracketButton to="/agents" variant="primary" cursorLabel="SQUADS">
                Inspect 4 Squads
              </BracketButton>
              <BracketButton to="/lab" variant="secondary" cursorLabel="LAB">
                Test in Lab
              </BracketButton>
            </div>
          </div>
        </div>

        {/* Security & Trust Guarantees */}
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// TRUST &amp; SAFETY GUARANTEES</span>
            <h2 className="section-title">Hard boundaries enforced by code</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px', marginBottom: '48px' }}>
            {siteConfig.trustGuarantees.map((tg) => (
              <div
                key={tg.code}
                data-cursor="card"
                data-cursor-label={tg.code}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-md)',
                  padding: '18px',
                }}
              >
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--sem-verified-text)', marginBottom: '6px' }}>
                  {tg.code}
                </div>
                <h3 style={{ fontSize: 'var(--text-base)', marginBottom: '6px' }}>{tg.title}</h3>
                <p style={{ fontSize: '0.84rem', marginBottom: 0 }}>{tg.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Core Tech Stack */}
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// TECHNOLOGY FOUNDATION</span>
            <h2 className="section-title">Modular, local-first engineering stack</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px', marginBottom: '48px' }}>
            {TECH_STACK.map((item) => (
              <div
                key={item.area}
                data-cursor="card"
                data-cursor-label="STACK"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '18px',
                }}
              >
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)', marginBottom: '4px' }}>
                  {item.area.toUpperCase()}
                </div>
                <div className="mono" style={{ fontWeight: 700, marginBottom: '6px' }}>{item.tech}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.note}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Security FAQ */}
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// ENGINEERING FAQ</span>
            <h2 className="section-title">Common security &amp; deployment questions</h2>
          </div>
          <FaqAccordion />
        </Reveal>
      </div>
    </div>
  );
}
