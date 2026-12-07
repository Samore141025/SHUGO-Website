import React from 'react';
import { IconGitHub, IconGmail, IconLinkedIn } from './Icons';

const SOCIAL_META = [
  { key: 'github', label: 'GitHub', Icon: IconGitHub },
  { key: 'linkedin', label: 'LinkedIn', Icon: IconLinkedIn },
  { key: 'gmail', label: 'Gmail', Icon: IconGmail },
];

export function SocialLinks({ socials = {}, showComingSoon = true }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {SOCIAL_META.map(({ key, label, Icon }) => {
        const href = socials[key];
        const available = Boolean(href && href.trim() !== '');

        if (!available && !showComingSoon) return null;

        if (!available) {
          return (
            <span
              key={key}
              title={`${label}: Coming Soon`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px dashed var(--border)',
                color: 'var(--text-soft)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                opacity: 0.78,
              }}
            >
              <Icon />
              <span>{label}</span>
              <span style={{ fontSize: '0.64rem', opacity: 0.85 }}>· COMING SOON</span>
            </span>
          );
        }

        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label={label.toUpperCase()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 11px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--surface)',
              color: 'var(--text)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
            }}
          >
            <Icon />
            <span>{label}</span>
          </a>
        );
      })}
    </div>
  );
}
