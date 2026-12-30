'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { EMAIL } from '@/lib/contact';
import styles from './world.module.css';

export function CopyEmail() {
  const t = useTranslations('world');
  const [label, setLabel] = useState<'copy' | 'copied' | 'copyFailed'>('copy');

  useEffect(() => {
    if (label === 'copy') return;
    const timer = setTimeout(() => setLabel('copy'), 2000);
    return () => clearTimeout(timer);
  }, [label]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setLabel('copied');
    } catch {
      setLabel('copyFailed');
    }
  }

  return <button className={styles.button} onClick={copy} aria-live="polite">{t(label)}</button>;
}
