"use client";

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
    <article className="group relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 transition-all hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-700">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {name}
        </h3>
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
          {categoryLabels[project.category] || project.category}
        </span>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {description}
      </p>

      <div className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
        <div>
          <span className="font-medium text-gray-700 dark:text-gray-300">{t("common.problem")}: </span>
          {problem}
        </div>
        <div>
          <span className="font-medium text-gray-700 dark:text-gray-300">{t("common.solution")}: </span>
          {solution}
        </div>
        <div>
          <span className="font-medium text-gray-700 dark:text-gray-300">{t("common.outcome")}: </span>
          {outcome}
        </div>
        {learned && (
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">{t("common.learned")}: </span>
            {learned}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-800">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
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
            className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{t("common.demo")}</span>
          </a>
        )}
      </div>
    </article>
  );
}
