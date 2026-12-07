import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../content/site.config';
import { useScrollThreshold } from '../hooks/useParallax';
import { ShugoLogo } from './ShugoLogo';
import { StatusBadge } from './StatusBadge';
import { IconMoon, IconSun } from './Icons';
import styles from './Navbar.module.css';

export function Navbar({ theme, onToggleTheme, onOpenTerminal }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollThreshold(24);
  const location = useLocation();
  const overlayRef = useRef(null);
  const triggerRef = useRef(null);
  const progressBarRef = useRef(null);

  const routeLabel = location.pathname === '/' ? '~/shugo' : `~/shugo${location.pathname}`;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Direct 60fps scroll-progress bar on header bottom without React re-renders
  useEffect(() => {
    let rafPending = false;
    const updateBar = () => {
      rafPending = false;
      if (!progressBarRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / docHeight)) : 0;
      progressBarRef.current.style.transform = `scaleX(${pct})`;
    };
    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateBar);
      }
    };
    updateBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusables = overlayRef.current?.querySelectorAll(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === 'Tab' && focusables?.length) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.brandGroup}>
            <Link to="/" aria-label="SHUGO Home" data-cursor-label="HOME">
              <ShugoLogo size={scrolled ? 32 : 36} dynamic />
            </Link>
            <span className={`${styles.routePill} ${styles.hideMobile}`}>
              <span className={styles.routeDot} aria-hidden="true" />
              <span>{routeLabel}</span>
            </span>
          </div>

          <div className={styles.right}>
            <div className={styles.hideMobile}>
              <StatusBadge compact />
            </div>

            <button
              type="button"
              onClick={() => onOpenTerminal?.()}
              className={`${styles.iconBtn} ${styles.hideMobile}`}
              aria-label="Open command palette"
              data-cursor-label="PALETTE"
            >
              <span>[ Ctrl+K ]</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className={styles.iconBtn}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              data-cursor-label="THEME"
            >
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
              <span className={styles.hideMobile}>
                {theme === 'dark' ? 'MILD LIGHT' : 'NIGHT SOC'}
              </span>
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={styles.iconBtn}
              aria-expanded={open}
              aria-controls="shugo-nav-overlay"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              data-cursor-label="MENU"
            >
              <span className={`${styles.burger} ${open ? styles.burgerOpen : ''}`} aria-hidden="true">
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
                <span className={styles.burgerLine} />
              </span>
              <span>MENU</span>
            </button>
          </div>
        </div>
        <div ref={progressBarRef} className={styles.scrollBar} aria-hidden="true" />
      </header>

      {open && (
        <div
          id="shugo-nav-overlay"
          ref={overlayRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="container">
            <div className={styles.overlayTop}>
              <ShugoLogo size={34} />
              <div className={styles.right}>
                <StatusBadge />
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={styles.iconBtn}
                  data-cursor-label="THEME"
                >
                  {theme === 'dark' ? <IconSun /> : <IconMoon />}
                  <span>{theme === 'dark' ? 'MILD LIGHT' : 'NIGHT SOC'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={styles.iconBtn}
                  data-cursor-label="CLOSE"
                >
                  [ ESC ]
                </button>
              </div>
            </div>

            <div className={styles.promptLine}>
              ~/shugo $ ls routes --all <span className="caret" aria-hidden="true" />
            </div>

            <nav aria-label="Primary navigation">
              <ul className={styles.navList}>
                {siteConfig.navigation.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                        onClick={() => setOpen(false)}
                        data-cursor-label={item.label.toUpperCase()}
                      >
                        <span className={styles.navHead}>
                          <span>{item.label}</span>
                          <span style={{ color: 'var(--primary)' }}>{active ? '● ACTIVE' : '→'}</span>
                        </span>
                        <span className={styles.navDesc}>{item.desc}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={styles.overlayFooter}>
              <span>{siteConfig.brand.spine}</span>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => {
                  setOpen(false);
                  onOpenTerminal?.();
                }}
                data-cursor-label="CONSOLE"
              >
                $ open command palette (Ctrl+K)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
