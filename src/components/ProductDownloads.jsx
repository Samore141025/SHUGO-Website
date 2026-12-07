import React, { useState } from 'react';
import {
  releasedAgents,
  shugoV0Demo,
  upcomingAgentsNote,
} from '../content/products';
import { VerdictStamp } from './VerdictStamp';
import { BracketButton } from './BracketButton';
import { IconCheck, IconCopy, IconGitHub } from './Icons';

const OS_TABS = [
  { id: 'windows', label: 'Windows (PowerShell)', header: 'POWERSHELL · EXECUTABLE SCRIPT' },
  { id: 'unix', label: 'Linux / macOS', header: 'BASH · EXECUTABLE SCRIPT' },
  { id: 'docker', label: 'Docker', header: 'DOCKER · EXECUTABLE SCRIPT' },
];

export function ProductDownloads({ compact = false }) {
  const [osMode, setOsMode] = useState('windows');
  const [copiedId, setCopiedId] = useState('');

  const activeTab = OS_TABS.find((t) => t.id === osMode) || OS_TABS[0];

  const copyCommand = async (id, cmd) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Global OS / Runtime Selector */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-strong)',
          background: 'var(--surface)',
        }}
      >
        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--primary)' }}>
          SELECT ENVIRONMENT FOR INSTALL &amp; RUN:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {OS_TABS.map((tab) => {
            const active = osMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setOsMode(tab.id)}
                data-cursor-label="ENV"
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? 'var(--primary)' : 'var(--border-strong)'}`,
                  background: active ? 'var(--primary)' : 'var(--bg)',
                  color: active ? '#FFFFFF' : 'var(--text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Released Agents Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '20px',
        }}
      >
        {releasedAgents.map((agent) => {
          const cmd = agent.commands[osMode] || agent.commands.windows;
          const isCopied = copiedId === agent.id;

          return (
            <article
              key={agent.id}
              data-cursor="card"
              data-cursor-label={agent.name.toUpperCase()}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-md)',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
                    {agent.badge}
                  </span>
                  <VerdictStamp verdict="VERIFIED" />
                </div>

                <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '4px' }}>{agent.name}</h3>
                <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--primary)', marginBottom: '10px' }}>
                  {agent.tagline}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', marginBottom: '12px' }}>{agent.summary}</p>

                {!compact && (
                  <ul
                    style={{
                      margin: '0 0 14px',
                      paddingLeft: '18px',
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                    }}
                  >
                    {agent.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}

                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-soft)' }}>
                  Runtime: {agent.runtime}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Clean Multi-Line Executable Terminal Block */}
                <div
                  data-cursor="code"
                  style={{
                    background: 'var(--surface-code)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px 14px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-soft)' }}>
                      {activeTab.header}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCommand(agent.id, cmd)}
                      data-cursor-label="COPY"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-xs)',
                        border: '1px solid var(--border-strong)',
                        background: 'var(--bg)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        color: isCopied ? 'var(--sem-verified-text)' : 'var(--text)',
                        cursor: 'pointer',
                      }}
                    >
                      {isCopied ? <IconCheck /> : <IconCopy />}
                      <span>{isCopied ? 'COPIED' : 'COPY'}</span>
                    </button>
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-xs)',
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      overflowX: 'auto',
                      scrollbarWidth: 'thin',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      lineHeight: 1.6,
                      color: 'var(--primary)',
                    }}
                  >
                    <code>{cmd}</code>
                  </pre>
                </div>

                {/* Direct Download & GitHub Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <BracketButton href={agent.zipUrl} variant="primary" cursorLabel="DOWNLOAD">
                    Direct Download (.zip)
                  </BracketButton>
                  <BracketButton href={agent.repoUrl} variant="secondary" cursorLabel="GITHUB">
                    <IconGitHub style={{ width: 15, height: 15 }} />
                    <span>GitHub</span>
                  </BracketButton>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Upcoming Agents Card + SHUGO v0 Demonstration Card */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        <article
          data-cursor="card"
          data-cursor-label="UPCOMING"
          style={{
            background: 'var(--surface)',
            border: '1px dashed var(--border-strong)',
            borderRadius: 'var(--radius-md)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
              {upcomingAgentsNote.badge}
            </span>
            <h3 style={{ fontSize: 'var(--text-lg)', marginTop: '8px' }}>
              {upcomingAgentsNote.title}
            </h3>
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>
              {upcomingAgentsNote.description}
            </p>
          </div>
          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-soft)' }}>
            Status: Active development · Releases publish directly on GitHub
          </div>
        </article>

        <article
          data-cursor="card"
          data-cursor-label="DEMO REPO"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--primary)',
            boxShadow: 'var(--shadow-glow)',
            borderRadius: 'var(--radius-md)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700 }}>
                {shugoV0Demo.badge}
              </span>
            </div>
            <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '4px' }}>
              {shugoV0Demo.name} — {shugoV0Demo.tagline}
            </h3>
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: '10px' }}>
              {shugoV0Demo.description}
            </p>
            <div
              className="mono"
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--surface-code)',
                border: '1px solid var(--border)',
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
              }}
            >
              Note: {shugoV0Demo.notice}
            </div>
          </div>

          <div>
            <BracketButton href={shugoV0Demo.repoUrl} variant="secondary" cursorLabel="VIEW DEMO">
              <IconGitHub style={{ width: 15, height: 15 }} />
              <span>View SHUGO v0 Demo</span>
            </BracketButton>
          </div>
        </article>
      </div>
    </div>
  );
}
