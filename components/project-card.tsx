

import { ExternalLink, Github } from "lucide-react";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";

export interface Project {
  id: string;
  name: { tr: string; en: string };
  description: { tr: string; en: string };
  problem: { tr: string; en: string };
  solution: { tr: string; en: string };
  outcome: { tr: string; en: string };
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: "Backend" | "Frontend" | "Full Stack" | "Mobile" | "School" | "Personal";
  featured?: boolean;
  learned?: { tr: string; en: string };
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations();

  const name = project.name[locale as 'tr' | 'en'];
  const description = project.description[locale as 'tr' | 'en'];
  const problem = project.problem[locale as 'tr' | 'en'];
  const solution = project.solution[locale as 'tr' | 'en'];
  const outcome = project.outcome[locale as 'tr' | 'en'];
  const learned = project.learned?.[locale as 'tr' | 'en'];

  const categoryLabels: Record<string, string> = {
    'Backend': t('common.backend'),
    'Frontend': t('common.frontend'),
    'Full Stack': t('common.fullstack'),
    'Mobile': t('common.mobile'),
    'School': t('common.school'),
    'Personal': t('common.personal'),
  };

  return (
    <article className="group relative flex flex-col h-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:border-primary/50">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
            {name}
          </h3>
          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-secondary text-secondary-foreground">
            {categoryLabels[project.category] || project.category}
          </span>
        </div>

        <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
          {description}
        </p>

        <div className="space-y-3 mb-6 text-sm flex-grow">
          <div>
            <span className="font-semibold text-foreground">{t("common.problem")}: </span>
            <span className="text-muted-foreground">{problem}</span>
          </div>
          <div>
            <span className="font-semibold text-foreground">{t("common.solution")}: </span>
            <span className="text-muted-foreground">{solution}</span>
          </div>
          {/* Detailed sections hidden on card preview for cleaner look, could add expand if needed */}
        </div>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs font-medium rounded-md bg-muted text-muted-foreground border border-border/50"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-xs font-medium rounded-md bg-muted text-muted-foreground border border-border/50">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4 pt-4 border-t border-border">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>{t("common.code")}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t("common.demo")}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

