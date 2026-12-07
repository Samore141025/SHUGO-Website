import React, { useEffect, useState } from 'react';
import { VerdictStamp } from '../components/VerdictStamp';

const OUTCOMES = {
  verified: {
    label: 'Containment Verified',
    stamp: 'VERIFIED',
    steps: [
      { stage: 'EXECUTE', msg: 'Restricted executor dispatches scoped block -> HTTP 200 OK', ok: true },
      { stage: 'FRESH LOGS', msg: 'Verification agent polls post-action auth & flow streams (+15s)', ok: true },
      { stage: 'VERDICT', msg: 'Zero residual attacker sessions observed -> Incident closed & sealed', ok: true },
    ],
  },
  'false-success': {
    label: 'False-Success Caught (HTTP 200 != Containment)',
    stamp: 'MALICIOUS',
    steps: [
      { stage: 'EXECUTE', msg: 'Edge firewall accepts rule -> HTTP 200 OK ("success")', ok: true },
      { stage: 'FRESH LOGS', msg: 'Verification agent checks fresh telemetry -> existing token still active!', ok: false },
      { stage: 'VERDICT', msg: 'CONTAINMENT FAILED despite 200 OK -> Escalate & trigger session kill', ok: false },
    ],
  },
  escalated: {
    label: 'Policy Hold (No Unverified Action)',
    stamp: 'UNCERTAIN',
    steps: [
      { stage: 'POLICY GATE', msg: 'Single upstream source + active maintenance conflict detected', ok: true },
      { stage: 'EXECUTOR', msg: 'Blocked before API dispatch -> zero service disruption', ok: true },
      { stage: 'VERDICT', msg: 'Packaged evidence dossier routed to human analyst', ok: true },
    ],
  },
};

export function VerifyDemo({ outcome = 'false-success' }) {
  const [mode, setMode] = useState(outcome);
  const [stepIndex, setStepIndex] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setMode(outcome);
    setStepIndex(0);
    setRunning(false);
  }, [outcome]);

  useEffect(() => {
    if (!running) return;
    if (stepIndex >= 3) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIndex((i) => i + 1);
    }, 520);
    return () => clearTimeout(timer);
  }, [running, stepIndex]);

  const activeData = OUTCOMES[mode] || OUTCOMES['false-success'];

  const startRun = (selectedMode) => {
    setMode(selectedMode);
    setStepIndex(1);
    setRunning(true);
  };

  return (
    <section
      data-cursor="card"
      data-cursor-label="VERIFY LOOP"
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
            LAB-04 · CLOSED-LOOP VERIFICATION
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-lg)' }}>
            &ldquo;API Says Success&rdquo; Verification Drill
          </h3>
        </div>
        <VerdictStamp verdict={stepIndex >= 3 ? activeData.stamp : 'UNCERTAIN'} />
      </div>

      <p style={{ fontSize: 'var(--text-sm)', marginBottom: '14px' }}>
        Run a scripted drill to watch why SHUGO refuses to close an incident on an HTTP 200 response alone.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={() => startRun('false-success')}
          data-cursor-label="RUN FAIL"
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--sem-malicious)',
            background: mode === 'false-success' ? 'var(--sem-malicious-bg)' : 'var(--bg)',
            color: 'var(--sem-malicious-text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          [ Simulate False-200 Failure ]
        </button>

        <button
          type="button"
          onClick={() => startRun('verified')}
          data-cursor-label="RUN PASS"
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--sem-verified)',
            background: mode === 'verified' ? 'var(--sem-verified-bg)' : 'var(--bg)',
            color: 'var(--sem-verified-text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          [ Simulate Clean Containment ]
        </button>

        <button
          type="button"
          onClick={() => startRun('escalated')}
          data-cursor-label="RUN HOLD"
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg)',
            color: 'var(--text)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          [ Simulate Policy Escalation ]
        </button>
      </div>

      <div
        style={{
          background: 'var(--surface-code)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.79rem',
        }}
      >
        <div style={{ color: 'var(--text-soft)' }}>
          drill: {activeData.label} {running ? '· running...' : ''}
        </div>

        {activeData.steps.map((s, idx) => {
          const shown = idx < stepIndex;
          return (
            <div
              key={s.stage}
              style={{
                display: 'flex',
                gap: '10px',
                opacity: shown ? 1 : 0.3,
                color: !shown
                  ? 'var(--text-soft)'
                  : s.ok
                    ? 'var(--sem-verified-text)'
                    : 'var(--sem-malicious-text)',
                transition: 'opacity 180ms ease',
              }}
            >
              <span style={{ minWidth: '100px', fontWeight: 700 }}>[{s.stage}]</span>
              <span>{s.msg}</span>
            </div>
          );
        })}

        {stepIndex === 0 && (
          <div style={{ color: 'var(--primary)' }}>
            &gt; Select any drill button above to execute the verification sequence.
          </div>
        )}
      </div>
    </section>
  );
}
