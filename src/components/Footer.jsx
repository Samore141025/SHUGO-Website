import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { teamMembers } from '../content/team';
import { ShugoLogo } from './ShugoLogo';
import { StatusBadge } from './StatusBadge';
import { SocialLinks } from './SocialLinks';
import styles from './Footer.module.css';

export function Footer({ onOpenTerminal }) {
  const tickerItems = [...siteConfig.auditStream, ...siteConfig.auditStream];

  return (
    <footer className={styles.footer}>
      <div className={styles.ledgerStrip} aria-label="Simulated audit ledger feed">
        <span className={styles.ledgerBadge}>SIMULATED</span>
        <div className={styles.ledgerTrackWrap}>
          <div className={styles.ledgerTrack}>
            {tickerItems.map((line, i) => (
              <span key={`${line}-${i}`}>{line}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.grid}>
          <div>
            <ShugoLogo size={34} />
            <p style={{ marginTop: '14px', fontSize: 'var(--text-sm)' }}>
              {siteConfig.brand.productTitle}. {siteConfig.brand.subline}
            </p>
            <p className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--primary)' }}>
              {siteConfig.brand.cliPrompt}
            </p>
          </div>

          <div>
            <div className={styles.colTitle}>Platform</div>
            <ul className={styles.linkList}>
              <li><Link to="/platform">Architecture</Link></li>
              <li><Link to="/agents">Squads &amp; Policy Gate</Link></li>
              <li><Link to="/downloads">Products &amp; Downloads</Link></li>
              <li><Link to="/lab">Interactive Lab</Link></li>
              <li><Link to="/research">Defense Principles</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className={styles.colTitle}>Engineering Team</div>
            <ul className={styles.linkList}>
              {teamMembers.map((m) => (
                <li key={m.id}>
                  <Link to="/team">{m.name}</Link>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '14px' }}>
              <StatusBadge compact />
            </div>
          </div>

          <div>
            <div className={styles.colTitle}>Gmail &amp; Channels</div>
            <p style={{ fontSize: 'var(--text-sm)', marginBottom: '12px' }}>
              <a
                href={siteConfig.contact.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Compose in Google Mail (Gmail)"
              >
                {siteConfig.contact.email}
              </a>
              <br />
              <span>{siteConfig.contact.location}</span>
            </p>
            <SocialLinks socials={siteConfig.socials} showComingSoon={false} />
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name} · {siteConfig.brand.subline}
          </span>
          <button
            type="button"
            onClick={onOpenTerminal}
            data-cursor-label="TERMINAL"
            style={{
              background: 'transparent',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--text-soft)',
              cursor: 'pointer',
            }}
          >
            Tip: type &ldquo;verify&rdquo; anywhere for SOC console
          </button>
        </div>
      </div>
    </footer>
  );
}
