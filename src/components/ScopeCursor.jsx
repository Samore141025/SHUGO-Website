import React from 'react';
import { useCursor } from '../hooks/useCursor';
import styles from './ScopeCursor.module.css';

export function ScopeCursor({ enabled = true }) {
  const { active, bladeElRef, haloElRef, tagElRef } = useCursor(enabled);

  if (!active) return null;

  return (
    <div className={styles.layer} aria-hidden="true">
      <div ref={haloElRef} className={styles.halo} data-mode="scan">
        <span ref={tagElRef} className={styles.tag} />
      </div>

      <div ref={bladeElRef} className={styles.blade} data-mode="scan">
        <svg className={styles.bladeSvg} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 2L20 11.5L12.2 13.6L9.4 21L3 2Z"
            fill="var(--primary)"
            stroke="var(--bg)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
