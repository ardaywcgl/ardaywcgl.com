'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/contact';
import { projects } from '@/lib/projects';
import styles from './world.module.css';

interface Props {
  /** Vapurun yanaştığı ada; yoksa kart aşağı çekilir. */
  id: string | null;
  locale: 'tr' | 'en';
  onClose(): void;
}

export function PlaceCard({ id, locale, onClose }: Props) {
  const t = useTranslations('world');
  const heading = useRef<HTMLHeadingElement>(null);
  // Kart kapanırken içi boşalmasın diye son ada tutulur.
  const [shownId, setShownId] = useState(id);
  if (id && id !== shownId) setShownId(id);

  useEffect(() => {
    if (id) heading.current?.focus({ preventScroll: true });
  }, [id]);

  const project = projects.find((candidate) => candidate.id === shownId);
  const links: [string, string][] = project
    ? [
        ...(project.githubUrl ? [[t('openCode'), project.githubUrl] as [string, string]] : []),
        ...(project.demoUrl ? [[t('openSite'), project.demoUrl] as [string, string]] : []),
      ]
    : [[t('writeEmail'), `mailto:${EMAIL}`], ['GitHub', GITHUB_URL], ['LinkedIn', LINKEDIN_URL]];

  return (
    <section className={styles.card} data-panel data-open={id !== null || undefined}>
      <button className={styles.close} onClick={onClose} aria-label={t('close')}>×</button>
      <div key={shownId}>
        <h2 ref={heading} tabIndex={-1}>{project ? project.shortName[locale] : t('contactName')}</h2>
        <p>{project ? project.description[locale] : t('contactText')}</p>
        {project && (
          <>
            <p className={styles.note}>{project.technologies.join(', ')}</p>
            <details>
              <summary>{t('howIBuiltIt')}</summary>
              <h3>{t('problem')}</h3>
              <p>{project.problem[locale]}</p>
              <h3>{t('solution')}</h3>
              <p>{project.solution[locale]}</p>
              <h3>{t('outcome')}</h3>
              <p>{project.outcome[locale]}</p>
            </details>
            {!project.githubUrl && <p className={styles.note}>{t('noCode')}</p>}
          </>
        )}
        <div className={styles.cardLinks}>
          {links.map(([label, url]) => (
            <a key={url} className={styles.button} href={url} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
