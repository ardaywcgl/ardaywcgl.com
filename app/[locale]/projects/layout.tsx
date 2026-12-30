import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { pageAlternates } from '@/lib/site';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale });
  
  return {
    title: t('projects.title'),
    description: t('projects.subtitle'),
    alternates: pageAlternates(locale, '/projects'),
  };
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
