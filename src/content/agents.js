/**
 * SHUGO High-Level Squad & Role Architecture (Public IP-Safe Overview)
 * Proprietary internal prompts, exact latency SLAs, and internal schemas are intentionally abstracted.
 */

export const squads = [
  { id: 'all', label: 'All Squads' },
  { id: 'coordination', label: 'Coordination & Verification' },
  { id: 'investigation', label: 'Investigation' },
  { id: 'validation', label: 'Validation & Planning' },
  { id: 'safety', label: 'Safety & Execution' },
];

export const agentComponents = [
  {
    id: 'orchestrator',
    name: 'Mission Orchestrator',
    squad: 'coordination',
    squadLabel: 'Coordination & Verification',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Stateful Workflow Routing',
    summary:
      'Coordinates incident lifecycle state transitions, enforces timeouts, and routes evidence between specialist squads without allowing uncontrolled loops.',
    safetyBoundary: 'Cannot execute containment actions or override policy verdicts.',
  },
  {
    id: 'triage-analyst',
    name: 'Signal Triage Specialist',
    squad: 'investigation',
    squadLabel: 'Investigation',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Multi-Signal Correlation',
    summary:
      'Inspects normalized alert bundles, groups related entity events, and summarizes initial attack hypotheses with explicit source references.',
    safetyBoundary: 'Read-only access to normalized telemetry; outputs structured findings only.',
  },
  {
    id: 'context-enrichment',
    name: 'Identity & Context Investigator',
    squad: 'investigation',
    squadLabel: 'Investigation',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Entity & Asset Context',
    summary:
      'Correlates user behavior, host criticality, and network history to separate anomalous intrusion patterns from routine administrative tasks.',
    safetyBoundary: 'Cannot modify identity stores or elevate privilege.',
  },
  {
    id: 'network-scout',
    name: 'Network & Perimeter Scout',
    squad: 'investigation',
    squadLabel: 'Investigation',
    kind: 'Extended Module',
    phase: 'Phase 2',
    isDeterministicGate: false,
    capability: 'East-West & Ingress Inspection',
    summary:
      'Examines lateral movement indicators, external IP reputation context, and anomalous connection sequences across perimeter telemetry.',
    safetyBoundary: 'Advisory investigation scope only; firewall rules remain gated.',
  },
  {
    id: 'endpoint-profiler',
    name: 'Endpoint Behavior Profiler',
    squad: 'investigation',
    squadLabel: 'Investigation',
    kind: 'Extended Module',
    phase: 'Phase 2',
    isDeterministicGate: false,
    capability: 'Process & Host Telemetry',
    summary:
      'Reviews process lineage and host-level anomalies to enrich high-severity incident dossiers during deeper forensic sweeps.',
    safetyBoundary: 'Operates strictly on ingested host telemetry snapshots.',
  },
  {
    id: 'provenance-validator',
    name: 'Provenance & Counter-Evidence Validator',
    squad: 'validation',
    squadLabel: 'Validation & Planning',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Echo-Chamber & Benign Checks',
    summary:
      'Deduplicates overlapping source citations across agents and tests benign counter-hypotheses before an incident is deemed actionable.',
    safetyBoundary: 'Must report unresolved contradictions and uncertainty upward.',
  },
  {
    id: 'risk-assessor',
    name: 'Risk & Uncertainty Assessor',
    squad: 'validation',
    squadLabel: 'Validation & Planning',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Uncertainty-Aware Prioritization',
    summary:
      'Synthesizes threat severity, asset importance, and independent corroboration quality into transparent operational bands: Monitor, Escalate, or Remediate.',
    safetyBoundary: 'Risk classification is advisory and subject to deterministic policy checks.',
  },
  {
    id: 'response-planner',
    name: 'Containment Response Planner',
    squad: 'validation',
    squadLabel: 'Validation & Planning',
    kind: 'Extended Module',
    phase: 'Phase 2',
    isDeterministicGate: false,
    capability: 'Minimum-Blast-Radius Planning',
    summary:
      'Proposes scoped, reversible containment steps tailored to service continuity requirements rather than blunt network-wide blocks.',
    safetyBoundary: 'Outputs proposals only; zero direct execution authority.',
  },
  {
    id: 'policy-gate',
    name: 'Deterministic Policy Gate',
    squad: 'safety',
    squadLabel: 'Safety & Execution',
    kind: 'Deterministic Engine (Not AI)',
    phase: 'MVP Core',
    isDeterministicGate: true,
    capability: 'Zero-Trust Rule Enforcement',
    summary:
      'Pure deterministic code—never an LLM—that enforces action allowlists, independent source thresholds, asset tier locks, and human-approval escalations.',
    safetyBoundary: 'Hard stop: malformed AI output or degraded subsystems automatically fail safe to escalation.',
  },
  {
    id: 'restricted-executor',
    name: 'Restricted Action Executor',
    squad: 'safety',
    squadLabel: 'Safety & Execution',
    kind: 'Core Component',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Scoped Allowlisted Adapters',
    summary:
      'Executes only policy-signed, allowlisted containment actions through tightly scoped connectors with full pre-action state capture.',
    safetyBoundary: 'Rejects any unsigned or out-of-policy payload by design.',
  },
  {
    id: 'verification-agent',
    name: 'Closed-Loop Verification Agent',
    squad: 'coordination',
    squadLabel: 'Coordination & Verification',
    kind: 'Core Agent',
    phase: 'MVP Core',
    isDeterministicGate: false,
    capability: 'Post-Action Proof',
    summary:
      'Independently inspects fresh post-remediation telemetry after an action succeeds at the API layer to prove the underlying threat actually ceased.',
    safetyBoundary: 'Triggers immediate rollback or analyst escalation if residual threat activity persists.',
  },
];

// Public-safe illustrative contract previews (redacted representation, not internal production schema)
export const publicContractPreviews = {
  telemetryEvent: `{
  "event_id": "EVT-2026-09142",
  "source_id": "idp-gateway-eu-01",
  "category": "authentication.anomaly",
  "principal": "service-account-redacted",
  "asset_tier": "important",
  "observed_at": "2026-12-06T16:40:12Z",
  "integrity_note": "Normalized canonical envelope (fields sanitized)"
}`,
  verifiedFinding: `{
  "finding_id": "FND-2026-4410",
  "verdict": "UNCERTAIN",
  "claimed_supporting_agents": 3,
  "independent_source_count": 1,
  "counter_evidence_checked": true,
  "policy_gate_decision": "ESCALATE_HUMAN_REVIEW",
  "verification_status": "PENDING_POST_ACTION_CHECK"
}`,
};
