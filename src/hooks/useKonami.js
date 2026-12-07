import { useEffect, useState } from 'react';

const TARGET_WORD = 'verify';

export function useKonami(onTrigger) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let buffer = '';

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
        onTrigger?.();
        return;
      }

      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }

      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-TARGET_WORD.length);
        if (buffer === TARGET_WORD) {
          buffer = '';
          setOpen(true);
          onTrigger?.();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTrigger]);

  return { open, setOpen };
}
