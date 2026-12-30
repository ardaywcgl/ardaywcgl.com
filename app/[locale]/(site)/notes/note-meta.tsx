import { useTranslations } from 'next-intl';
import type { BlogPost } from '@/lib/blog-data';

/** Yazının konusu, tarihi ve okuma süresi */
export function NoteMeta({ post, locale }: { post: BlogPost; locale: 'tr' | 'en' }) {
  const t = useTranslations('notes');
  const date = new Date(post.date).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  return (
    <p className="flex flex-wrap gap-x-5 text-base text-soft">
      <span>{post.category[locale]}</span>
      <time dateTime={post.date}>{date}</time>
      <span>{post.readTime[locale]} {t('readTime')}</span>
    </p>
  );
}
