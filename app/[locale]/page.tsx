import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, Mail, Server, Database, Globe, Code } from 'lucide-react';
import ProjectCard from '@/components/project-card';
import { projects } from '@/lib/projects';

export default function Home({ params }: { params: { locale: string } }) {
  unstable_setRequestLocale(params.locale);
  const t = useTranslations();
  const featuredProjects = projects.filter((p) => p.featured);

  const skills = [
    { name: t('home.skills.backend'), icon: Server, technologies: ['Node.js', 'Express', 'Java', 'REST APIs'] },
    { name: t('home.skills.frontend'), icon: Globe, technologies: ['HTML', 'CSS', 'React', 'Next.js'] },
    { name: t('home.skills.database'), icon: Database, technologies: ['PostgreSQL', 'MySQL'] },
    { name: t('home.skills.tools'), icon: Code, technologies: ['Git', 'Postman', 'Docker', 'VS Code'] },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl lg:text-7xl mb-6">
              {t('common.name')}
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-8">
              {t('common.tagline')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${params.locale}/projects`}
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
              >
                {t('home.hero.ctaProjects')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href={`/${params.locale}/contact`}
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg border-2 border-gray-900 dark:border-gray-100 text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                {t('home.hero.ctaContact')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            {t('home.aboutPreview.title')}
          </h2>
          <div className="space-y-4 text-lg text-gray-600 dark:text-gray-400">
            <p>{t('home.aboutPreview.content')}</p>
          </div>
          <Link
            href={`/${params.locale}/about`}
            className="inline-flex items-center mt-6 text-base font-medium text-gray-900 dark:text-gray-100 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
          >
            {t('home.aboutPreview.readFullStory')}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {t('home.featuredProjects.title')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('home.featuredProjects.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center">
            <Link
              href={`/${params.locale}/projects`}
              className="inline-flex items-center px-6 py-3 text-base font-medium rounded-lg border-2 border-gray-900 dark:border-gray-100 text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {t('home.featuredProjects.viewAll')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Skills / Tech Stack */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {t('home.skills.title')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('home.skills.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    <Icon className="h-6 w-6 text-gray-900 dark:text-gray-100 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{skill.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t('home.cta.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            {t('home.cta.subtitle')}
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a
              href="https://www.github.com/ardaywcgl"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <Github className="h-6 w-6" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <Linkedin className="h-6 w-6" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:yasirardaayvaciioglu@gmail.com"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              <Mail className="h-6 w-6" />
              <span>Email</span>
            </a>
          </div>
          <Link
            href={`/${params.locale}/contact`}
            className="inline-flex items-center px-6 py-3 text-base font-medium rounded-lg text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            {t('common.contactMe')}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
