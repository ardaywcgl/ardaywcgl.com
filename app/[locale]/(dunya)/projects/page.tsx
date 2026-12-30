import type { Metadata } from 'next';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { ProjectList } from '@/components/world/project-list';
import { projects } from '@/lib/projects';
import { pageAlternates } from '@/lib/site';

type Props = { params: { locale: string } };

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'world' });
  return {
    title: t('projects'),
    description: t('projectsNote', { count: projects.length }),
    alternates: pageAlternates(locale, '/projects'),
  };
}

export default function ProjectsPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  return <ProjectList />;
}
