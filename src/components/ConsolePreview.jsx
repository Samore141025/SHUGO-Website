import React, { useState } from 'react';
import { VerdictStamp } from './VerdictStamp';

const TABS = [
  {
    id: 'queue',
    label: 'Incident Queue',
    stamp: 'UNCERTAIN',
    rows: [
      { id: 'INC-2041', target: 'identity / token-replay', sources: '2 independent', gate: 'ESCALATED', verdict: 'UNCERTAIN' },
      { id: 'INC-2042', target: 'edge / credential-stuffing', sources: '3 independent', gate: 'APPROVED (SCOPED)', verdict: 'MALICIOUS' },
      { id: 'INC-2043', target: 'cron / scheduled-backup', sources: '1 + counter-evidence', gate: 'SUPPRESSED', verdict: 'BENIGN' },
    ],
  },
  {
    id: 'audit',
    label: 'Policy Gate Audit',
    stamp: 'VERIFIED',
    rows: [
      { id: 'POL-881', target: 'revoke_active_session', sources: 'allowlisted · low impact', gate: 'PASS', verdict: 'VERIFIED' },
      { id: 'POL-882', target: 'wipe_host_volume', sources: 'not in allowlist', gate: 'REJECTED', verdict: 'MALICIOUS' },
      { id: 'POL-883', target: 'disable_prod_db_role', sources: 'critical asset tier', gate: 'HUMAN SIGN-OFF', verdict: 'UNCERTAIN' },
    ],
  },
  {
    id: 'verify',
    label: 'Verification Loop',
    stamp: 'VERIFIED',
    rows: [
      { id: 'VER-309', target: 'HTTP 200 firewall block', sources: 'fresh check +15s: 0 hits', gate: 'SEALED', verdict: 'VERIFIED' },
      { id: 'VER-310', target: 'HTTP 200 edge block', sources: 'fresh check +15s: active session!', gate: 'ESCALATED', verdict: 'MALICIOUS' },
      { id: 'VER-311', target: 'session token revoke', sources: 'fresh check +15s: clean', gate: 'SEALED', verdict: 'VERIFIED' },
    ],
  },
];

export function ConsolePreview() {
  const [tabId, setTabId] = useState('queue');
  const active = TABS.find((t) => t.id === tabId) || TABS[0];

  return (
    <div
      data-cursor="card"
      data-cursor-label="CONSOLE UI"
      style={{
        background: '#03122B',
        color: '#E6F1FF',
        border: '1px solid rgba(42, 166, 224, 0.35)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      {/* Window bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          padding: '12px 16px',
          background: '#061D3F',
          borderBottom: '1px solid rgba(42, 166, 224, 0.22)',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
          <span style={{ display: 'inline-flex', gap: '5px' }} aria-hidden="true">
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#D64545' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#E0A100' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#1FA67A' }} />
          </span>
          <span style={{ color: '#A9C5E8' }}>shugo://soc-console-preview</span>
        </div>

        <span
          className="mono"
          style={{
            fontSize: '0.68rem',
            padding: '2px 8px',
            borderRadius: '4px',
            border: '1px solid #E0A100',
            color: '#F5C344',
            background: 'rgba(224, 161, 0, 0.14)',
          }}
        >
          SIMULATED ALPHA UI PREVIEW
        </span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '12px 16px', borderBottom: '1px solid rgba(42, 166, 224, 0.16)' }}>
        {TABS.map((t) => {
          const isCurrent = t.id === tabId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTabId(t.id)}
              data-cursor-label="TAB"
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: `1px solid ${isCurrent ? '#38BDF8' : 'rgba(42, 166, 224, 0.25)'}`,
                background: isCurrent ? 'rgba(42, 166, 224, 0.2)' : 'transparent',
                color: isCurrent ? '#FFFFFF' : '#A9C5E8',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                cursor: 'pointer',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Rows */}
      <style>{`
        .shugo-console-row {
          display: grid;
          grid-template-columns: minmax(85px, auto) 1fr auto auto;
          gap: 12px;
          align-items: center;
          padding: 10px 12px;
          border-radius: 8px;
          background: #020D20;
          border: 1px solid rgba(42, 166, 224, 0.18);
          font-family: var(--font-mono);
          font-size: 0.76rem;
        }
        @media (max-width: 680px) {
          .shugo-console-row {
            grid-template-columns: 1fr;
            gap: 6px;
          }
        }
      `}</style>
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {active.rows.map((r) => (
          <div key={r.id} className="shugo-console-row">
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>{r.id}</span>
            <span style={{ color: '#E6F1FF', minWidth: 0, overflowWrap: 'anywhere' }}>
              {r.target} <span style={{ color: '#7EA3CF' }}>· {r.sources}</span>
            </span>
            <span style={{ color: '#A9C5E8' }}>{r.gate}</span>
            <VerdictStamp verdict={r.verdict} />
          </div>
        ))}
      </div>
    </div>
  );
}
