import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, Mail, Server, Database, Globe, Code } from 'lucide-react';
import ProjectCard from '@/components/project-card';
import { projects } from '@/lib/projects';
import { getTranslations } from 'next-intl/server';
import { FadeIn } from '@/components/ui/fade-in';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import { SpotlightCard } from '@/components/ui/spotlight-card';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale });

  return {
    alternates: {
      canonical: `https://yasirayvacioglu.com/${locale}`,
    },
  };
}

export default function Home({ params }: { params: { locale: string } }) {
  unstable_setRequestLocale(params.locale);
  const t = useTranslations();
  const featuredProjects = projects.filter((p) => p.featured);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Yasir Arda Ayvacıoğlu',
    url: 'https://yasirayvacioglu.com',
    image: 'https://yasirayvacioglu.com/og-image.jpg',
    sameAs: [
      'https://www.github.com/ardaywcgl',
      'https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/',
      'mailto:yasirardaayvacioglu@gmail.com'
    ],
    jobTitle: 'Software Engineering Student',
    worksFor: {
      '@type': 'Organization',
      name: 'Freelance'
    }
  };

  const skills = [
    { name: t('home.skills.backend'), icon: Server, technologies: ['Node.js', 'Express', 'Java', 'REST APIs'] },
    { name: t('home.skills.frontend'), icon: Globe, technologies: ['HTML', 'CSS', 'React', 'Next.js'] },
    { name: t('home.skills.database'), icon: Database, technologies: ['PostgreSQL', 'MySQL'] },
    { name: t('home.skills.tools'), icon: Code, technologies: ['Git', 'Postman', 'Docker', 'VS Code'] },
  ];

  return (
    <div className="flex flex-col overflow-hidden bg-grid-pattern">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn direction="down">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl mb-6">
                <TextGenerateEffect words={t('common.name')} className="inline-block" />
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} direction="up">
              <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-balance">
                {t('common.tagline')}
              </p>
            </FadeIn>

            <FadeIn delay={0.4} direction="up">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${params.locale}/projects`}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg text-primary-foreground bg-primary hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                >
                  {t('home.hero.ctaProjects')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href={`/${params.locale}/contact`}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all hover:-translate-y-0.5"
                >
                  {t('home.hero.ctaContact')}
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/30 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              {t('home.aboutPreview.title')}
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>{t('home.aboutPreview.content')}</p>
            </div>
            <Link
              href={`/${params.locale}/about`}
              className="inline-flex items-center mt-6 text-base font-medium text-primary hover:text-primary/80 transition-colors group"
            >
              {t('home.aboutPreview.readFullStory')}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {t('home.featuredProjects.title')}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('home.featuredProjects.subtitle')}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.1}>
                {/* 
                     We are wrapping the existing ProjectCard. 
                     Ideally we would refactor ProjectCard to use SpotlightCard internally,
                     but for now we can wrap it or just use the fade-in.
                     Since ProjectCard has its own styles, we will leave it as is 
                     but ensure it looks good.
                  */}
                <div className="transform transition-transform hover:-translate-y-1 duration-300 h-full">
                  <ProjectCard project={project} />
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center">
            <FadeIn delay={0.3}>
              <Link
                href={`/${params.locale}/projects`}
                className="inline-flex items-center px-8 py-3 text-base font-medium rounded-lg border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
              >
                {t('home.featuredProjects.viewAll')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Skills / Tech Stack */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-secondary/30 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {t('home.skills.title')}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('home.skills.subtitle')}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <FadeIn key={skill.name} delay={idx * 0.1}>
                  <SpotlightCard className="h-full p-6">
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary mr-3">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground">{skill.name}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {skill.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 relative overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />

        <div className="mx-auto max-w-3xl text-center relative z-10">
          <FadeIn direction="up">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {t('home.cta.title')}
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              {t('home.cta.subtitle')}
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-10">
              <a
                href="https://www.github.com/ardaywcgl"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors hover:scale-105 transform duration-200"
              >
                <Github className="h-6 w-6" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors hover:scale-105 transform duration-200"
              >
                <Linkedin className="h-6 w-6" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:yasirardaayvacioglu@gmail.com"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors hover:scale-105 transform duration-200"
              >
                <Mail className="h-6 w-6" />
                <span>Email</span>
              </a>
            </div>

            <Link
              href={`/${params.locale}/contact`}
              className="inline-flex items-center px-8 py-4 text-lg font-medium rounded-full text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-1"
            >
              {t('common.contactMe')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

