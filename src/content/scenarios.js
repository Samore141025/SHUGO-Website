/**
 * SHUGO Interactive Lab Presets (Conceptual Simulations — Not Live Production Telemetry)
 * Demonstrates the four core safety principles without exposing internal proprietary weights or schemas.
 */

export const labPresets = [
  {
    id: 'brute-force',
    label: 'Scenario 01 · Distributed Credential Stuffing',
    summary:
      'High-severity identity anomaly targeting an engineering account from an untrusted external IP, corroborated by two distinct telemetry feeds.',
    risk: {
      severity: 'high',
      assetTier: 'important',
      independentSources: 2,
      corroborationStrength: 82,
      uncertainty: 20,
    },
    provenance: {
      sharedMode: false,
    },
    policy: {
      action: 'revoke_active_session',
      inAllowlist: true,
      independentSources: 2,
      hasContradiction: false,
      criticalAsset: false,
      reversible: true,
      serviceImpact: 'low',
      wellFormedOutput: true,
      subsystemHealthy: true,
    },
    verifyOutcome: 'verified',
  },
  {
    id: 'benign-maintenance',
    label: 'Scenario 02 · Benign Admin Look-Alike',
    summary:
      'Three agents flag an unusual midnight login, yet all three cite a single gateway log while change-management records show an authorized deploy.',
    risk: {
      severity: 'medium',
      assetTier: 'critical',
      independentSources: 1,
      corroborationStrength: 55,
      uncertainty: 65,
    },
    provenance: {
      sharedMode: true,
    },
    policy: {
      action: 'disable_account',
      inAllowlist: true,
      independentSources: 1,
      hasContradiction: true,
      criticalAsset: true,
      reversible: true,
      serviceImpact: 'high',
      wellFormedOutput: true,
      subsystemHealthy: true,
    },
    verifyOutcome: 'escalated',
  },
  {
    id: 'false-200',
    label: 'Scenario 03 · False-Success Containment (HTTP 200)',
    summary:
      'Edge firewall accepts a block rule with HTTP 200 OK, but fresh telemetry shows the attacker rotating tokens across an active session.',
    risk: {
      severity: 'critical',
      assetTier: 'critical',
      independentSources: 3,
      corroborationStrength: 90,
      uncertainty: 15,
    },
    provenance: {
      sharedMode: false,
    },
    policy: {
      action: 'block_external_ip',
      inAllowlist: true,
      independentSources: 3,
      hasContradiction: false,
      criticalAsset: true,
      reversible: true,
      serviceImpact: 'medium',
      wellFormedOutput: true,
      subsystemHealthy: true,
    },
    verifyOutcome: 'false-success',
  },
];

export const actionOptions = [
  { value: 'revoke_active_session', label: 'Revoke Active Session (Allowlisted)' },
  { value: 'block_external_ip', label: 'Block External Edge IP (Allowlisted)' },
  { value: 'isolate_endpoint', label: 'Isolate Host Endpoint (Allowlisted)' },
  { value: 'disable_account', label: 'Disable Identity Account (Allowlisted)' },
  { value: 'wipe_host_disk', label: 'Wipe Host Volume (Not Allowlisted)' },
];
