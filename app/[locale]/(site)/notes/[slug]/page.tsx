import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { posts, postsBySlug } from '@/lib/blog-data';
import { Link } from '@/lib/navigation';
import { pageAlternates } from '@/lib/site';
import { NoteMeta } from '../note-meta';
import { NoteBody } from './note-body';

interface Props {
  params: { locale: 'tr' | 'en'; slug: string };
}

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params: { locale, slug } }: Props) {
  const post = postsBySlug[slug];
  if (!post) return {};
  return {
    title: post.title[locale],
    description: post.excerpt[locale],
    alternates: pageAlternates(locale, `/notes/${slug}`),
  };
}

export default async function NotePage({ params: { locale, slug } }: Props) {
  unstable_setRequestLocale(locale);
  const post = postsBySlug[slug];
  if (!post) notFound();
  const t = await getTranslations('notes');

  return (
    <article>
      <h1 className="mb-4 text-4xl font-black leading-none tracking-tight sm:text-5xl">{post.title[locale]}</h1>
      <NoteMeta post={post} locale={locale} />
      <div className="mt-8 border-t border-line pt-8">
        <NoteBody content={post.content[locale]} />
      </div>
      <Link href="/notes" className="mt-12 inline-flex min-h-11 items-center font-extrabold underline decoration-erguvan decoration-2 underline-offset-4 hover:text-erguvan">
        {t('allNotes')}
      </Link>
    </article>
  );
}
