import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { posts } from '@/lib/blog-data';
import { Link } from '@/lib/navigation';
import { localizedUrl, pageAlternates } from '@/lib/site';
import { NoteMeta } from './note-meta';

interface Props {
  params: { locale: 'tr' | 'en' };
}

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'notes' });
  return { title: t('title'), description: t('subtitle'), alternates: pageAlternates(locale, '/notes') };
}

export default async function NotesPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('notes');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: t('title'),
    description: t('subtitle'),
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title[locale],
      description: post.excerpt[locale],
      datePublished: post.date,
      author: { '@type': 'Person', name: 'Yasir Arda Ayvacıoğlu' },
      url: localizedUrl(locale, `/notes/${post.slug}`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-5xl font-black leading-none tracking-tight sm:text-6xl">{t('title')}</h1>
      <p className="mt-5 text-soft">{t('subtitle')}</p>
      {posts.map((post) => (
        <article key={post.id} className="mt-10 border-t border-line pt-8">
          <h2 className="mb-2 text-2xl font-black leading-tight tracking-tight">
            <Link href={`/notes/${post.slug}`} className="hover:text-erguvan">{post.title[locale]}</Link>
          </h2>
          <NoteMeta post={post} locale={locale} />
          <p className="mt-3">{post.excerpt[locale]}</p>
        </article>
      ))}
    </>
  );
}
