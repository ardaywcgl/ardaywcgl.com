'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/navigation';

/** Yazıların üst satırı. Dil bağlantısı aynı sayfanın öbür dilini açar. */
export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const otherLocale = useLocale() === 'tr' ? 'en' : 'tr';
  const link = 'inline-flex min-h-11 items-center font-extrabold hover:text-erguvan';

  return (
    <header className="flex flex-wrap items-center gap-x-6 pb-10 sm:pb-14">
      <Link href="/" className={`${link} mr-auto`}>{t('common.name')}</Link>
      <nav className="flex gap-x-6">
        <Link href="/projects" className={link}>{t('world.projects')}</Link>
        <Link href={pathname} locale={otherLocale} lang={otherLocale} className={link}>{t('world.otherLanguage')}</Link>
      </nav>
    </header>
  );
}
