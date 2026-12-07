import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ paddingBlock: '80px', maxWidth: '640px' }}>
          <div
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--primary)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
            }}
          >
            <div className="mono" style={{ color: 'var(--primary)', fontSize: '0.8rem', marginBottom: '8px' }}>
              SHUGO // FAILSAFE RECOVERY
            </div>
            <h1 style={{ fontSize: 'var(--text-xl)' }}>A module encountered an unexpected error</h1>
            <p style={{ fontSize: 'var(--text-sm)' }}>
              Reload the console to restore normal operations.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '9px 16px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--primary)',
                background: 'var(--primary)',
                color: '#FFFFFF',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              [ Reload Console ]
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
