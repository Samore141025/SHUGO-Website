/**
 * SHUGO Open Agents & Demonstration Catalog
 * All install & run scripts are multi-line, self-contained, and safe to paste directly into a terminal.
 * Note: `shugoV0Demo` is strictly a conceptual demonstration repository (not a download package).
 */

export const releasedAgents = [
  {
    id: 'sentryip',
    name: 'SentryIP',
    badge: 'AGENT 01 · AVAILABLE',
    status: 'available',
    tagline: 'Autonomous SOC Threat Intelligence AI Analyst',
    summary:
      'Investigates IP addresses and CIDR netblocks using strictly passive multi-source threat intelligence, MITRE ATT&CK TTP mapping, ASCII attack-surface topology, and ready-to-apply firewall containment scripts.',
    highlights: [
      'Strictly passive intelligence (zero target scanning)',
      'MITRE ATT&CK TTP & CVE cross-correlation',
      'Firewall rule generator (Linux, Windows, AWS, Cloudflare)',
      'Dark-mode standalone forensic HTML report export',
    ],
    repoUrl: 'https://github.com/Samore141025/SentryIP',
    zipUrl: 'https://github.com/Samore141025/SentryIP/archive/refs/heads/main.zip',
    runtime: 'Python 3.11+ · MIT License',
    commands: {
      windows: `irm https://raw.githubusercontent.com/Samore141025/SentryIP/main/install.ps1 | iex
sentryip 8.8.8.8`,
      unix: `curl -fsSL https://raw.githubusercontent.com/Samore141025/SentryIP/main/install.sh | bash
sentryip 8.8.8.8`,
      docker: `git clone https://github.com/Samore141025/SentryIP.git
cd SentryIP
docker build -t sentryip .
docker run -it --rm sentryip 8.8.8.8`,
    },
  },
  {
    id: 'log-it',
    name: 'LOG-IT',
    badge: 'AGENT 02 · AVAILABLE',
    status: 'available',
    tagline: 'Autonomous Log Analysis & Incident Response Sentinel',
    summary:
      'Monitors Windows Event Logs, Linux journald/syslog, and dropped log directories in real time—combining deterministic Sigma rules, UEBA behavioral analytics, SHA-256 Merkle audit ledger, and a live web SOC dashboard.',
    highlights: [
      'Real-time OS log streaming & UDP:5140 Syslog server',
      'Sigma detection-as-code + UEBA velocity analytics',
      'SHA-256 Merkle chain cryptographic audit ledger',
      'Live Web SOC console at http://localhost:8080',
    ],
    repoUrl: 'https://github.com/Samore141025/LOG-IT',
    zipUrl: 'https://github.com/Samore141025/LOG-IT/archive/refs/heads/main.zip',
    runtime: 'Python 3.10+ · MIT License',
    commands: {
      windows: `git clone https://github.com/Samore141025/LOG-IT.git
cd LOG-IT
python -m venv .venv
.\\.venv\\Scripts\\pip.exe install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.\\.venv\\Scripts\\python.exe run.py --web`,
      unix: `git clone https://github.com/Samore141025/LOG-IT.git
cd LOG-IT
python3 -m venv .venv
./.venv/bin/pip install -r requirements.txt
[ -f .env ] || cp .env.example .env
./.venv/bin/python run.py --web`,
      docker: `git clone https://github.com/Samore141025/LOG-IT.git
cd LOG-IT
cp .env.example .env
docker compose up --build`,
    },
  },
];

export const upcomingAgentsNote = {
  badge: 'IN PIPELINE · MORE AGENTS UPCOMING',
  title: 'Expanding the Autonomous Squad',
  description:
    'Additional specialized SHUGO Blue Team agents—covering endpoint behavior correlation, closed-loop containment verification, and deterministic policy enforcement—are actively under development and will publish here as they reach release readiness.',
};

// Strictly a demonstration showcase — NOT offered as a download artifact
export const shugoV0Demo = {
  id: 'shugo-v0',
  name: 'SHUGO v0',
  badge: 'DEMONSTRATION ONLY · NOT FOR DOWNLOAD',
  tagline: 'Early Multi-Agent & MCP Architecture Prototype',
  description:
    'SHUGO v0 is an early public architectural demonstration illustrating how autonomous security agents and MCP tool boundaries collaborate before full production verification hardening.',
  repoUrl: 'https://github.com/Samore141025/SHUGO-v0',
  notice:
    'Demonstration repository only — view architecture & prototype workflow on GitHub. Not packaged as a standalone download.',
};
