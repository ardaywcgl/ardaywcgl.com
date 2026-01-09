import { unstable_setRequestLocale } from 'next-intl/server';
import ProjectsView from './projects-view';

export default function ProjectsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return <ProjectsView />;
}
