import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { engineeringPrinciples } from '../content/research';
import { useCounter } from '../hooks/useCounter';
import { PageMeta } from '../components/PageMeta';
import { StatusBadge } from '../components/StatusBadge';
import { VerdictStamp } from '../components/VerdictStamp';
import { BracketButton } from '../components/BracketButton';
import { Reveal } from '../components/Reveal';
import { EvidenceRail } from '../components/EvidenceRail';
import { ShugoMorphTitle } from '../components/ShugoMorphTitle';
import { IncidentReplay } from '../components/IncidentReplay';
import { ConsolePreview } from '../components/ConsolePreview';
import { ReadinessCheck } from '../components/ReadinessCheck';
import { ProductDownloads } from '../components/ProductDownloads';
import { IconArrowLeft, IconArrowRight } from '../components/Icons';
import styles from './HomePage.module.css';

function StatTile({ stat }) {
  const { ref, value } = useCounter(stat.value);
  return (
    <div ref={ref} className={styles.statCard} data-cursor="card" data-cursor-label="METRIC">
      <div className={styles.statNum}>
        {value}
        {stat.suffix}
      </div>
      <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '6px' }}>
        {stat.label}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text-soft)', marginTop: '4px' }}>
        {stat.detail}
      </div>
    </div>
  );
}

function HeroVisual({ mode }) {
  return (
    <div
      data-cursor="card"
      data-cursor-label="CONTROL ROOM"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius-lg)',
        padding: '22px',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <div
        className="mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.72rem',
          color: 'var(--text-soft)',
          marginBottom: '14px',
        }}
      >
        <span>SHUGO // TELEMETRY SCOPE</span>
        <span style={{ color: 'var(--primary)' }}>MODE: {mode.toUpperCase()}</span>
      </div>

      <svg
        viewBox="0 0 360 230"
        width="360"
        height="230"
        role="img"
        aria-label={`SHUGO architectural visual for ${mode}`}
        style={{ width: '100%', height: 'auto' }}
      >
        <defs>
          <linearGradient id="shugoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--sem-verified)" />
          </linearGradient>
        </defs>
        <rect x="8" y="8" width="344" height="214" rx="10" fill="var(--surface-code)" stroke="var(--border-strong)" />
        <line x1="28" y1="62" x2="332" y2="62" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="28" y1="115" x2="332" y2="115" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="28" y1="168" x2="332" y2="168" stroke="var(--border)" strokeDasharray="4 4" />

        <circle cx="64" cy="115" r="22" fill="var(--surface)" stroke="var(--primary)" strokeWidth="2" />
        <text x="64" y="119" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="monospace">
          INGEST
        </text>

        <path d="M88 115 H140" stroke="url(#shugoGrad)" strokeWidth="2.5" />
        <rect x="142" y="86" width="84" height="58" rx="8" fill="var(--surface)" stroke="var(--sem-uncertain)" strokeWidth="2" />
        <text x="184" y="111" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="monospace">
          POLICY
        </text>
        <text x="184" y="126" textAnchor="middle" fill="var(--sem-uncertain-text)" fontSize="9" fontFamily="monospace">
          GATE
        </text>

        <path d="M228 115 H274" stroke="url(#shugoGrad)" strokeWidth="2.5" />
        <circle cx="300" cy="115" r="24" fill="var(--surface)" stroke="var(--sem-verified)" strokeWidth="2" />
        <text x="300" y="119" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="monospace">
          VERIFY
        </text>

        <path d="M300 142 C300 184, 64 184, 64 140" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="182" y="192" textAnchor="middle" fill="var(--text-soft)" fontSize="9" fontFamily="monospace">
          CLOSED-LOOP POST-ACTION EVIDENCE CHECK
        </text>
      </svg>

      <div
        className="mono"
        style={{
          marginTop: '12px',
          paddingTop: '10px',
          borderTop: '1px solid var(--border)',
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
        }}
      >
        {siteConfig.brand.spine}
      </div>
    </div>
  );
}

export default function HomePage() {
  const slides = siteConfig.heroSlides;
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [voiceIdx, setVoiceIdx] = useState(0);
  const touchStartX = useRef(null);

  const currentSlide = slides[slideIdx];
  const activePrinciple = engineeringPrinciples[voiceIdx];

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(id);
  }, [slideIdx, paused, slides.length]);

  useEffect(() => {
    const full = currentSlide.typedSubline;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setTypedText(full);
      return;
    }
    setTypedText('');
    let idx = 0;
    const id = setInterval(() => {
      idx += 1;
      setTypedText(full.slice(0, idx));
      if (idx >= full.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [currentSlide.typedSubline]);

  const prevSlide = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <>
      <PageMeta
        title="Autonomous Blue Team Virtual SOC"
        description={siteConfig.brand.productTitle}
      />

      <EvidenceRail />

      <ShugoMorphTitle />

      {/* HERO CAROUSEL */}
      <section
        id="stage-ingest"
        className={styles.hero}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="carousel"
        aria-label="SHUGO highlights"
      >
        <div className="container">
          <div className={styles.heroGrid}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <StatusBadge />
                <VerdictStamp verdict={currentSlide.stamp} />
              </div>

              <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--primary)', marginTop: '14px', letterSpacing: '0.1em' }}>
                {currentSlide.kicker}
              </div>

              <h1 className={styles.headline}>{currentSlide.headline}</h1>

              <div className={styles.typed}>
                {typedText}
                <span className="caret" aria-hidden="true" />
              </div>

              <p style={{ fontSize: 'var(--text-lg)', maxWidth: '58ch' }}>{currentSlide.body}</p>

              <div className={styles.ctaRow}>
                <BracketButton to="/platform" variant="primary" cursorLabel="PLATFORM">
                  Explore the platform
                </BracketButton>
                <BracketButton to="/downloads" variant="secondary" cursorLabel="DOWNLOADS">
                  Download Agents
                </BracketButton>
                <BracketButton to="/lab" variant="secondary" cursorLabel="LAB">
                  Try the lab
                </BracketButton>
              </div>
            </div>

            <div>
              <HeroVisual mode={currentSlide.visualMode} />
            </div>
          </div>

          <div className={styles.carouselBar}>
            <div className={styles.dots} role="tablist" aria-label="Hero slide selector">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Slide ${idx + 1}: ${s.headline}`}
                  className={`${styles.dotBtn} ${idx === slideIdx ? styles.dotBtnActive : ''}`}
                  onClick={() => setSlideIdx(idx)}
                  data-cursor-label={`0${idx + 1}`}
                />
              ))}
            </div>

            <div className={styles.arrowGroup}>
              <button type="button" className={styles.arrowBtn} onClick={prevSlide} aria-label="Previous slide" data-cursor-label="PREV">
                <IconArrowLeft />
              </button>
              <button type="button" className={styles.arrowBtn} onClick={nextSlide} aria-label="Next slide" data-cursor-label="NEXT">
                <IconArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section id="stage-normalize" className="section">
        <div className="container">
          <Reveal>
            <div className={styles.statsGrid}>
              {siteConfig.homeStats.map((st) => (
                <StatTile key={st.label} stat={st} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LIVE INCIDENT REPLAY TOUR */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <IncidentReplay />
          </Reveal>
        </div>
      </section>

      {/* PROBLEM STRIP + BEFORE VS AFTER COMPARISON */}
      <section id="stage-detect" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// THE AUTOMATION GAP</span>
              <h2 className="section-title">Unverified alerts break autonomous defense</h2>
              <p className="section-lead">
                When security alerts flood a pipeline, treating raw detections or echoed opinions as confirmed facts leads to silent operational failures.
              </p>
            </div>
          </Reveal>

          <div
            id="stage-investigate"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '18px',
              marginBottom: '28px',
            }}
          >
            {siteConfig.problemCards.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 60}>
                <article
                  data-cursor="card"
                  data-cursor-label={card.code}
                  style={{
                    height: '100%',
                    background: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 'var(--radius-md)',
                    padding: '22px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--primary)' }}>
                      {card.code}
                    </span>
                    <VerdictStamp verdict={card.stamp} />
                  </div>
                  <h3 style={{ fontSize: 'var(--text-lg)' }}>{card.title}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>{card.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Before vs After SHUGO (Balanced 2x2 Grid) */}
          <Reveal>
            <div className={styles.twoColGrid}>
              {siteConfig.beforeAfterComparison.map((row) => (
                <div
                  key={row.topic}
                  data-cursor="card"
                  data-cursor-label="COMPARE"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '18px',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '8px' }}>
                    {row.topic.toUpperCase()}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--sem-malicious-text)', marginBottom: '8px' }}>
                    <strong>Before (Typical AI SOC):</strong> {row.before}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--sem-verified-text)' }}>
                    <strong>After (SHUGO):</strong> {row.after}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* BENTO GRID: WHY SHUGO IS DIFFERENT */}
      <section
        id="stage-validate"
        className="section"
        style={{
          background: 'color-mix(in srgb, var(--surface) 42%, transparent)',
          borderBlock: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// CORE ARCHITECTURE</span>
              <h2 className="section-title">Why SHUGO is different</h2>
              <p className="section-lead">
                Seven structural safeguards that turn AI-assisted triage into verifiable security operations.
              </p>
            </div>
          </Reveal>

          <div id="stage-assess" className={styles.masonry}>
            {siteConfig.differentiators.map((item, idx) => {
              const isLast = idx === siteConfig.differentiators.length - 1;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 40}
                  className={`${styles.masonryItem} ${isLast ? styles.masonryItemWide : ''}`}
                >
                  <article
                    className={styles.masonryCard}
                    data-cursor="card"
                    data-cursor-label={item.tag}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--primary)' }}>
                        {item.tag}
                      </span>
                      <VerdictStamp verdict={item.stamp} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 'var(--text-lg)' }}>{item.title}</h3>
                      <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>{item.desc}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOC CONSOLE UI PREVIEW */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// CONTROL ROOM INTERFACE</span>
              <h2 className="section-title">Inside the SHUGO operator console</h2>
              <p className="section-lead">
                Switch tabs below to inspect how incidents, policy verdicts, and post-action verification checks surface to analysts.
              </p>
            </div>
            <ConsolePreview />
          </Reveal>
        </div>
      </section>

      {/* 10-STAGE PIPELINE + ECOSYSTEM COMPATIBILITY */}
      <section id="stage-plan" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// EVIDENCE TRAIL &amp; ECOSYSTEM</span>
              <h2 className="section-title">Ten stages from ingest to verified audit</h2>
              <p className="section-lead">
                Every incident traverses a transparent sequence where AI proposes, policy code enforces, and telemetry proves containment.
              </p>
            </div>
          </Reveal>

          <div id="stage-gate" className={styles.pipelineGrid} style={{ marginBottom: '32px' }}>
            {siteConfig.pipelineStages.map((st) => (
              <div key={st.id} className={styles.pipelineStep} data-cursor="card" data-cursor-label={`STAGE ${st.step}`}>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '4px' }}>
                  STAGE {st.step}
                </div>
                <div className="mono" style={{ fontWeight: 700, marginBottom: '4px' }}>{st.label}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{st.short}</div>
              </div>
            ))}
          </div>

          <Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '12px' }}>
              {siteConfig.integrations.map((intg) => (
                <div
                  key={intg.name}
                  data-cursor="card"
                  data-cursor-label={intg.category}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--surface)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--primary)' }}>{intg.category}</span>
                    <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-soft)' }}>{intg.status}</span>
                  </div>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.88rem' }}>{intg.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px' }}>{intg.note}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DEFENSE PRINCIPLES CAROUSEL + 30s READINESS QUIZ */}
      <section id="stage-verify" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// SECURITY PRINCIPLES</span>
              <h2 className="section-title">Industry failure modes vs. SHUGO&apos;s answer</h2>
            </div>
          </Reveal>

          <article
            data-cursor="card"
            data-cursor-label="PRINCIPLE"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--primary)' }}>
                0{voiceIdx + 1} / 0{engineeringPrinciples.length} · {activePrinciple.category.toUpperCase()}
              </span>
              <VerdictStamp verdict={activePrinciple.stamp} />
            </div>

            <h3 style={{ fontSize: 'var(--text-xl)' }}>{activePrinciple.problem}</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginTop: '14px' }}>
              <div style={{ padding: '14px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-code)', border: '1px solid var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--sem-malicious-text)', marginBottom: '6px' }}>
                  TYPICAL FAILURE MODE
                </div>
                <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>{activePrinciple.industryFlaw}</p>
              </div>
              <div style={{ padding: '14px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-code)', border: '1px solid var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--sem-verified-text)', marginBottom: '6px' }}>
                  SHUGO ARCHITECTURE
                </div>
                <p style={{ fontSize: 'var(--text-sm)', marginBottom: 0 }}>{activePrinciple.shugoPrinciple}</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '18px' }}>
              <Link to="/research" className="mono" style={{ fontSize: '0.82rem' }}>
                Read all defense principles →
              </Link>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  onClick={() => setVoiceIdx((i) => (i - 1 + engineeringPrinciples.length) % engineeringPrinciples.length)}
                  aria-label="Previous principle"
                >
                  <IconArrowLeft />
                </button>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  onClick={() => setVoiceIdx((i) => (i + 1) % engineeringPrinciples.length)}
                  aria-label="Next principle"
                >
                  <IconArrowRight />
                </button>
              </div>
            </div>
          </article>

          <Reveal>
            <ReadinessCheck />
          </Reveal>
        </div>
      </section>

      {/* PRODUCTS & DOWNLOADS TEASER */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="section-kicker">// PRODUCTS &amp; DOWNLOADS</span>
              <h2 className="section-title">Released SHUGO agents &amp; v0 demonstration</h2>
              <p className="section-lead">
                Run SentryIP or LOG-IT locally with a single terminal command, download release archives, or inspect the early SHUGO v0 architecture demonstration.
              </p>
            </div>
            <ProductDownloads compact />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="stage-audit" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            style={{
              padding: '28px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--primary)',
              background: 'var(--surface)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '18px',
            }}
          >
            <div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--primary)', marginBottom: '6px' }}>
                {siteConfig.brand.cliPrompt}
              </div>
              <h3 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>
                Experience the Policy Gate &amp; Verification Loop live
              </h3>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <BracketButton to="/lab" variant="primary" cursorLabel="LAB">
                Launch Interactive Lab
              </BracketButton>
              <BracketButton to="/contact" variant="secondary" cursorLabel="GMAIL">
                Contact via Gmail
              </BracketButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
