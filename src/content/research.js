/**
 * SHUGO Engineering Principles & Industry Failure Modes
 * Public-safe overview of why naive AI SOC automation fails and how SHUGO addresses those failure classes.
 */

export const engineeringPrinciples = [
  {
    id: 'echo-chamber',
    stamp: 'VERIFIED',
    category: 'Corroboration',
    problem: 'Multi-Agent Echo Chambers',
    industryFlaw:
      'Naive multi-agent pipelines let multiple agents read the exact same log entry and vote "confirmed," inflating confidence without adding real evidence.',
    shugoPrinciple:
      'SHUGO enforces source-provenance tracking. Overlapping citations collapse into a single independent source until distinct telemetry confirms the claim.',
  },
  {
    id: 'unbounded-llm',
    stamp: 'VERIFIED',
    category: 'Authorization',
    problem: 'LLMs Holding Execution Keys',
    industryFlaw:
      'Connecting probabilistic language models directly to firewall, IAM, or EDR APIs exposes production infrastructure to hallucinated or prompt-injected outages.',
    shugoPrinciple:
      'AI agents only propose hypotheses and plans. A deterministic, rule-bound Policy Gate sits between AI reasoning and every real-world connector.',
  },
  {
    id: 'api-illusion',
    stamp: 'VERIFIED',
    category: 'Verification',
    problem: 'Trusting HTTP 200 as Containment',
    industryFlaw:
      'Most SOAR playbooks mark an incident resolved the instant a containment API returns 200 OK—even when active sessions or secondary IP rotations remain live.',
    shugoPrinciple:
      'SHUGO treats API success as step one. An independent verification pass inspects fresh post-action telemetry before closing any incident.',
  },
  {
    id: 'counter-evidence',
    stamp: 'VERIFIED',
    category: 'Precision',
    problem: 'Confirmation Bias in Triage',
    industryFlaw:
      'Alert summarizers naturally lean toward confirming malicious intent, burying benign explanations like scheduled maintenance or authorized testing.',
    shugoPrinciple:
      'Dedicated validation explicitly seeks benign counter-evidence and quantifies residual uncertainty instead of forcing binary verdicts.',
  },
  {
    id: 'blast-radius',
    stamp: 'VERIFIED',
    category: 'Resilience',
    problem: 'All-or-Nothing Containment',
    industryFlaw:
      'Aggressive automation applies irreversible or wide-scope blocks on critical production assets without weighing service disruption risk.',
    shugoPrinciple:
      'Critical infrastructure, irreversible actions, and high-impact proposals are routed to human sign-off with pre-packaged evidence dossiers.',
  },
  {
    id: 'telemetry-privacy',
    stamp: 'VERIFIED',
    category: 'Sovereignty',
    problem: 'Shipping Sensitive Logs to Third-Party APIs',
    industryFlaw:
      'Sending raw security telemetry, hostnames, and credentials to external cloud LLM endpoints creates compliance and data-leakage exposure.',
    shugoPrinciple:
      'SHUGO is architected for local-first inference so sensitive telemetry interpretation stays inside your environment.',
  },
];

export const testingRigor = [
  {
    weakness: 'Testing only on clean, isolated alerts',
    howWeAvoid: 'Include benign look-alike administrative activity and noisy mixed-telemetry drills.',
  },
  {
    weakness: 'Counting API call success as remediation success',
    howWeAvoid: 'Measure true post-action threat cessation in fresh telemetry streams.',
  },
  {
    weakness: 'Hiding false-positive disruption costs',
    howWeAvoid: 'Track service disruption and unnecessary lockouts alongside detection recall.',
  },
  {
    weakness: 'Treating model unavailability as silent pass',
    howWeAvoid: 'Validate degraded-mode fail-safe behavior where malformed or offline AI routes to human review.',
  },
];
