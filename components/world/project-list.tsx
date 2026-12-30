import { useLocale, useTranslations } from 'next-intl';
import { projects } from '@/lib/projects';
import styles from './world.module.css';

/** Bütün projelerin düz metni: oyunla uğraşmak istemeyenler, 3B açılmayan cihazlar ve arama motorları için. */
export function ProjectList() {
  const t = useTranslations('world');
  const locale = useLocale() as 'tr' | 'en';

  return (
    <main className={styles.list}>
      <h1 tabIndex={-1}>{t('projects')}</h1>
      {projects.map((project) => (
        <article key={project.id} id={`proje-${project.id}`} tabIndex={-1}>
          <h2>{project.shortName[locale]}</h2>
          <p>{project.description[locale]}</p>
          <p className={styles.note}>{project.technologies.join(', ')}</p>
          <h3>{t('problem')}</h3>
          <p>{project.problem[locale]}</p>
          <h3>{t('solution')}</h3>
          <p>{project.solution[locale]}</p>
          <h3>{t('outcome')}</h3>
          <p>{project.outcome[locale]}</p>
          <p className={styles.links}>
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{t('openCode')}</a>}
            {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">{t('openSite')}</a>}
            {!project.githubUrl && t('noCode')}
          </p>
        </article>
      ))}
    </main>
  );
}
