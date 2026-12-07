import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { siteConfig } from './content/site.config';
import { useTheme } from './hooks/useTheme';
import { useKonami } from './hooks/useKonami';
import { ScopeCursor } from './components/ScopeCursor';
import { CyberLoopBackground } from './components/CyberLoopBackground';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { EasterEggTerminal } from './components/EasterEggTerminal';
import { StickyCta } from './components/StickyCta';
import { BackToTop } from './components/BackToTop';
import { ErrorBoundary } from './components/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const PlatformPage = lazy(() => import('./pages/PlatformPage'));
const AgentsPage = lazy(() => import('./pages/AgentsPage'));
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'));
const LabPage = lazy(() => import('./pages/LabPage'));
const ResearchPage = lazy(() => import('./pages/ResearchPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function RouteFallback() {
  return (
    <div className="container" style={{ paddingBlock: '80px', fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>
      $ loading module...
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const [terminalOpen, setTerminalOpen] = useState(false);

  useKonami(() => setTerminalOpen(true));

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <CyberLoopBackground theme={theme} enabled={siteConfig.featureFlags.enableCyberBackground} />
      <Preloader />
      <ScopeCursor enabled={siteConfig.featureFlags.enableCustomCursor} />
      <ScrollToTop />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/agents" element={<AgentsPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/lab" element={<LabPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage onOpenTerminal={() => setTerminalOpen(true)} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      <BackToTop />
      <StickyCta />

      <EasterEggTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
