import React from 'react';

/**
 * Distinct, high-aura cybernetic hacker mask portraits tailored per builder:
 * - Shrikant More (Male): Sovereign Cyber-Oni Samurai Mask
 * - Mokshada Naphade (Female): Cyber Kitsune Mask
 * - Gayatri Gaikwad (Female): Cyber Valkyrie Sentinel Mask
 */
export function TeamMaskAvatar({ variant = 'shrikant-more', name = 'SHUGO Builder' }) {
  return (
    <div
      className="shugo-aura-frame"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 35%, #103A78 0%, #041838 68%, #020A1A 100%)',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .shugo-aura-frame svg {
          width: 100%;
          height: 100%;
          transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .team-member-card:hover .shugo-aura-frame svg {
          transform: scale(1.06);
        }
        @keyframes shugo-aura-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shugo-aura-spin-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .shugo-aura-ring {
          transform-origin: 100px 92px;
          animation: shugo-aura-spin 22s linear infinite;
        }
        .shugo-aura-ring-rev {
          transform-origin: 100px 92px;
          animation: shugo-aura-spin-rev 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .shugo-aura-ring,
          .shugo-aura-ring-rev { animation: none; }
        }
      `}</style>

      {variant === 'shrikant-more' && (
        <svg viewBox="0 0 200 200" role="img" aria-label={`${name} — Male Sovereign Cyber-Oni Samurai Mask`}>
          <defs>
            <radialGradient id="auraM" cx="50%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#03122B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="oniHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="50%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
            <filter id="glowM" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="200" height="200" fill="url(#auraM)" />

          {/* Dual counter-rotating apex targeting halos */}
          <polygon
            points="100,12 158,36 182,92 158,148 100,172 42,148 18,92 42,36"
            fill="none"
            stroke="#00F0FF"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="12 5 3 5"
            className="shugo-aura-ring"
          />
          <polygon
            points="100,20 170,92 100,164 30,92"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.42"
            strokeWidth="1.3"
            className="shugo-aura-ring-rev"
          />

          {/* Broad armored techwear shoulders & bright collar conduits */}
          <path d="M12 200 L34 146 L70 130 L100 146 L130 130 L166 146 L188 200 Z" fill="#071E3E" stroke="#38BDF8" strokeOpacity="0.88" strokeWidth="1.7" />
          <path d="M26 172 L46 154 L66 164 M174 172 L154 154 L134 164" fill="none" stroke="#00F0FF" strokeWidth="1.7" filter="url(#glowM)" />
          <path d="M56 144 L74 118 L126 118 L144 144 L100 164 Z" fill="#04132A" stroke="#00F0FF" strokeOpacity="0.78" strokeWidth="1.5" />

          {/* Heavy tactical hood */}
          <path d="M44 134 C38 72, 60 30, 100 26 C140 30, 162 72, 156 134 L134 118 C136 76, 124 48, 100 46 C76 48, 64 76, 66 118 Z" fill="#051630" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.6" />

          {/* Razor-curved twin Cyber-Oni Horns + bright inner energy */}
          <path d="M68 68 C52 50, 44 30, 38 18 C54 28, 70 42, 82 58 Z" fill="#0D3163" stroke="#00F0FF" strokeWidth="1.9" filter="url(#glowM)" />
          <path d="M132 68 C148 50, 156 30, 162 18 C146 28, 130 42, 118 58 Z" fill="#0D3163" stroke="#00F0FF" strokeWidth="1.9" filter="url(#glowM)" />
          <path d="M44 26 L73 56 M156 26 L127 56" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M66 86 L34 65 L54 102 Z" fill="#0B2A54" stroke="#7DD3FC" strokeWidth="1.6" />
          <path d="M134 86 L166 65 L146 102 Z" fill="#0B2A54" stroke="#7DD3FC" strokeWidth="1.6" />

          {/* Kabuto V-crest & chiseled armored mask */}
          <path d="M66 72 L100 54 L134 72 L129 116 L100 142 L71 116 Z" fill="#0A234A" stroke="#38BDF8" strokeWidth="2" />
          <path d="M68 72 L100 64 L132 72 L100 54 Z" fill="url(#oniHighlight)" fillOpacity="0.35" stroke="#00F0FF" strokeWidth="1.5" />

          {/* Luminous glowing Oni predator eyes + flare */}
          <g filter="url(#glowM)">
            <path d="M71 81 L96 90 L76 96 Z" fill="url(#oniHighlight)" />
            <path d="M129 81 L104 90 L124 96 Z" fill="url(#oniHighlight)" />
            <path d="M76 86 L92 91 M124 86 L108 91" stroke="#FFFFFF" strokeWidth="1.7" />
            <path d="M114 66 L124 106" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
            <polygon points="100,59 106,71 100,83 94,71" fill="#FFFFFF" stroke="#00F0FF" strokeWidth="1.3" />
          </g>

          {/* Segmented Oni Fang Jaw Plate */}
          <path d="M73 102 L100 114 L127 102 L120 132 L100 144 L80 132 Z" fill="#041126" stroke="#00F0FF" strokeWidth="1.7" />
          <g filter="url(#glowM)">
            <polygon points="81,109 87,123 92,112" fill="#7DD3FC" />
            <polygon points="119,109 113,123 108,112" fill="#7DD3FC" />
            <path d="M92 122 L100 128 L108 122 M94 130 L100 135 L106 130" fill="none" stroke="#00F0FF" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {variant === 'mokshada-naphade' && (
        <svg viewBox="0 0 200 200" role="img" aria-label={`${name} — Female Cyber Kitsune Mask`}>
          <defs>
            <radialGradient id="auraF1" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#A5B4FC" stopOpacity="0.68" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#03122B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="kitsuneHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="50%" stopColor="#E0E7FF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <filter id="glowF1" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="200" height="200" fill="url(#auraF1)" />

          {/* Dual counter-rotating Kitsune halos */}
          <polygon
            points="100,16 164,53 164,131 100,168 36,131 36,53"
            fill="none"
            stroke="#A5B4FC"
            strokeOpacity="0.54"
            strokeWidth="1.5"
            strokeDasharray="10 5"
            className="shugo-aura-ring"
          />
          <circle
            cx="100"
            cy="92"
            r="58"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.40"
            strokeWidth="1.3"
            strokeDasharray="4 6"
            className="shugo-aura-ring-rev"
          />

          {/* Sleek hooded techwear shoulders */}
          <path d="M34 200 L54 150 L84 136 L100 148 L116 136 L146 150 L166 200 Z" fill="#091D47" stroke="#A5B4FC" strokeOpacity="0.86" strokeWidth="1.7" />
          <path d="M56 134 C52 80, 68 42, 100 38 C132 42, 148 80, 144 134 L126 120 C126 84, 118 60, 100 56 C82 60, 74 84, 74 120 Z" fill="#061536" stroke="#818CF8" strokeOpacity="0.65" strokeWidth="1.5" />

          {/* Tall luminous Kitsune Fox Ears */}
          <path d="M68 68 L47 16 L88 54 Z" fill="#132961" stroke="#A5B4FC" strokeWidth="1.9" filter="url(#glowF1)" />
          <path d="M132 68 L153 16 L112 54 Z" fill="#132961" stroke="#A5B4FC" strokeWidth="1.9" filter="url(#glowF1)" />
          <path d="M55 29 L75 56 M145 29 L125 56" stroke="#FFFFFF" strokeWidth="1.4" />

          {/* Sharp tapered Kitsune Fox Mask */}
          <path d="M70 72 L100 62 L130 72 L122 112 L100 138 L78 112 Z" fill="#0D2252" stroke="#A5B4FC" strokeWidth="1.9" />
          <path d="M82 106 L100 118 L118 106 L111 128 L100 138 L89 128 Z" fill="#05112E" stroke="#38BDF8" strokeWidth="1.6" />

          {/* Luminous Kitsune fox optic slits + whisker slashes */}
          <g filter="url(#glowF1)">
            <path d="M75 84 L95 92 L79 97 Z" fill="url(#kitsuneHighlight)" />
            <path d="M125 84 L105 92 L121 97 Z" fill="url(#kitsuneHighlight)" />
            <path d="M80 88 L92 92 M120 88 L108 92" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M100 63 L106 74 L100 85 L94 74 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
            <path d="M73 99 L88 103 M74 106 L89 110 M127 99 L112 103 M126 106 L111 110" stroke="#A5B4FC" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {variant === 'gayatri-gaikwad' && (
        <svg viewBox="0 0 200 200" role="img" aria-label={`${name} — Female Cyber Valkyrie Sentinel Mask`}>
          <defs>
            <radialGradient id="auraF2" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#059669" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#03122B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="seraphVisor" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1FA67A" />
              <stop offset="50%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
            <filter id="glowF2" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="200" height="200" fill="url(#auraF2)" />
          <polygon points="100,16 166,92 100,168 34,92" fill="none" stroke="#34D399" strokeOpacity="0.50" strokeWidth="1.4" strokeDasharray="8 5" className="shugo-aura-ring" />
          <polygon points="48,40 152,40 152,144 48,144" fill="none" stroke="#38BDF8" strokeOpacity="0.34" strokeWidth="1.2" className="shugo-aura-ring-rev" />
          <path d="M36 200 L56 150 L84 136 L100 148 L116 136 L144 150 L164 200 Z" fill="#051B2E" stroke="#34D399" strokeOpacity="0.82" strokeWidth="1.6" />
          <path d="M56 134 C52 78, 70 40, 100 36 C130 40, 148 78, 144 134 L126 120 C126 82, 118 58, 100 54 C82 58, 74 82, 74 120 Z" fill="#041322" stroke="#34D399" strokeOpacity="0.58" strokeWidth="1.5" />
          <path d="M70 82 L32 64 L54 96 Z" fill="#082838" stroke="#34D399" strokeWidth="1.7" filter="url(#glowF2)" />
          <path d="M130 82 L168 64 L146 96 Z" fill="#082838" stroke="#34D399" strokeWidth="1.7" filter="url(#glowF2)" />
          <path d="M72 72 L44 52 L66 84 Z" fill="#082838" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M128 72 L156 52 L134 84 Z" fill="#082838" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M72 70 L100 58 L128 70 L124 114 L100 134 L76 114 Z" fill="#072133" stroke="#34D399" strokeWidth="1.9" />
          <g filter="url(#glowF2)">
            <path d="M73 83 Q100 77 127 83 L122 96 Q100 92 78 96 Z" fill="url(#seraphVisor)" />
            <path d="M82 88 H94 M106 88 H118" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
            <polygon points="100,62 106,71 100,80 94,71" fill="#FFFFFF" stroke="#34D399" strokeWidth="1.2" />
          </g>
          <path d="M80 104 L100 114 L120 104 L114 126 L100 135 L86 126 Z" fill="#03101C" stroke="#34D399" strokeWidth="1.6" />
          <path d="M90 118 L100 123 L110 118 M92 125 L100 129 L108 125" fill="none" stroke="#34D399" strokeWidth="1.7" strokeLinecap="round" filter="url(#glowF2)" />
        </svg>
      )}
    </div>
  );
}
