import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { teamMembers } from '../content/team';
import { releasedAgents, shugoV0Demo } from '../content/products';
import HomePage from '../pages/HomePage';
import PlatformPage from '../pages/PlatformPage';
import AgentsPage from '../pages/AgentsPage';
import DownloadsPage from '../pages/DownloadsPage';
import LabPage from '../pages/LabPage';
import ResearchPage from '../pages/ResearchPage';
import TeamPage from '../pages/TeamPage';
import ContactPage from '../pages/ContactPage';
import NotFoundPage from '../pages/NotFoundPage';
import { PolicyGate } from '../simulators/PolicyGate';

function renderWithRouter(ui, route = '/') {
  return render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
}

describe('SHUGO Content & Config Integrity', () => {
  it('has valid navigation routes and brand config', () => {
    expect(siteConfig.brand.name).toBe('SHUGO');
    expect(siteConfig.navigation.length).toBeGreaterThanOrEqual(7);
    siteConfig.navigation.forEach((nav) => {
      expect(nav.path.startsWith('/')).toBe(true);
      expect(nav.label.length).toBeGreaterThan(0);
    });
  });

  it('includes all team members with valid links', () => {
    expect(teamMembers.length).toBe(3);
    teamMembers.forEach((m) => {
      expect(m.socials.gmail).toContain('mail.google.com');
      expect(m.socials.linkedin).toContain('linkedin.com');
      expect(m.socials.github).toContain('github.com');
    });
  });

  it('keeps SHUGO v0 strictly as demonstration without zip download', () => {
    expect(releasedAgents.map((a) => a.id)).toEqual(['sentryip', 'log-it']);
    expect(shugoV0Demo.repoUrl).toBe('https://github.com/Samore141025/SHUGO-v0');
    expect(shugoV0Demo.zipUrl).toBeUndefined();
  });
});

describe('Route Render Smoke Tests (Zero Crashes)', () => {
  it('renders HomePage cleanly', () => {
    renderWithRouter(<HomePage />, '/');
    expect(screen.getByText(/SAFE AUTOMATION\. SECURE BY DESIGN\./i)).toBeInTheDocument();
  });

  it('renders PlatformPage cleanly', () => {
    renderWithRouter(<PlatformPage />, '/platform');
    expect(screen.getByText(/Verification-first defense by design/i)).toBeInTheDocument();
  });

  it('renders AgentsPage cleanly', () => {
    renderWithRouter(<AgentsPage />, '/agents');
    expect(screen.getByRole('heading', { name: /Deterministic Policy Gate/i })).toBeInTheDocument();
  });

  it('renders DownloadsPage with SentryIP, LOG-IT and SHUGO v0 demo', () => {
    renderWithRouter(<DownloadsPage />, '/downloads');
    expect(screen.getByText('SentryIP')).toBeInTheDocument();
    expect(screen.getByText('LOG-IT')).toBeInTheDocument();
    expect(screen.getByText(/DEMONSTRATION ONLY/i)).toBeInTheDocument();

    // Switch OS command to Linux / macOS
    fireEvent.click(screen.getByRole('button', { name: 'Linux / macOS' }));
    expect(screen.getByText(/install\.sh \| bash/i)).toBeInTheDocument();
  });

  it('renders LabPage and PolicyGate deterministic checks', () => {
    renderWithRouter(<LabPage />, '/lab');
    expect(screen.getByText(/The Control Room Lab/i)).toBeInTheDocument();
  });

  it('enforces PolicyGate reject rule for non-allowlisted action', () => {
    render(
      <PolicyGate
        state={{
          action: 'wipe_host_disk',
          inAllowlist: false,
          independentSources: 3,
          hasContradiction: false,
          criticalAsset: false,
          reversible: false,
          serviceImpact: 'low',
          wellFormedOutput: true,
          subsystemHealthy: true,
        }}
        onChange={() => {}}
      />
    );
    expect(screen.getByText('REJECT')).toBeInTheDocument();
  });

  it('renders ResearchPage, TeamPage, ContactPage and NotFoundPage cleanly', () => {
    renderWithRouter(<ResearchPage />, '/research');
    expect(screen.getByText(/Why conventional AI SOCs break/i)).toBeInTheDocument();

    renderWithRouter(<TeamPage />, '/team');
    expect(screen.getByText('Shrikant More')).toBeInTheDocument();
    expect(screen.getByText('Mokshada Naphade')).toBeInTheDocument();
    expect(screen.getByText('Gayatri Gaikwad')).toBeInTheDocument();

    renderWithRouter(<ContactPage />, '/contact');
    expect(screen.getByText(/shrikantashokmore@gmail\.com/i)).toBeInTheDocument();

    renderWithRouter(<NotFoundPage onOpenTerminal={() => {}} />, '/unknown');
    expect(screen.getByText(/command not found/i)).toBeInTheDocument();
  });
});
