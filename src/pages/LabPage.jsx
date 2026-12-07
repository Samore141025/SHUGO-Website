import React, { useState } from 'react';
import { labPresets } from '../content/scenarios';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { RiskEngine } from '../simulators/RiskEngine';
import { ProvenanceDemo } from '../simulators/ProvenanceDemo';
import { PolicyGate } from '../simulators/PolicyGate';
import { VerifyDemo } from '../simulators/VerifyDemo';

export default function LabPage() {
  const [presetId, setPresetId] = useState(labPresets[0].id);
  const [riskState, setRiskState] = useState(labPresets[0].risk);
  const [sharedMode, setSharedMode] = useState(labPresets[0].provenance.sharedMode);
  const [policyState, setPolicyState] = useState(labPresets[0].policy);
  const [verifyOutcome, setVerifyOutcome] = useState(labPresets[0].verifyOutcome);

  const activePreset = labPresets.find((p) => p.id === presetId) || labPresets[0];

  const applyPreset = (id) => {
    const found = labPresets.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setRiskState(found.risk);
    setSharedMode(found.provenance.sharedMode);
    setPolicyState(found.policy);
    setVerifyOutcome(found.verifyOutcome);
  };

  return (
    <div className="section">
      <PageMeta
        title="Interactive Control Room Lab"
        description="Interactive conceptual simulations of SHUGO's provenance validation, risk posture, deterministic policy gate, and closed-loop verification."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span
              className="mono"
              style={{
                alignSelf: 'flex-start',
                padding: '4px 10px',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--sem-uncertain)',
                background: 'var(--sem-uncertain-bg)',
                color: 'var(--sem-uncertain-text)',
                fontSize: '0.74rem',
                fontWeight: 700,
              }}
            >
              CONCEPTUAL SIMULATION · NOT LIVE TELEMETRY
            </span>
            <h1 className="section-title">The Control Room Lab</h1>
            <p className="section-lead">
              Explore why naive AI security automation fails—and how SHUGO separates agent proposals from deterministic policy enforcement and post-action verification.
            </p>
          </div>
        </Reveal>

        {/* Preset Selector */}
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-md)',
            padding: '18px 20px',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div style={{ flex: '1 1 320px' }}>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '4px' }}>
              LOAD PRESET SCENARIO
            </div>
            <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>{activePreset.summary}</p>
          </div>
          <select
            aria-label="Select simulation scenario preset"
            value={presetId}
            onChange={(e) => applyPreset(e.target.value)}
            style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--primary)',
              background: 'var(--bg)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              width: '100%',
              maxWidth: '380px',
              minWidth: 0,
            }}
          >
            {labPresets.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <RiskEngine state={riskState} onChange={setRiskState} />
          <ProvenanceDemo sharedMode={sharedMode} onToggle={setSharedMode} />
          <PolicyGate state={policyState} onChange={setPolicyState} />
          <VerifyDemo outcome={verifyOutcome} />
        </div>
      </div>
    </div>
  );
}
