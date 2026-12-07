import React, { useEffect, useState } from 'react';
import { VerdictStamp } from './VerdictStamp';

const REPLAY_STEPS = [
  {
    step: '01',
    phase: 'ALERT INGEST',
    stamp: 'UNCERTAIN',
    headline: 'Anomalous off-hours admin login detected',
    detail:
      'Auth gateway raises a high-severity alert. SHUGO treats it strictly as an unverified hypothesis—never as automatic grounds for disruption.',
    log: 'EVT-9012 [INGEST] source=auth-gw-01 principal=ops-admin -> hypothesis opened',
  },
  {
    step: '02',
    phase: 'PROVENANCE DEDUPE',
    stamp: 'UNCERTAIN',
    headline: 'Echo chamber prevented before scoring',
    detail:
      'Two investigation agents cite the same auth-gateway event. Provenance collapses duplicate citations into 1 independent source until IDP audit confirms.',
    log: 'FND-4011 [PROVENANCE] raw_claims=2 -> independent_sources=1 -> requesting corroboration',
  },
  {
    step: '03',
    phase: 'DETERMINISTIC POLICY GATE',
    stamp: 'MALICIOUS',
    headline: 'Allowlisted scoped action authorized',
    detail:
      'Independent IDP telemetry confirms anomalous token replay. Policy code approves a reversible session revocation while blocking destructive host actions.',
    log: 'GATE-118 [POLICY] allowlist=PASS sources=2 impact=LOW -> APPROVE revoke_session',
  },
  {
    step: '04',
    phase: 'CLOSED-LOOP VERIFICATION',
    stamp: 'VERIFIED',
    headline: 'Fresh telemetry proves containment',
    detail:
      'Even after HTTP 200 OK, SHUGO polls post-action auth & flow streams for residual activity before sealing the append-only audit record.',
    log: 'VER-7721 [VERIFY] post_action_events=0 -> containment VERIFIED -> ledger sealed',
  },
];

export function IncidentReplay() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (idx >= REPLAY_STEPS.length - 1) {
        setPlaying(false);
      } else {
        setIdx((i) => i + 1);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [playing, idx]);

  const current = REPLAY_STEPS[idx];

  return (
    <div
      data-cursor="card"
      data-cursor-label="REPLAY"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-md)',
        padding: '22px',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
            INTERACTIVE WALKTHROUGH · SIMULATED TRACE
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-xl)' }}>
            Live Incident Replay (4 Stages)
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              if (!playing && idx === REPLAY_STEPS.length - 1) setIdx(0);
              setPlaying((p) => !p);
            }}
            data-cursor-label={playing ? 'PAUSE' : 'PLAY'}
            style={{
              padding: '7px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--primary)',
              background: 'var(--primary)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {playing ? '[ Pause ]' : '[ Play Tour ]'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx((i) => (i + 1) % REPLAY_STEPS.length);
            }}
            data-cursor-label="STEP"
            style={{
              padding: '7px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            [ Next Step ]
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIdx(0);
            }}
            data-cursor-label="RESET"
            style={{
              padding: '7px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              cursor: 'pointer',
            }}
          >
            [ Reset ]
          </button>
        </div>
      </div>

      {/* Step tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', marginBottom: '16px' }}>
        {REPLAY_STEPS.map((st, i) => {
          const active = i === idx;
          return (
            <button
              key={st.step}
              type="button"
              onClick={() => {
                setPlaying(false);
                setIdx(i);
              }}
              data-cursor-label={`STEP ${st.step}`}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: `1px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                background: active ? 'var(--primary-soft)' : 'var(--surface-code)',
                cursor: 'pointer',
              }}
            >
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--primary)' }}>
                STAGE {st.step}
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                {st.phase}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active stage card */}
      <div
        style={{
          padding: '18px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--surface-code)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--primary)' }}>
            STAGE {current.step} · {current.phase}
          </span>
          <VerdictStamp verdict={current.stamp} />
        </div>
        <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '6px' }}>{current.headline}</h4>
        <p style={{ fontSize: 'var(--text-sm)', marginBottom: '12px' }}>{current.detail}</p>
        <div
          className="mono"
          style={{
            padding: '8px 10px',
            borderRadius: 'var(--radius-xs)',
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            fontSize: '0.74rem',
            color: 'var(--primary)',
          }}
        >
          $ {current.log}
        </div>
      </div>
    </div>
  );
}
