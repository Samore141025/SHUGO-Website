import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { agentComponents } from '../content/agents';
import { teamMembers } from '../content/team';

const COMMANDS = {
  help: () => [
    'Commands & quick navigation:',
    '  help        List console commands',
    '  status      Show build stage & safety posture',
    '  agents      List virtual SOC squads',
    '  principles  Print SHUGO core thesis',
    '  team        List engineering team',
    '  /lab        Jump to Interactive Lab (or /platform, /agents, /team, /contact)',
    '  clear       Clear terminal output',
    '  exit        Close palette',
  ],
  status: () => [
    `STATUS: ${siteConfig.projectStatus.badgeText}`,
    `SPINE:  ${siteConfig.brand.spine}`,
    'GATE:   Deterministic Policy Gate = ACTIVE (Zero direct LLM execution)',
    'LOOP:   Post-action telemetry verification = ENFORCED',
  ],
  agents: () => [
    `Squads online (concept catalog: ${agentComponents.length} components):`,
    '  [01] Coordination & Verification',
    '  [02] Investigation',
    '  [03] Validation & Planning',
    '  [04] Safety & Execution (Deterministic Policy Gate)',
  ],
  principles: () => [
    '1. An alert is a hypothesis, not a fact.',
    '2. Agreeing agents are not independent confirmation.',
    '3. An API success (HTTP 200) is not containment.',
    '4. The AI proposes; deterministic policy code decides.',
  ],
  team: () =>
    teamMembers.map((m) => `  • ${m.name} — ${m.role} (${m.focus})`),
};

export function EasterEggTerminal({ open, onClose }) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState([
    'SHUGO COMMAND PALETTE & VERIFY CONSOLE (Ctrl+K)',
    'Click any route chip below or type "help", "status", "agents", "/lab"...',
  ]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const jumpRoute = (path) => {
    navigate(path);
    onClose();
  };

  const runCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    if (cmd.startsWith('/')) {
      const matched = siteConfig.navigation.find((n) => n.path === cmd);
      if (matched) {
        setInput('');
        jumpRoute(matched.path);
        return;
      }
    }

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }
    if (cmd === 'exit' || cmd === 'quit') {
      setInput('');
      onClose();
      return;
    }

    const fn = COMMANDS[cmd];
    const out = fn
      ? fn()
      : [`bash: shugo: '${cmd}' not found. Type "help" for available commands.`];

    setLines((prev) => [...prev, `$ ${cmd}`, ...out]);
    setInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SHUGO command palette and verify terminal"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 'var(--z-terminal)',
        background: 'rgba(2, 13, 32, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '700px',
          background: 'var(--surface-code)',
          border: '1px solid var(--primary)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 14px',
            background: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
          }}
        >
          <span>shugo://command-palette · Ctrl+K</span>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              padding: '3px 8px',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
            }}
          >
            [ ESC ]
          </button>
        </div>

        {/* Quick-jump route chips */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            padding: '10px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface)',
          }}
        >
          {siteConfig.navigation.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => jumpRoute(item.path)}
              style={{
                padding: '4px 9px',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border-strong)',
                background: 'var(--surface-code)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--primary)',
                cursor: 'pointer',
              }}
            >
              {item.path} · {item.label}
            </button>
          ))}
        </div>

        <div
          style={{
            padding: '16px',
            maxHeight: '280px',
            overflowY: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            lineHeight: 1.6,
            color: 'var(--text)',
          }}
        >
          {lines.map((line, i) => (
            <div key={i} style={{ color: line.startsWith('$ ') ? 'var(--primary)' : 'var(--text)' }}>
              {line}
            </div>
          ))}
        </div>

        <form
          onSubmit={runCommand}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderTop: '1px solid var(--border)',
            background: 'var(--surface)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
          }}
        >
          <span style={{ color: 'var(--primary)' }}>$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type help, status, agents, or /lab..."
            aria-label="Console command"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
            }}
          />
        </form>
      </div>
    </div>
  );
}
