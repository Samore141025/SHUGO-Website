import React from 'react';
import { Link } from 'react-router-dom';

export function BracketButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  disabled = false,
  type = 'button',
  cursorLabel,
  className = '',
  ...rest
}) {
  const isPrimary = variant === 'primary';
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '10px 18px',
    borderRadius: 'var(--radius-sm)',
    border: isPrimary ? '1px solid var(--primary)' : '1px solid var(--border-strong)',
    background: isPrimary ? 'var(--primary)' : 'var(--surface)',
    color: isPrimary ? '#FFFFFF' : 'var(--text)',
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-sm)',
    fontWeight: 600,
    letterSpacing: '0.02em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.58 : 1,
    textDecoration: 'none',
    transition: 'transform 140ms var(--ease-out), background 140ms ease, box-shadow 140ms ease',
  };

  const label = (
    <>
      <span aria-hidden="true">[</span>
      {children}
      <span aria-hidden="true">]</span>
    </>
  );

  if (to && !disabled) {
    return (
      <Link
        to={to}
        style={style}
        data-cursor="action"
        data-cursor-label={cursorLabel || 'NAV'}
        className={className}
        {...rest}
      >
        {label}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        data-cursor="action"
        data-cursor-label={cursorLabel || 'OPEN'}
        className={className}
        {...rest}
      >
        {label}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      data-cursor="action"
      data-cursor-label={cursorLabel || 'EXEC'}
      className={className}
      {...rest}
    >
      {label}
    </button>
  );
}
