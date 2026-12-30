'use client';

import { useState } from 'react';
import { usePathname } from '@/lib/navigation';
import type { Mode } from '@/lib/world/rules';
import styles from './world.module.css';

export function WorldShell({ children }: { children: React.ReactNode }) {
  const mode: Mode = usePathname() === '/projects' ? 'game' : 'about';
  const [listOpen] = useState(true);

  return (
    <div className={styles.world} data-mode={mode}>
      <div className={styles.page} hidden={mode === 'game' && !listOpen}>{children}</div>
      <noscript>
        <style>{`.${styles.page}[hidden]{display:block!important}`}</style>
      </noscript>
    </div>
  );
}
