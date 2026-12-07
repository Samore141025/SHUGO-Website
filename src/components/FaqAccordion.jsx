import React, { useState } from 'react';
import { siteConfig } from '../content/site.config';

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {siteConfig.faqs.map((item, idx) => {
        const isOpen = idx === openIdx;
        return (
          <div
            key={item.q}
            style={{
              background: 'var(--surface)',
              border: `1px solid ${isOpen ? 'var(--primary)' : 'var(--border-strong)'}`,
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              data-cursor-label={isOpen ? 'COLLAPSE' : 'EXPAND'}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '16px 18px',
                background: 'transparent',
                border: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                fontSize: 'var(--text-base)',
                color: 'var(--text)',
              }}
            >
              <span>{item.q}</span>
              <span style={{ color: 'var(--primary)', flexShrink: 0 }}>{isOpen ? '[-]' : '[+]'}</span>
            </button>
            {isOpen && (
              <div style={{ padding: '0 18px 16px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
