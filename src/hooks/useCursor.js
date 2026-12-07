import { useEffect, useRef, useState } from 'react';

function classifyElement(el) {
  if (!el || el === document.documentElement || el === document.body) {
    return { mode: 'scan', label: '' };
  }

  const interactive = el.closest(
    'button, a, [role="button"], [data-cursor="action"], summary, label[for]'
  );
  if (interactive) {
    const custom = interactive.getAttribute('data-cursor-label');
    const isLink = interactive.tagName === 'A';
    return { mode: 'lock', label: custom || (isLink ? 'OPEN' : 'RUN') };
  }

  const range = el.closest('input[type="range"]');
  if (range) return { mode: 'lock', label: 'ADJUST' };

  const input = el.closest('input, textarea, select');
  if (input) return { mode: 'input', label: 'INPUT' };

  const code = el.closest('pre, code, [data-cursor="code"]');
  if (code) return { mode: 'inspect', label: 'SCRIPT' };

  const card = el.closest('[data-cursor="card"], article');
  if (card) {
    return { mode: 'inspect', label: card.getAttribute('data-cursor-label') || 'NODE' };
  }

  const heading = el.closest('h1, h2, h3, h4');
  if (heading) return { mode: 'read', label: '' };

  return { mode: 'scan', label: '' };
}

/**
 * Zero-re-render custom cursor hook:
 * Updates pointer & orbital ring positions and target mode directly on DOM refs in rAF
 * for 120fps smoothness without triggering React renders on mousemove.
 */
export function useCursor(enabled = true) {
  const [active, setActive] = useState(false);

  const pointerRef = useRef({ x: -120, y: -120, visible: false });
  const haloRef = useRef({ x: -120, y: -120 });
  const bladeElRef = useRef(null);
  const haloElRef = useRef(null);
  const tagElRef = useRef(null);
  const lastModeRef = useRef('scan');
  const lastLabelRef = useRef('');

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      document.documentElement.classList.remove('shugo-cursor-enabled');
      setActive(false);
      return;
    }

    setActive(true);
    document.documentElement.classList.add('shugo-cursor-enabled');

    let rafId;
    const loop = () => {
      const p = pointerRef.current;
      const h = haloRef.current;

      h.x += (p.x - h.x) * 0.22;
      h.y += (p.y - h.y) * 0.22;

      if (bladeElRef.current) {
        bladeElRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
        bladeElRef.current.style.opacity = p.visible ? '1' : '0';
      }
      if (haloElRef.current) {
        haloElRef.current.style.transform = `translate3d(${h.x}px, ${h.y}px, 0)`;
        haloElRef.current.style.opacity = p.visible ? '1' : '0';
      }

      rafId = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.visible = true;

      const next = classifyElement(e.target);
      if (next.mode !== lastModeRef.current) {
        lastModeRef.current = next.mode;
        if (haloElRef.current) haloElRef.current.dataset.mode = next.mode;
        if (bladeElRef.current) bladeElRef.current.dataset.mode = next.mode;
      }
      if (next.label !== lastLabelRef.current) {
        lastLabelRef.current = next.label;
        if (tagElRef.current) {
          tagElRef.current.textContent = next.label;
          tagElRef.current.style.opacity = next.label ? '1' : '0';
        }
      }
    };

    const onDown = () => {
      if (haloElRef.current) haloElRef.current.dataset.pressed = '1';
      if (bladeElRef.current) bladeElRef.current.dataset.pressed = '1';
    };
    const onUp = () => {
      if (haloElRef.current) haloElRef.current.dataset.pressed = '0';
      if (bladeElRef.current) bladeElRef.current.dataset.pressed = '0';
    };
    const onLeave = () => {
      pointerRef.current.visible = false;
    };

    rafId = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('shugo-cursor-enabled');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  return { active, bladeElRef, haloElRef, tagElRef };
}
