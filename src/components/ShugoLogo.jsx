import React, { useRef } from 'react';

/**
 * Adaptive SHUGO emblem using the transparent PNG logo.
 * Pass `dynamic` for the upper header/dashboard logo to enable orbital ring motion,
 * cyber shimmer wordmark, and pointer-reactive 3D tilt.
 */
export function ShugoLogo({ size = 38, showWordmark = true, dynamic = false }) {
  const emblemRef = useRef(null);

  const handleMove = (e) => {
    if (!dynamic || !emblemRef.current) return;
    const rect = emblemRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    emblemRef.current.style.transform = `perspective(260px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) scale(1.1)`;
  };

  const handleLeave = () => {
    if (!dynamic || !emblemRef.current) return;
    emblemRef.current.style.transform = '';
  };

  return (
    <span
      className={`shugo-logo-wrap ${dynamic ? 'shugo-logo-dynamic' : ''}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <style>{`
        .shugo-logo-wrap {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          user-select: none;
        }
        .shugo-logo-emblem {
          position: relative;
          width: var(--logo-size, 38px);
          height: var(--logo-size, 38px);
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        [data-theme='light'] .shugo-logo-emblem {
          background: radial-gradient(circle at 50% 50%, rgba(0, 108, 168, 0.12), rgba(245, 249, 253, 0.94));
          border: 1px solid rgba(10, 46, 92, 0.18);
          box-shadow: 0 4px 14px rgba(0, 108, 168, 0.14);
        }
        [data-theme='dark'] .shugo-logo-emblem {
          background: radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.28), rgba(6, 29, 63, 0.94));
          border: 1px solid rgba(56, 189, 248, 0.42);
          box-shadow: 0 0 20px rgba(42, 166, 224, 0.32);
        }
        .shugo-logo-wrap:not(.shugo-logo-dynamic):hover .shugo-logo-emblem {
          transform: scale(1.06);
        }
        .shugo-logo-img {
          width: 82%;
          height: 82%;
          object-fit: contain;
          position: relative;
          z-index: 2;
        }

        /* Upper Dashboard Dynamic Enhancements */
        .shugo-logo-dynamic .shugo-logo-emblem {
          animation: shugo-emblem-float 4.2s ease-in-out infinite;
          overflow: visible;
        }
        .shugo-logo-orbit {
          position: absolute;
          inset: -4px;
          border-radius: 13px;
          border: 1.5px dashed var(--primary);
          opacity: 0.65;
          pointer-events: none;
          animation: shugo-orbit-pulse 7s linear infinite;
        }
        .shugo-logo-dynamic:hover .shugo-logo-orbit {
          opacity: 1;
          border-color: var(--sem-verified);
          animation-duration: 2.2s;
        }
        .shugo-logo-wordmark {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 1.12rem;
          letter-spacing: 0.16em;
          color: var(--text);
          line-height: 1;
        }
        .shugo-logo-dynamic .shugo-logo-wordmark {
          background: linear-gradient(
            110deg,
            var(--text) 0%,
            var(--text) 38%,
            var(--primary) 50%,
            var(--sem-verified) 56%,
            var(--text) 68%,
            var(--text) 100%
          );
          background-size: 240% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shugo-wordmark-shimmer 5.5s ease-in-out infinite;
        }

        @keyframes shugo-emblem-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        @keyframes shugo-orbit-pulse {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.04); }
          100% { transform: rotate(360deg) scale(1); }
        }
        @keyframes shugo-wordmark-shimmer {
          0%, 60% { background-position: 120% 0; }
          100% { background-position: -120% 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .shugo-logo-dynamic .shugo-logo-emblem,
          .shugo-logo-orbit,
          .shugo-logo-dynamic .shugo-logo-wordmark {
            animation: none;
          }
          .shugo-logo-dynamic .shugo-logo-wordmark {
            background: none;
            color: var(--text);
          }
        }
      `}</style>

      <span
        ref={emblemRef}
        className="shugo-logo-emblem"
        style={{ '--logo-size': `${size}px` }}
      >
        {dynamic && <span className="shugo-logo-orbit" aria-hidden="true" />}
        <img
          src="/shugo-logo.png"
          alt="SHUGO logo"
          width={size}
          height={size}
          className="shugo-logo-img"
        />
      </span>

      {showWordmark && <span className="shugo-logo-wordmark">SHUGO</span>}
    </span>
  );
}
