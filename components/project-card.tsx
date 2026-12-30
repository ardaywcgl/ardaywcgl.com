"use client";

import { useState } from "react";
import { ExternalLink, Github, ChevronDown, Sparkles, CheckCircle2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";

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
  category: "Backend" | "Frontend" | "Full Stack" | "AI & ML" | "Desktop & Tools" | "Mobile" | "School" | "Personal";
  featured?: boolean;
  learned?: { tr: string; en: string };
}

interface ProjectCardProps {
  project: Project;
}

const getLanguageDotColor = (techs: string[]): { name: string; color: string } => {
  const primary = techs[0]?.toLowerCase() || "";
  if (primary.includes("c#") || techs.some((t) => t.toLowerCase().includes("c#"))) {
    return { name: "C#", color: "bg-purple-500 shadow-purple-500/50" };
  }
  if (primary.includes("typescript") || techs.some((t) => t.toLowerCase() === "typescript")) {
    return { name: "TypeScript", color: "bg-blue-500 shadow-blue-500/50" };
  }
  if (primary.includes("python") || techs.some((t) => t.toLowerCase().includes("python"))) {
    return { name: "Python", color: "bg-emerald-500 shadow-emerald-500/50" };
  }
  if (primary.includes("javascript") || techs.some((t) => t.toLowerCase().includes("javascript"))) {
    return { name: "JavaScript", color: "bg-amber-400 shadow-amber-400/50" };
  }
  return { name: techs[0] || "Code", color: "bg-primary shadow-primary/50" };
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations();
  const [expanded, setExpanded] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = ((y - centerY) / centerY) * -9;
    const rotateY = ((x - centerX) / centerX) * 9;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const isTR = locale === "tr";
  const name = isTR ? project.name.tr : project.name.en;
  const description = isTR ? project.description.tr : project.description.en;
  const problem = isTR ? project.problem.tr : project.problem.en;
  const solution = isTR ? project.solution.tr : project.solution.en;
  const outcome = isTR ? project.outcome.tr : project.outcome.en;
  const learned = project.learned ? (isTR ? project.learned.tr : project.learned.en) : null;

  const categoryLabels: Record<string, string> = {
    Backend: t("common.backend"),
    Frontend: t("common.frontend"),
    "Full Stack": t("common.fullstack"),
    "AI & ML": t("common.aiml"),
    "Desktop & Tools": t("common.desktoptools"),
    Mobile: t("common.mobile"),
    School: t("common.school"),
    Personal: t("common.personal"),
  };

  const lang = getLanguageDotColor(project.technologies);

  return (
    <div
      className="perspective-1000 h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.article
        layout
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
        className="group relative flex flex-col h-full rounded-2xl border border-border/80 dark:border-white/10 bg-card/80 dark:bg-zinc-900/60 backdrop-blur-xl shadow-sm hover:shadow-2xl hover:border-primary/50 dark:hover:border-primary/50 transition-colors duration-300 overflow-hidden"
      >
        {/* Top Accent Line */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/30 via-indigo-500/50 to-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div
          className="p-6 sm:p-7 flex flex-col h-full"
          style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }}
        >
          {/* Header Badges */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${lang.color} shadow-sm animate-pulse`} />
              <span className="text-xs font-mono font-medium text-muted-foreground">{lang.name}</span>
            </div>

          <div className="flex items-center gap-1.5">
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border/50">
              {categoryLabels[project.category] || project.category}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200 mb-3 line-clamp-2">
          {name}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3">
          {description}
        </p>

        {/* Expandable Case Study Details */}
        <div className="mb-5 flex-grow">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors py-1 focus:outline-none"
          >
            <span>{expanded ? t("common.closeDetails") : t("common.details")}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden pt-3 space-y-3 text-xs"
              >
                <div className="p-3 rounded-lg bg-secondary/50 dark:bg-white/5 border border-border/40 space-y-2">
                  <div>
                    <span className="font-semibold text-foreground block mb-0.5">
                      {t("common.problem")}:
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{problem}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground block mb-0.5">
                      {t("common.solution")}:
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{solution}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground block mb-0.5">
                      {t("common.outcome")}:
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{outcome}</p>
                  </div>
                  {learned && (
                    <div>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400 block mb-0.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t("common.learned")}:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">{learned}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Technologies Pills */}
        <div className="mt-auto pt-2">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-secondary/70 dark:bg-white/5 text-foreground/80 border border-border/50 group-hover:border-primary/20 transition-colors"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="px-2 py-1 text-xs font-mono text-muted-foreground">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between pt-4 border-t border-border/60 dark:border-white/10">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground/90 hover:text-primary transition-colors py-1 px-2.5 rounded-lg hover:bg-secondary/70 dark:hover:bg-white/5"
              >
                <Github className="h-4 w-4" />
                <span>{t("common.code")}</span>
              </a>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-primary hover:text-primary/80 transition-colors py-1 px-2.5 rounded-lg hover:bg-primary/10"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{t("common.demo")}</span>
              </a>
            ) : (
              <span className="text-xs text-muted-foreground/60 font-mono">
                {project.githubUrl ? "Open Source" : t("common.privateRepo")}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  </div>
  );
}


