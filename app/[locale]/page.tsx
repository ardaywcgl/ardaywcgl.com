import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Server,
  Database,
  Globe,
  Cpu,
  Sparkles,
  Youtube,
  FolderGit2,
  GraduationCap,
  Layers,
} from 'lucide-react';
import ProjectCard from '@/components/project-card';
import LaptopReveal from '@/components/ui/laptop-reveal';
import FloatingCodeSpace from '@/components/ui/floating-code-space';
import { projects } from '@/lib/projects';
import { getTranslations } from 'next-intl/server';
import { FadeIn } from '@/components/ui/fade-in';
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
      'https://www.youtube.com/@yasirardaayvacioglu4547',
      'mailto:yasirardaayvacioglu@gmail.com',
    ],
    jobTitle: 'Software Engineering Student',
    worksFor: {
      '@type': 'Organization',
      name: 'Freelance & Open Source',
    },
  };

  const skills = [
    {
      name: t('home.skills.backend'),
      icon: Server,
      accent: 'from-blue-500/20 to-indigo-500/10 text-blue-500',
      technologies: ['C#', '.NET', 'Node.js', 'Express', 'Java', 'REST APIs', 'WebSockets'],
    },
    {
      name: t('home.skills.frontend'),
      icon: Globe,
      accent: 'from-cyan-500/20 to-blue-500/10 text-cyan-500',
      technologies: ['TypeScript', 'React', 'Next.js 14', 'Tailwind CSS', 'Framer Motion', 'HTML5/CSS3'],
    },
    {
      name: t('home.skills.database'),
      icon: Database,
      accent: 'from-emerald-500/20 to-teal-500/10 text-emerald-500',
      technologies: ['PostgreSQL', 'MySQL', 'Database Normalization', 'DevExpress', 'SQL Optimization'],
    },
    {
      name: t('home.skills.tools'),
      icon: Cpu,
      accent: 'from-purple-500/20 to-pink-500/10 text-purple-500',
      technologies: ['Python', 'OpenCV', 'Machine Learning', 'Git / GitHub', 'Docker', 'Postman'],
    },
  ];

  return (
    <div className="flex flex-col overflow-hidden bg-dot-pattern">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 overflow-hidden">
        {/* Floating 3D Code Snippets in Background */}
        <FloatingCodeSpace />

        {/* Ambient Top Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-primary/15 via-indigo-500/15 to-cyan-500/10 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
            {/* Live Status Badge */}
            <FadeIn direction="down">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-secondary/80 dark:bg-white/5 border border-border/70 dark:border-white/10 backdrop-blur-md mb-6 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-muted-foreground">{t('common.openToWork')}</span>
              </div>
            </FadeIn>

            {/* Main Name & Title */}
            <FadeIn delay={0.1} direction="down">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-6">
                <span className="block">{t('common.name')}</span>
                <span className="block mt-2 text-gradient text-3xl sm:text-5xl lg:text-6xl font-bold">
                  {t('common.role')}
                </span>
              </h1>
            </FadeIn>

            {/* Tagline */}
            <FadeIn delay={0.2} direction="up">
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed text-balance">
                {t('common.tagline')}
              </p>
            </FadeIn>

            {/* Quick Stats Pill Bar */}
            <FadeIn delay={0.3} direction="up">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-10">
                <div className="p-3 rounded-xl glass-panel border border-border/50 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-primary font-bold text-lg sm:text-xl">
                    <FolderGit2 className="w-4 h-4" />
                    <span>28+</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">GitHub Repos</span>
                </div>
                <div className="p-3 rounded-xl glass-panel border border-border/50 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-500 font-bold text-lg sm:text-xl">
                    <Layers className="w-4 h-4" />
                    <span>Full-Stack</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">Web & Systems</span>
                </div>
                <div className="p-3 rounded-xl glass-panel border border-border/50 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-cyan-500 font-bold text-lg sm:text-xl">
                    <Cpu className="w-4 h-4" />
                    <span>AI & ML</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">Computer Vision</span>
                </div>
                <div className="p-3 rounded-xl glass-panel border border-border/50 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-500 font-bold text-lg sm:text-xl">
                    <GraduationCap className="w-4 h-4" />
                    <span>Fırat Üni.</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">Software Eng.</span>
                </div>
              </div>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn delay={0.4} direction="up">
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
                <Link
                  href={`/${params.locale}/projects`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-semibold rounded-xl text-primary-foreground bg-primary hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0"
                >
                  {t('home.hero.ctaProjects')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>

                <a
                  href="https://github.com/ardaywcgl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-white/5 hover:bg-secondary text-foreground transition-all hover:-translate-y-0.5"
                >
                  <Github className="mr-2 h-4 w-4" />
                  <span>GitHub @ardaywcgl</span>
                </a>

                <Link
                  href={`/${params.locale}/contact`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium rounded-xl border border-primary/30 text-primary hover:bg-primary/10 transition-all hover:-translate-y-0.5"
                >
                  {t('home.hero.ctaContact')}
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Scroll-Driven 3D Workstation Reveal */}
          <LaptopReveal />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 relative">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Portfolio Highlights</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                  {t('home.featuredProjects.title')}
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mt-2">
                  {t('home.featuredProjects.subtitle')}
                </p>
              </div>

              <Link
                href={`/${params.locale}/projects`}
                className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
              >
                <span>{t('home.featuredProjects.viewAll')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {featuredProjects.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.08}>
                <div className="h-full">
                  <ProjectCard project={project} />
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center">
            <FadeIn delay={0.3}>
              <Link
                href={`/${params.locale}/projects`}
                className="inline-flex items-center px-8 py-3.5 text-sm sm:text-base font-semibold rounded-xl border border-border/80 dark:border-white/10 bg-secondary/60 dark:bg-white/5 text-foreground hover:bg-foreground hover:text-background transition-all shadow-sm hover:shadow-md"
              >
                {t('home.featuredProjects.viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TECH STACK SHOWCASE */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-secondary/20 dark:bg-zinc-950/40 border-y border-border/60 dark:border-white/5 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
                {t('home.skills.title')}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                {t('home.skills.subtitle')}
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <FadeIn key={skill.name} delay={idx * 0.1}>
                  <SpotlightCard className="h-full p-6 border-border/80 dark:border-white/10">
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center mb-5">
                        <div className={`p-3 rounded-xl bg-gradient-to-tr ${skill.accent} mr-3 shadow-sm`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground">{skill.name}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {skill.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-secondary/80 dark:bg-white/5 text-foreground/80 border border-border/50"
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

      {/* ABOUT PREVIEW */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-border/80 dark:border-white/10 shadow-xl relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
              
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-6">
                {t('home.aboutPreview.title')}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                {t('home.aboutPreview.content')}
              </p>
              
              <Link
                href={`/${params.locale}/about`}
                className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
              >
                {t('home.aboutPreview.readFullStory')}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-4 sm:px-6 lg:px-8 py-28 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="mx-auto max-w-3xl text-center relative z-10">
          <FadeIn direction="up">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-5 tracking-tight">
              {t('home.cta.title')}
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('home.cta.subtitle')}
            </p>

            {/* Social Grid */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10">
              <a
                href="https://github.com/ardaywcgl"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-white/5 hover:border-primary/50 text-foreground transition-all hover:scale-105"
              >
                <Github className="h-5 w-5" />
                <span className="text-sm font-medium">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/yasir-arda-ayvacioglu-7430a328b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-white/5 hover:border-blue-500/50 text-foreground transition-all hover:scale-105"
              >
                <Linkedin className="h-5 w-5 text-blue-500" />
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
              <a
                href="https://www.youtube.com/@yasirardaayvacioglu4547"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-white/5 hover:border-red-500/50 text-foreground transition-all hover:scale-105"
              >
                <Youtube className="h-5 w-5 text-red-500" />
                <span className="text-sm font-medium">YouTube</span>
              </a>
              <a
                href="mailto:yasirardaayvacioglu@gmail.com"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-border/80 dark:border-white/10 bg-secondary/50 dark:bg-white/5 hover:border-primary/50 text-foreground transition-all hover:scale-105"
              >
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Email</span>
              </a>
            </div>

            <Link
              href={`/${params.locale}/contact`}
              className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-xl text-primary-foreground bg-primary hover:bg-primary/90 shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1"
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


