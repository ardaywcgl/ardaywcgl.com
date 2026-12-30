'use client';

import { useLayoutEffect, useRef } from 'react';
import styles from './world.module.css';

/** Hakkımda kâğıdı. Sayfadan ayrılınca hemen yok olmaz; kopyası kenara kayarak çekilir. */
export function SlidingSheet({ children }: { children: React.ReactNode }) {
  const sheet = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = sheet.current!;
    return () => {
      const parent = element.closest(`.${styles.world}`);
      const copy = element.cloneNode(true) as HTMLElement;
      const scrolled = element.scrollTop;
      requestAnimationFrame(() => {
        // Strict Mode etkiyi iki kez çalıştırır; kâğıt hâlâ yerindeyse kopyaya gerek yok.
        if (element.isConnected || !parent?.isConnected) return;
        copy.inert = true;
        parent.append(copy);
        copy.scrollTop = scrolled;
        copy.classList.add(styles.leaving);
        copy.addEventListener('animationend', () => copy.remove());
      });
    };
  }, []);

  return (
    <main ref={sheet} className={styles.about} tabIndex={-1}>
      <div className={styles.sheet}>{children}</div>
    </main>
  );
}
