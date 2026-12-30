import { useLocale, useTranslations } from 'next-intl';
import { EMAIL, GITHUB_URL, GITHUB_USER, LINKEDIN_URL } from '@/lib/contact';
import { Link } from '@/lib/navigation';
import { projects } from '@/lib/projects';
import { CopyEmail } from './copy-email';
import { SlidingSheet } from './sliding-sheet';
import styles from './world.module.css';

const TOOLS = [
  ['toolsDesktop', 'C#, .NET, WinForms, DevExpress'],
  ['toolsWeb', 'TypeScript, React, Next.js, Express, FastAPI'],
  ['toolsData', 'PostgreSQL, MySQL, SQLite'],
  ['toolsAi', 'Python, scikit-learn, OpenCV'],
] as const;

export function AboutSheet() {
  const t = useTranslations('world');
  const otherLocale = useLocale() === 'tr' ? 'en' : 'tr';

  return (
    <SlidingSheet>
      <nav className={styles.sheetNav}>
        <Link href="/notes">{t('notes')}</Link>
        <Link href="/" locale={otherLocale} lang={otherLocale}>{t('otherLanguage')}</Link>
      </nav>

      <h1 tabIndex={-1}>Yasir Arda Ayvacıoğlu</h1>
      <p className={styles.lead}>{t('lead')}</p>
      <Link className={styles.go} href="/projects">{t('projects')}</Link>
      <p className={styles.note}>{t('projectsNote', { count: projects.length })}</p>

      <dl className={styles.reach}>
        <div>
          <dt>GitHub</dt>
          <dd><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">{GITHUB_USER}</a></dd>
        </div>
        <div>
          <dt>{t('email')}</dt>
          <dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
          <CopyEmail />
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Yasir Arda Ayvacıoğlu</a></dd>
        </div>
      </dl>

      <h2>{t('startTitle')}</h2>
      <p>{t('start1')}</p>
      <p>{t('start2')}</p>

      <h2>{t('workTitle')}</h2>
      <p>{t('work')}</p>

      <h2>{t('toolsTitle')}</h2>
      <ul className={styles.tools}>
        {TOOLS.map(([key, names]) => (
          <li key={key}><b>{t(key)}:</b> {names}</li>
        ))}
      </ul>

      <h2>{t('wantTitle')}</h2>
      <p>{t('want')}</p>
      <Link className={styles.go} href="/projects">{t('projects')}</Link>
    </SlidingSheet>
  );
}
