import React, { useEffect, useState } from 'react';
import styles from './ShugoMorphTitle.module.css';

const PHASES = [
  '*S*H*U*G*O',
  '*Security *H*U*G*O',
  '*S*Hazard *U*G*O',
  '*S*H*Unified *G*O',
  '*S*H*U*Guardian *O',
  '*S*H*U*G*Orchestration',
];

function parsePhase(str) {
  const out = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '*') {
      out.push({ c: str[++i], h: true });
    } else {
      out.push({ c: str[i], h: false });
    }
  }
  return out;
}

const SEQUENCES = PHASES.map(parsePhase);

function sameChar(a, b) {
  return a && b && a.c === b.c && a.h === b.h;
}

export function ShugoMorphTitle() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [chars, setChars] = useState(SEQUENCES[0]);
  const [newestIdx, setNewestIdx] = useState(-1);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    let cur = [...SEQUENCES[0]];

    async function morphTo(target) {
      let prefix = 0;
      while (prefix < cur.length && prefix < target.length && sameChar(cur[prefix], target[prefix])) {
        prefix++;
      }

      while (cur.length > prefix) {
        if (cancelled) return;
        cur = cur.slice(0, -1);
        setChars([...cur]);
        setNewestIdx(-1);
        await sleep(reduced ? 0 : 28);
      }

      for (let i = prefix; i < target.length; i++) {
        if (cancelled) return;
        cur = [...cur, target[i]];
        setChars([...cur]);
        setNewestIdx(cur.length - 1);
        await sleep(reduced ? 0 : target[i].h ? 105 : 58);
      }
    }

    async function runLoop() {
      let i = 0;
      while (!cancelled) {
        setPhaseIdx(i);
        await morphTo(SEQUENCES[i]);
        if (cancelled) return;
        await sleep(i === 0 ? 1400 : 1700);
        if (cancelled) return;
        i = (i + 1) % SEQUENCES.length;
        if (i === 0) {
          await sleep(200);
        }
      }
    }

    runLoop();
    return () => {
      cancelled = true;
    };
  }, []);

  // Group into non-breaking words separated by spaces
  const words = [];
  let currentWord = [];
  chars.forEach((item, index) => {
    if (item.c === ' ') {
      if (currentWord.length) words.push(currentWord);
      words.push([{ c: ' ', h: false, index }]);
      currentWord = [];
    } else {
      currentWord.push({ ...item, index });
    }
  });
  if (currentWord.length) words.push(currentWord);

  const ariaLabel = SEQUENCES[phaseIdx].map((o) => o.c).join('');

  return (
    <section className={styles.showcase} aria-label="SHUGO brand acronym animation">
      <div className={`container ${styles.inner}`}>
        <div className={styles.name} aria-live="polite" aria-label={ariaLabel}>
          {words.map((word, wIdx) => {
            if (word.length === 1 && word[0].c === ' ') {
              return <React.Fragment key={`sp-${wIdx}`}> </React.Fragment>;
            }
            return (
              <span key={`w-${wIdx}`} className={styles.word}>
                {word.map((ch) => (
                  <span
                    key={`${ch.index}-${ch.c}`}
                    className={`${styles.ch} ${ch.h ? styles.hi : styles.lo} ${
                      ch.index === newestIdx ? '' : styles.old
                    }`}
                  >
                    {ch.c}
                  </span>
                ))}
              </span>
            );
          })}
          <span className={styles.caret} aria-hidden="true" />
        </div>

        <div className={styles.dots} aria-hidden="true">
          {SEQUENCES.map((_, idx) => (
            <span
              key={idx}
              className={`${styles.dot} ${idx === phaseIdx ? styles.dotActive : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
