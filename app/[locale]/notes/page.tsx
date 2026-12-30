import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { posts } from '@/lib/blog-data';
import { localizedUrl, pageAlternates } from '@/lib/site';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });

  return {
    title: t('notes.title'),
    description: t('notes.subtitle'),
    alternates: pageAlternates(locale, '/notes'),
  };
}

export default async function NotesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const isTR = locale === 'tr';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: t('notes.title'),
    description: t('notes.subtitle'),
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: isTR ? post.title.tr : post.title.en,
      description: isTR ? post.excerpt.tr : post.excerpt.en,
      datePublished: post.date,
      author: {
        '@type': 'Person',
        name: 'Yasir Arda Ayvacıoğlu',
      },
      url: localizedUrl(locale, `/notes/${post.slug}`),
    })),
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Page Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t('notes.title')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            {t('notes.subtitle')}
          </p>
        </div>
      </section>

      {/* Posts List */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group border-b border-gray-200 dark:border-gray-800 pb-8 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {isTR ? post.category.tr : post.category.en}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          timeZone: 'UTC',
                        })}
                      </time>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{isTR ? post.readTime.tr : post.readTime.en} {t('notes.readTime')}</span>
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Link href={`/${locale}/notes/${post.slug}`}>
                    {isTR ? post.title.tr : post.title.en}
                  </Link>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {isTR ? post.excerpt.tr : post.excerpt.en}
                </p>
                <Link
                  href={`/${locale}/notes/${post.slug}`}
                  className="inline-flex items-center text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  {t('common.readMore')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
