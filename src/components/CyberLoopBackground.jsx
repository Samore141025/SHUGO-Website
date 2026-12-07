import React, { useEffect, useRef } from 'react';

const MATRIX_GLYPHS = '0123456789ABCDEF#$%&@*<>/{}[]';
const LOG_TEMPLATES = [
  '[INGEST] evt_id=0x{HEX} src=auth-gw normalized=OK',
  '[PROVENANCE] claims=3 unique_sources={NUM} echo_check=PASS',
  '[POLICY_GATE] allowlist=STRICT decision={DEC} latency=2ms',
  '[VERIFY_LOOP] post_action_poll=+{SEC}s residual_hits=0',
  '[AUDIT_SEAL] sha256=0x{HEX}{HEX} ledger=APPEND_ONLY',
  '[SOC_DAEMON] while(verify): trust_nothing() -> active',
  '[RISK_ENGINE] uncertainty=0.{NUM}2 band={BAND}',
];

function makeRandomLog() {
  const tpl = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  const hex = () => Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0');
  const dec = Math.random() > 0.35 ? 'APPROVE' : 'ESCALATE';
  const band = Math.random() > 0.5 ? 'MONITOR' : 'REMEDIATE';
  return tpl
    .replace('{HEX}', hex())
    .replace('{HEX}', hex())
    .replace('{NUM}', String(Math.floor(Math.random() * 4) + 1))
    .replace('{DEC}', dec)
    .replace('{SEC}', String(Math.floor(Math.random() * 20) + 5))
    .replace('{BAND}', band);
}

/**
 * Signature zero-lag interactive background combining:
 * 1. Cursor-reactive Neural Threat Mesh (nodes + pointer tethers)
 * 2. Continuous Matrix Rain with gentle cursor deflection + Terminal Log Stream
 * 3. Expanding Sonar Verification Ripple on click
 * 4. Subtle parallax shift on the giant SHUGO background watermark
 * Zero React re-renders; ~28fps canvas loop that pauses when tab is hidden.
 */
export function CyberLoopBackground({ theme = 'dark', enabled = true }) {
  const canvasRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops = [];
    let nodes = [];
    const ripples = [];
    const colWidth = 34;

    const pointer = { x: -9999, y: -9999, active: false };
    const wmOffset = { x: 0, y: 0 };

    const logFeed = Array.from({ length: 10 }, () => makeRandomLog());

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / colWidth);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * colWidth + 10,
        y: Math.random() * height,
        speed: 3.4 + (i % 5) * 1.3,
        trailLen: 5 + (i % 3) * 2,
      }));

      // Capped lightweight node count (18 mobile -> 34 desktop) for <0.2ms/frame link checks
      const nodeCount = Math.min(34, Math.max(16, Math.floor((width * height) / 42000)));
      nodes = Array.from({ length: nodeCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: ((i % 2 === 0 ? 1 : -1) * (0.25 + (i % 4) * 0.12)),
        vy: ((i % 3 === 0 ? 1 : -1) * (0.2 + (i % 3) * 0.14)),
        r: 1.6 + (i % 3) * 0.5,
      }));
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onClick = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.55 });
      if (ripples.length > 4) ripples.shift();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onClick, { passive: true });

    let rafId;
    let lastTick = 0;
    let logTick = 0;

    const draw = (now) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden) return;
      if (now - lastTick < 35) return; // ~28fps crisp & ultra-low CPU
      lastTick = now;

      const isDark = theme === 'dark';
      ctx.clearRect(0, 0, width, height);

      // Subtle watermark parallax opposite pointer (direct DOM transform)
      if (watermarkRef.current) {
        const targetWx = pointer.active ? ((pointer.x / (width || 1)) - 0.5) * -18 : 0;
        const targetWy = pointer.active ? ((pointer.y / (height || 1)) - 0.5) * -18 : 0;
        wmOffset.x += (targetWx - wmOffset.x) * 0.08;
        wmOffset.y += (targetWy - wmOffset.y) * 0.08;
        watermarkRef.current.style.transform = `translate3d(${wmOffset.x.toFixed(1)}px, ${wmOffset.y.toFixed(1)}px, 0)`;
      }

      // Soft cursor aura glow on canvas
      if (pointer.active) {
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 175);
        aura.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.11)' : 'rgba(0, 108, 168, 0.085)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(pointer.x - 175, pointer.y - 175, 350, 350);
      }

      // 1. Matrix Rain with gentle cursor deflection
      ctx.font = '11px "JetBrains Mono", monospace';
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        let drawX = d.x;
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 9000) {
            const push = (1 - Math.sqrt(distSq) / 95) * 14;
            drawX += dx >= 0 ? push : -push;
          }
        }

        for (let t = 0; t < d.trailLen; t++) {
          const charY = d.y - t * 16;
          if (charY < -16 || charY > height + 16) continue;
          const ch = MATRIX_GLYPHS[(Math.floor(d.y / 14) + i * 3 + t) % MATRIX_GLYPHS.length];
          const fade = 1 - t / d.trailLen;
          if (t === 0) {
            ctx.fillStyle = isDark ? 'rgba(186, 230, 253, 0.22)' : 'rgba(10, 46, 92, 0.20)';
          } else {
            ctx.fillStyle = isDark
              ? `rgba(42, 166, 224, ${(fade * 0.12).toFixed(3)})`
              : `rgba(10, 46, 92, ${(fade * 0.10).toFixed(3)})`;
          }
          ctx.fillText(ch, drawX, charY);
        }

        d.y += d.speed;
        if (d.y - d.trailLen * 16 > height + 20) d.y = -20;
      }

      // 2. Neural Threat Constellation Mesh + Cursor Tether Links
      const linkDist = 145;
      const pointerDist = 175;
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Node-to-node links
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isDark ? 0.22 : 0.16);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
              : `rgba(0, 108, 168, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Cursor-to-node tether
        if (pointer.active) {
          const pdx = n.x - pointer.x;
          const pdy = n.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointerDist) {
            const palpha = (1 - pdist / pointerDist) * (isDark ? 0.45 : 0.34);
            ctx.strokeStyle = isDark
              ? `rgba(52, 211, 153, ${palpha.toFixed(3)})`
              : `rgba(14, 105, 74, ${palpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Draw node dot
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.38)' : 'rgba(10, 46, 92, 0.30)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Expanding Sonar Verification Ripples on Click
      for (let k = ripples.length - 1; k >= 0; k--) {
        const rp = ripples[k];
        rp.r += 7;
        rp.alpha *= 0.91;
        if (rp.alpha < 0.02) {
          ripples.splice(k, 1);
          continue;
        }
        ctx.strokeStyle = isDark
          ? `rgba(56, 189, 248, ${rp.alpha.toFixed(3)})`
          : `rgba(0, 108, 168, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Random Terminal Log Stream
      logTick += 1;
      if (logTick % 20 === 0) {
        logFeed.shift();
        logFeed.push(makeRandomLog());
      }
      ctx.font = '11px "JetBrains Mono", monospace';
      const logX = Math.max(20, width - 480);
      const startY = Math.max(120, height - 280);
      for (let j = 0; j < logFeed.length; j++) {
        const fadeOut = (j + 1) / logFeed.length;
        ctx.fillStyle = isDark
          ? `rgba(56, 189, 248, ${(fadeOut * 0.14).toFixed(3)})`
          : `rgba(10, 46, 92, ${(fadeOut * 0.12).toFixed(3)})`;
        ctx.fillText(logFeed[j], logX, startY + j * 22);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onClick);
    };
  }, [theme, enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 'var(--z-bg)',
        }}
      >
        <img
          ref={watermarkRef}
          src="/shugo-logo.png"
          alt=""
          width={760}
          height={760}
          style={{
            width: 'min(86vw, 760px)',
            maxHeight: '84vh',
            height: 'auto',
            objectFit: 'contain',
            opacity: theme === 'dark' ? 0.06 : 0.075,
            userSelect: 'none',
            filter: 'saturate(0.9)',
            willChange: 'transform',
          }}
        />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 'var(--z-bg)',
        }}
      />
    </>
  );
}
