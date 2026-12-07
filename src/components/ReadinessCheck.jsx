import React, { useState } from 'react';
import { BracketButton } from './BracketButton';
import { VerdictStamp } from './VerdictStamp';

const QUESTIONS = [
  {
    id: 'consensus',
    prompt: '1. Can multiple AI agents trigger automated action if they cite the same log?',
    riskAnswer: true,
    yesLabel: 'Yes / Not checked',
    noLabel: 'No, sources are deduplicated',
  },
  {
    id: 'gate',
    prompt: '2. Does an LLM call production firewall or IAM APIs without deterministic gating?',
    riskAnswer: true,
    yesLabel: 'Yes, LLM calls tools directly',
    noLabel: 'No, rule-bound gate decides',
  },
  {
    id: 'verify',
    prompt: '3. Are incidents closed solely on an API HTTP 200 response?',
    riskAnswer: true,
    yesLabel: 'Yes, HTTP 200 closes ticket',
    noLabel: 'No, fresh telemetry is verified',
  },
];

export function ReadinessCheck() {
  const [answers, setAnswers] = useState({ consensus: true, gate: true, verify: true });

  const riskCount = QUESTIONS.filter((q) => answers[q.id] === q.riskAnswer).length;
  const verdict = riskCount === 0 ? 'VERIFIED' : riskCount === 1 ? 'UNCERTAIN' : 'MALICIOUS';
  const summary =
    riskCount === 0
      ? 'Strong verification posture. Explore SHUGO’s Lab to stress-test edge cases.'
      : `${riskCount} of 3 silent automation risks detected. Try the Interactive Lab to see how SHUGO eliminates them.`;

  return (
    <div
      data-cursor="card"
      data-cursor-label="QUIZ"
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
            30-SECOND ARCHITECTURE CHECK
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: 'var(--text-xl)' }}>
            Is your SOC automation safe by design?
          </h3>
        </div>
        <VerdictStamp verdict={verdict} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
        {QUESTIONS.map((q) => (
          <div
            key={q.id}
            style={{
              padding: '12px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--surface-code)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{q.prompt}</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                { val: true, label: q.yesLabel },
                { val: false, label: q.noLabel },
              ].map((opt) => {
                const selected = answers[q.id] === opt.val;
                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.val }))}
                    data-cursor-label="SELECT"
                    style={{
                      padding: '5px 10px',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${selected ? 'var(--primary)' : 'var(--border)'}`,
                      background: selected ? 'var(--primary)' : 'var(--bg)',
                      color: selected ? '#FFFFFF' : 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text)' }}>
          {summary}
        </span>
        <BracketButton to="/lab" variant="primary" cursorLabel="LAB">
          Test in Interactive Lab
        </BracketButton>
      </div>
    </div>
  );
}
