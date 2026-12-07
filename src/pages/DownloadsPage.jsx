import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ProductDownloads } from '../components/ProductDownloads';

export default function DownloadsPage() {
  return (
    <div className="section">
      <PageMeta
        title="Products & Agent Downloads"
        description="Direct downloads and one-line CLI installers for SHUGO agents (SentryIP & LOG-IT), plus the SHUGO v0 architectural demonstration."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// PRODUCTS &amp; DOWNLOADS</span>
            <h1 className="section-title">SHUGO Agents &amp; Releases</h1>
            <p className="section-lead">
              Deploy individual SHUGO Blue Team agents directly via a single terminal command or download source archives from GitHub.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <ProductDownloads />
        </Reveal>
      </div>
    </div>
  );
}
