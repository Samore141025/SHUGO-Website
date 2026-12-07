import React, { useState } from 'react';
import { engineeringPrinciples, testingRigor } from '../content/research';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { VerdictStamp } from '../components/VerdictStamp';

export default function ResearchPage() {
  const [filter, setFilter] = useState('all');
  const categories = ['all', ...new Set(engineeringPrinciples.map((p) => p.category))];

  const visible = engineeringPrinciples.filter(
    (p) => filter === 'all' || p.category === filter
  );

  return (
    <div className="section">
      <PageMeta
        title="Security Principles"
        description="Core security engineering principles and autonomous SOC failure modes SHUGO eliminates."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// DEFENSE PRINCIPLES</span>
            <h1 className="section-title">Why conventional AI SOCs break</h1>
            <p className="section-lead">
              Rather than chasing autonomous speed at the cost of reliability, SHUGO is engineered around six structural guarantees.
            </p>
          </div>
        </Reveal>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              data-cursor-label="CATEGORY"
              style={{
                padding: '7px 14px',
                borderRadius: 'var(--radius-pill)',
                border: `1px solid ${filter === cat ? 'var(--primary)' : 'var(--border-strong)'}`,
                background: filter === cat ? 'var(--primary)' : 'var(--surface)',
                color: filter === cat ? '#FFFFFF' : 'var(--text)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                cursor: 'pointer',
              }}
            >
              {cat === 'all' ? 'All Principles' : cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '18px', marginBottom: '48px' }}>
          {visible.map((item) => (
            <article
              key={item.id}
              data-cursor="card"
              data-cursor-label={item.category.toUpperCase()}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
                  {item.category.toUpperCase()}
                </span>
                <VerdictStamp verdict={item.stamp} />
              </div>
              <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: '4px' }}>{item.problem}</h2>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--sem-malicious-text)' }}>Industry flaw:</strong> {item.industryFlaw}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text)' }}>
                <strong style={{ color: 'var(--sem-verified-text)' }}>SHUGO answer:</strong> {item.shugoPrinciple}
              </div>
            </article>
          ))}
        </div>

        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// VALIDATION DISCIPLINE</span>
            <h2 className="section-title">Evaluation shortcuts we refuse to take</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
            {testingRigor.map((row) => (
              <div
                key={row.weakness}
                data-cursor="card"
                data-cursor-label="RIGOR"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '18px',
                }}
              >
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--sem-malicious-text)', marginBottom: '6px' }}>
                  AVOIDED SHORTCUT
                </div>
                <p style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '8px', fontSize: '0.9rem' }}>
                  {row.weakness}
                </p>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--sem-verified-text)', marginBottom: '4px' }}>
                  OUR STANDARD
                </div>
                <p style={{ fontSize: '0.84rem', marginBottom: 0 }}>{row.howWeAvoid}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
