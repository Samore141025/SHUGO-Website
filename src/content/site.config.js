/**
 * SHUGO Central Configuration
 * Any social or resource URL set to `null` or `""` automatically renders as "COMING SOON".
 */

export const siteConfig = {
  brand: {
    name: 'SHUGO',
    subline: 'Safe Automation. Secure Automation.',
    productTitle: 'Autonomous Collaborative Multi-Agent Framework for Cyber Threat Analysis',
    productShort: 'Web-based Blue Team Virtual SOC',
    spine: 'Agreeing agents are not independent confirmation. An API success is not containment.',
    cliPrompt: '$ shugo verify --trust-nothing',
    location: 'Pune, India',
    copyrightYear: 2026,
  },

  projectStatus: {
    stage: 'IN DEVELOPMENT',
    badgeText: 'BUILD: IN DEVELOPMENT · PRIVATE ALPHA',
    shortLabel: 'IN DEVELOPMENT',
    stickyCtaText: 'Open Interactive Lab',
    isReleaseReady: false,
  },

  contact: {
    email: 'shrikantashokmore@gmail.com',
    gmailComposeUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=shrikantashokmore@gmail.com&su=SHUGO%20Inquiry',
    formEndpoint: null, // Optional: paste Web3Forms / Formspree URL for silent background delivery
    location: 'Pune, India',
    responseSla: 'Google Mail (Gmail) inbox · Mon–Fri',
  },

  // Only active channels: GitHub, LinkedIn, Gmail
  socials: {
    github: 'https://github.com/Samore141025',
    linkedin: 'https://www.linkedin.com/in/samore141025/',
    gmail:
      'https://mail.google.com/mail/?view=cm&fs=1&to=shrikantashokmore@gmail.com&su=SHUGO%20Inquiry',
  },

  featureFlags: {
    enablePreloader: true,
    enableCustomCursor: true,
    enableCyberBackground: true,
    showReviewerFeedbackSlot: false,
  },

  reviewerFeedback: {
    quote: null,
    author: null,
    role: null,
  },

  navigation: [
    { path: '/', label: 'Home', desc: 'Overview, threat philosophy & live control room' },
    { path: '/platform', label: 'Platform', desc: '6-layer verification-first defense architecture' },
    { path: '/agents', label: 'Agents', desc: '4 specialist squads & deterministic policy gate' },
    { path: '/downloads', label: 'Products & Downloads', desc: 'SentryIP, LOG-IT scripts & SHUGO v0 demo' },
    { path: '/lab', label: 'Interactive Lab', desc: 'Test provenance, policy gates & closed-loop checks' },
    { path: '/research', label: 'Principles', desc: 'Core defense principles & failure modes we eliminate' },
    { path: '/team', label: 'Team', desc: 'Founding builders & engineering dossiers' },
    { path: '/contact', label: 'Contact', desc: 'Direct Gmail dispatch & collaboration channels' },
  ],

  heroSlides: [
    {
      id: 'brand',
      stamp: 'VERIFIED',
      kicker: 'AUTONOMOUS BLUE TEAM SOC',
      headline: 'SAFE AUTOMATION. SECURE BY DESIGN.',
      typedSubline: '$ shugo init --mode=zero-trust --verify=closed-loop',
      body: 'SHUGO is a multi-agent cyber defense platform built to investigate alerts, enforce deterministic safety boundaries, and prove containment after every action.',
      visualMode: 'core',
    },
    {
      id: 'risks',
      stamp: 'VERIFIED',
      kicker: 'THE AUTOMATION PROBLEM',
      headline: 'Unverified alerts break autonomous defense.',
      typedSubline: '$ shugo inspect --check=echo-chamber --check=false-200',
      body: 'Raw alerts are only hypotheses. Echoed opinions from a single log are not independent confirmation, and an API returning 200 OK does not prove the threat stopped.',
      visualMode: 'risks',
    },
    {
      id: 'squads',
      stamp: 'VERIFIED',
      kicker: 'COORDINATED DEFENSE',
      headline: 'Multi-agent clarity. One verdict.',
      typedSubline: '$ shugo soc --squads=4 --corroboration=independent',
      body: 'Specialized investigation, validation, and verification roles collaborate across structured evidence—never raw guesswork—before any action reaches production.',
      visualMode: 'squads',
    },
    {
      id: 'gate',
      stamp: 'VERIFIED',
      kicker: 'HARD SAFETY BOUNDARY',
      headline: 'The AI never holds the keys.',
      typedSubline: '$ shugo policy --enforce=deterministic --llm=no-root',
      body: 'AI agents propose; deterministic policy code decides. Critical assets, single-source claims, and high-impact actions are halted or escalated automatically.',
      visualMode: 'gate',
    },
    {
      id: 'verify',
      stamp: 'VERIFIED',
      kicker: 'CLOSED-LOOP PROOF',
      headline: 'Proof, not promises.',
      typedSubline: '$ shugo verify --post-action=fresh-telemetry',
      body: 'Every containment action is followed by independent fresh-event verification. If malicious activity persists, SHUGO flags the failure and escalates immediately.',
      visualMode: 'verify',
    },
  ],

  homeStats: [
    { value: 6, suffix: '', label: 'Defense Layers', detail: 'Ingest to verified audit' },
    { value: 4, suffix: '', label: 'Specialist Squads', detail: 'Role-isolated virtual SOC' },
    { value: 10, suffix: '', label: 'Pipeline Stages', detail: 'End-to-end evidence trail' },
    { value: 100, suffix: '%', label: 'Policy-Gated Actions', detail: 'Zero direct LLM execution' },
    { value: 0, suffix: '', label: 'Unverified Claims', detail: 'Proof before incident closure' },
  ],

  problemCards: [
    {
      id: 'hypothesis',
      stamp: 'VERIFIED',
      code: 'SAFEGUARD-01',
      title: 'Every alert starts as a testable hypothesis',
      summary:
        'Detections routinely trigger on benign admin scripts, scanner noise, or partial context. SHUGO validates evidence before touching production.',
    },
    {
      id: 'echo',
      stamp: 'VERIFIED',
      code: 'SAFEGUARD-02',
      title: 'Agreeing agents are not independent confirmation',
      summary:
        'When multiple AI agents cite the exact same upstream event or log ID, consensus is an illusion. SHUGO tracks provenance to count distinct evidence sources.',
    },
    {
      id: 'false-200',
      stamp: 'VERIFIED',
      code: 'SAFEGUARD-03',
      title: 'An API success is never treated as containment',
      summary:
        'A firewall or identity API returning HTTP 200 OK only confirms delivery—not that sessions terminated or the threat actually stopped.',
    },
  ],

  differentiators: [
    {
      id: 'provenance',
      stamp: 'VERIFIED',
      tag: 'PROVENANCE',
      title: 'Source Provenance & Echo Detection',
      desc: 'Tracks upstream source identifiers across agent findings so duplicate citations collapse into true independent source counts.',
      tall: true,
    },
    {
      id: 'counter',
      stamp: 'VERIFIED',
      tag: 'VALIDATION',
      title: 'Counter-Evidence Challenge',
      desc: 'Actively tests benign explanations—maintenance windows, known scanners, authorized admins—before raising risk posture.',
      tall: false,
    },
    {
      id: 'policy-gate',
      stamp: 'VERIFIED',
      tag: 'POLICY GATE',
      title: 'Deterministic Safety Gate',
      desc: 'Rule-bound code evaluates allowlists, corroboration count, reversibility, and asset criticality. The LLM never bypasses the gate.',
      tall: true,
    },
    {
      id: 'executor',
      stamp: 'VERIFIED',
      tag: 'ISOLATION',
      title: 'Restricted Action Executor',
      desc: 'Scoped, allowlisted execution adapters with strict blast-radius constraints and automatic fallback to human approval.',
      tall: false,
    },
    {
      id: 'closed-loop',
      stamp: 'VERIFIED',
      tag: 'VERIFICATION',
      title: 'Independent Closed-Loop Verification',
      desc: 'After any response runs, fresh post-action telemetry is inspected independently to prove the threat actually stopped.',
      tall: true,
    },
    {
      id: 'risk-aware',
      stamp: 'VERIFIED',
      tag: 'RISK POSTURE',
      title: 'Uncertainty-Aware Triage',
      desc: 'Separates high-confidence malicious threats from ambiguous signals so operators see exact uncertainty rather than false certainty.',
      tall: false,
    },
    {
      id: 'local-llm',
      stamp: 'VERIFIED',
      tag: 'PRIVACY',
      title: 'Local-First Interpretation',
      desc: 'Designed for local model inference so sensitive security telemetry stays inside your controlled perimeter.',
      tall: false,
    },
  ],

  pipelineStages: [
    { step: '01', id: 'ingest', label: 'Ingest', short: 'Collect multi-source telemetry' },
    { step: '02', id: 'normalize', label: 'Preprocess', short: 'Normalize into canonical events' },
    { step: '03', id: 'detect', label: 'Detect', short: 'Score anomalies & rule hits' },
    { step: '04', id: 'investigate', label: 'Investigate', short: 'Cross-correlate entities & context' },
    { step: '05', id: 'validate', label: 'Validate', short: 'Deduplicate sources & check counter-evidence' },
    { step: '06', id: 'assess', label: 'Assess Risk', short: 'Factor severity, asset tier & uncertainty' },
    { step: '07', id: 'plan', label: 'Plan Response', short: 'Select reversible, scoped containment' },
    { step: '08', id: 'gate', label: 'Policy Gate', short: 'Deterministic allowlist & escalation checks' },
    { step: '09', id: 'verify', label: 'Verify', short: 'Confirm threat cessation in fresh logs' },
    { step: '10', id: 'audit', label: 'Audit', short: 'Commit immutable decision & evidence trail' },
  ],

  auditStream: [
    'EVT-8841 [SIMULATED] ingest: auth-gateway normalized -> canonical event',
    'FND-3012 [SIMULATED] provenance: 3 agent claims collapsed -> 1 unique upstream source',
    'GATE-091 [SIMULATED] policy: REJECT auto-block (insufficient independent sources)',
    'VER-4402 [SIMULATED] verify: HTTP 200 received -> checking post-action telemetry...',
    'VER-4403 [SIMULATED] verify: UNRESOLVED residual activity -> escalating to SOC analyst',
    'GATE-094 [SIMULATED] policy: ESCALATE critical-tier asset requires human sign-off',
    'AUD-9918 [SIMULATED] ledger: append-only evidence record sealed (sha256 verified)',
  ],

  beforeAfterComparison: [
    {
      topic: 'Multi-Agent Consensus',
      before: 'Multiple agents read the same alert and echo confirmation.',
      after: 'Provenance deduplicates shared citations into true independent source counts.',
    },
    {
      topic: 'Execution Authority',
      before: 'Probabilistic LLM calls firewall or IAM endpoints directly.',
      after: 'Deterministic Policy Gate evaluates allowlists, asset tier, and reversibility first.',
    },
    {
      topic: 'Containment Closure',
      before: 'HTTP 200 OK immediately closes the ticket as "remediated".',
      after: 'Independent verifier checks fresh post-action logs before closing or escalating.',
    },
    {
      topic: 'Telemetry Privacy',
      before: 'Sensitive hostnames and logs leave your perimeter to third-party APIs.',
      after: 'Local-first interpretation keeps sensitive security telemetry inside your boundary.',
    },
  ],

  integrations: [
    { name: 'Syslog / JSON Streams', category: 'TELEMETRY', status: 'SUPPORTED', note: 'Canonical normalization envelope' },
    { name: 'Docker Compose', category: 'DEPLOYMENT', status: 'IN PROGRESS', note: 'Self-hosted isolated stack' },
    { name: 'PostgreSQL Audit Ledger', category: 'STORAGE', status: 'IN PROGRESS', note: 'Append-only decision records' },
    { name: 'Local LLMs (Ollama)', category: 'INFERENCE', status: 'SUPPORTED', note: 'Zero external telemetry egress' },
    { name: 'Linux Auditd & Auth Logs', category: 'HOST', status: 'IN PROGRESS', note: 'Identity & process correlation' },
    { name: 'SIEM / Wazuh Webhooks', category: 'ECOSYSTEM', status: 'PLANNED', note: 'Optional connector adapters' },
  ],

  trustGuarantees: [
    {
      code: 'TRUST-01',
      title: 'Zero Third-Party Telemetry Egress',
      desc: 'Designed around local inference so raw alerts, hostnames, and credentials never leave your environment.',
    },
    {
      code: 'TRUST-02',
      title: 'Allowlisted Scoped Actions Only',
      desc: 'Destructive or out-of-policy actions are rejected unconditionally by deterministic gate code.',
    },
    {
      code: 'TRUST-03',
      title: 'Append-Only Evidence Trail',
      desc: 'Every verdict links back to source IDs, policy rules fired, and post-action verification checks.',
    },
    {
      code: 'TRUST-04',
      title: 'Fail-Safe Human Escalation',
      desc: 'If a model times out, outputs malformed JSON, or flags a critical asset, control routes safely to an analyst.',
    },
  ],

  faqs: [
    {
      q: 'Can an AI agent directly isolate servers or disable production accounts?',
      a: 'No. SHUGO agents only produce structured findings and proposals. A deterministic Policy Gate (pure rule-bound code) decides whether an allowlisted, low-impact action proceeds or escalates to a human operator.',
    },
    {
      q: 'Does sensitive security telemetry have to leave our network?',
      a: 'No. SHUGO is architected for local-first model execution (such as Ollama-compatible runtimes) so telemetry interpretation remains inside your controlled boundary.',
    },
    {
      q: 'What happens if the local LLM goes offline or returns malformed output?',
      a: 'The deterministic safety layer catches schema errors or offline dependencies immediately and fails safe—halting automated execution and escalating the evidence dossier to a SOC analyst.',
    },
    {
      q: 'Why verify fresh logs if the firewall or identity API already returned HTTP 200?',
      a: 'An HTTP 200 response only proves the API received the call. Existing attacker sessions, token reuse, or secondary IP rotation can persist—so SHUGO inspects fresh post-action telemetry before closing any incident.',
    },
  ],
};
