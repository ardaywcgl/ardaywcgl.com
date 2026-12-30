import { notFound } from 'next/navigation';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { posts, postsBySlug } from '@/lib/blog-data';
import { pageAlternates } from '@/lib/site';

export async function generateStaticParams() {
  const locales = ['tr', 'en'];
  const params = [];

  for (const locale of locales) {
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const post = postsBySlug[slug];

  if (!post) {
    return {
      title: 'Not Found',
    };
  }

  return {
    title: locale === 'tr' ? post.title.tr : post.title.en,
    description:
      locale === 'tr'
        ? post.content.tr.substring(0, 160)
        : post.content.en.substring(0, 160),
    alternates: pageAlternates(locale, `/notes/${slug}`),
  };
}

export default async function NotePost({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const post = postsBySlug[slug];

  if (!post) {
    notFound();
  }

  const isTR = locale === 'tr';
  const title = isTR ? post.title.tr : post.title.en;
  const content = isTR ? post.content.tr : post.content.en;
  const category = isTR ? post.category.tr : post.category.en;
  const readTime = isTR ? post.readTime.tr : post.readTime.en;

  return (
    <div className="flex flex-col">
      {/* Back Link */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 border-b border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-3xl">
          <Link
            href={`/${locale}/notes`}
            className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('notes.backToNotes')}
          </Link>
        </div>
      </section>

      {/* Post Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              {category}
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
                <span>
                  {readTime} {t('notes.readTime')}
                </span>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
        </div>
      </section>

      {/* Post Content */}
      <article className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-3xl prose prose-gray dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed space-y-6">
            {content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return (
                  <h2 key={index} className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-4">
                    {paragraph.substring(2)}
                  </h2>
                );
              } else if (paragraph.startsWith('## ')) {
                return (
                  <h3 key={index} className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-3">
                    {paragraph.substring(3)}
                  </h3>
                );
              } else if (paragraph.startsWith('### ')) {
                return (
                  <h4 key={index} className="text-xl font-semibold text-gray-900 dark:text-gray-100 mt-4 mb-2">
                    {paragraph.substring(4)}
                  </h4>
                );
              } else if (paragraph.trim() === '') {
                return <br key={index} />;
              } else {
                return (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                );
              }
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
