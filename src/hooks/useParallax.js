import { useEffect, useState } from 'react';

/**
 * Zero-lag scroll threshold hook: updates React state ONLY when crossing threshold,
 * preventing 60fps React re-renders while scrolling.
 */
export function useScrollThreshold(threshold = 360) {
  const [pastThreshold, setPastThreshold] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafPending = false;

    const check = () => {
      rafPending = false;
      const next = (window.scrollY || 0) > threshold;
      setPastThreshold((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(check);
      }
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return pastThreshold;
}
