import React, { useEffect, useRef, useState } from 'react';
import { agentComponents, publicContractPreviews, squads } from '../content/agents';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { CodeWindow } from '../components/CodeWindow';
import { BracketButton } from '../components/BracketButton';

export default function AgentsPage() {
  const [squadFilter, setSquadFilter] = useState('all');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [activeAgent, setActiveAgent] = useState(null);
  const lastFocusedRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!activeAgent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtnRef.current?.focus(), 20);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveAgent(null);
        lastFocusedRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeAgent]);

  const closeModal = () => {
    setActiveAgent(null);
    setTimeout(() => lastFocusedRef.current?.focus(), 20);
  };

  const filtered = agentComponents.filter((item) => {
    const okSquad = squadFilter === 'all' || item.squad === squadFilter;
    const okPhase = phaseFilter === 'all' || item.phase === phaseFilter;
    return okSquad && okPhase;
  });

  return (
    <div className="section">
      <PageMeta
        title="Agents & Policy Boundary"
        description="SHUGO's 11 virtual SOC components organized into 4 role-isolated squads plus a deterministic policy gate."
      />

      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// VIRTUAL SOC TOPOLOGY</span>
            <h1 className="section-title">11 specialized components across 4 squads</h1>
            <p className="section-lead">
              Roles are strictly scoped so no single agent investigates, authorizes, and executes unchallenged. Notably, the Deterministic Policy Gate is pure rule-bound code—never an AI model.
            </p>
            <div style={{ marginTop: '12px' }}>
              <BracketButton to="/downloads" variant="primary" cursorLabel="DOWNLOADS">
                Download Released Agents (SentryIP · LOG-IT)
              </BracketButton>
            </div>
          </div>
        </Reveal>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
          {squads.map((sq) => (
            <button
              key={sq.id}
              type="button"
              onClick={() => setSquadFilter(sq.id)}
              data-cursor-label="FILTER"
              style={{
                padding: '7px 13px',
                borderRadius: 'var(--radius-pill)',
                border: `1px solid ${squadFilter === sq.id ? 'var(--primary)' : 'var(--border-strong)'}`,
                background: squadFilter === sq.id ? 'var(--primary)' : 'var(--surface)',
                color: squadFilter === sq.id ? '#FFFFFF' : 'var(--text)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                cursor: 'pointer',
              }}
            >
              {sq.label}
            </button>
          ))}

          <select
            aria-label="Filter by delivery phase"
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            style={{
              padding: '7px 12px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-strong)',
              background: 'var(--surface)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
            }}
          >
            <option value="all">Phase: All</option>
            <option value="MVP Core">Phase: MVP Core</option>
            <option value="Phase 2">Phase: Phase 2</option>
          </select>
        </div>

        {/* Agent Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(285px, 1fr))', gap: '16px', marginBottom: '48px' }}>
          {filtered.map((agent) => (
            <button
              key={agent.id}
              type="button"
              onClick={(e) => {
                lastFocusedRef.current = e.currentTarget;
                setActiveAgent(agent);
              }}
              data-cursor="action"
              data-cursor-label="INSPECT"
              style={{
                textAlign: 'left',
                background: 'var(--surface)',
                border: `1px solid ${agent.isDeterministicGate ? 'var(--primary)' : 'var(--border-strong)'}`,
                boxShadow: agent.isDeterministicGate ? 'var(--shadow-glow)' : 'none',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--primary)' }}>
                    {agent.squadLabel.toUpperCase()}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.68rem',
                      padding: '2px 7px',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${agent.isDeterministicGate ? 'var(--sem-verified)' : 'var(--border-strong)'}`,
                      background: agent.isDeterministicGate ? 'var(--sem-verified-bg)' : 'var(--surface-code)',
                      color: agent.isDeterministicGate ? 'var(--sem-verified-text)' : 'var(--text-muted)',
                    }}
                  >
                    {agent.isDeterministicGate ? 'DETERMINISTIC' : agent.phase}
                  </span>
                </div>
                <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>{agent.name}</h2>
                <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>{agent.summary}</p>
              </div>

              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)' }}>
                Capability: {agent.capability} · [ Inspect boundary → ]
              </div>
            </button>
          ))}
        </div>

        {/* Public-Safe Illustrative Telemetry Contracts */}
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// PUBLIC INTERFACE PREVIEW</span>
            <h2 className="section-title">Illustrative structured contracts</h2>
            <p className="section-lead">
              Sanitized public examples illustrating how SHUGO separates raw telemetry provenance from policy decisions and verification status.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '18px' }}>
            <CodeWindow title="canonical-event.preview.json" code={publicContractPreviews.telemetryEvent} />
            <CodeWindow title="verified-finding.preview.json" code={publicContractPreviews.verifiedFinding} />
          </div>
        </Reveal>
      </div>

      {/* Modal */}
      {activeAgent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAgent.name}
          onClick={closeModal}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'var(--z-modal)',
            background: 'rgba(2, 13, 32, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '540px',
              background: 'var(--surface-elevated)',
              border: '1px solid var(--primary)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)' }}>
                {activeAgent.squadLabel} · {activeAgent.kind}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '4px 10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  cursor: 'pointer',
                }}
              >
                [ ESC ]
              </button>
            </div>
            <h3 style={{ fontSize: 'var(--text-xl)' }}>{activeAgent.name}</h3>
            <p>{activeAgent.summary}</p>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-code)',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
              }}
            >
              <strong style={{ color: 'var(--primary)' }}>Safety Boundary:</strong>{' '}
              {activeAgent.safetyBoundary}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
